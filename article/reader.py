#!/usr/bin/env python3
"""Read this nine-square proof package as data. Does not run Lean or extract files."""

import argparse
from collections import deque
import hashlib
from itertools import combinations
import json
from pathlib import Path
import re
import sys
import zipfile

ROOT = Path(__file__).resolve().parents[1] / "proof"
NAME = r"tmind_lemma_(?:file_[0-9]+|draft_[a-f0-9]{32}|recovered_[0-9]+)"
REF = re.compile(r"\b" + NAME + r"\b")
RECORD_PATH = re.compile(r"dependencies/(" + NAME + r")\.json")
FLAT = {"Proof.lean", "manifest.json", "lean-toolchain", "mathlib-lake-manifest.json"}
# The manifest pins the question, but not the original replay instructions.
REPRODUCE_SHA256 = "903838e69be7b2a7242b1844a26af9a0f6f1eed350e06c81aa3cfa24e3458f0d"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def digest(stream):
    hasher = hashlib.sha256()
    for chunk in iter(lambda: stream.read(1024 * 1024), b""):
        hasher.update(chunk)
    return hasher.hexdigest()


def load(root):
    manifest = json.loads((root / "manifest.json").read_bytes())
    records = {}
    for path, sha in manifest["files"].items():
        match = RECORD_PATH.fullmatch(path)
        if not match:
            continue
        raw = (root / path).read_bytes()
        require(hashlib.sha256(raw).hexdigest() == sha, "mismatch in " + path)
        rec = json.loads(raw)
        key = match[1]
        require(rec["name"] == key, "name mismatch in " + path)
        cert = "replay/cert/" + key
        require(rec["certificate_sha256"] == manifest["files"][cert], "digest entry for " + key)
        records[key] = rec
    source = (root / "Proof.lean").read_text(encoding="utf-8")
    for path, key in [("Proof.lean", "source_sha256"),
                      ("mathlib-lake-manifest.json", "mathlib_lock_sha256")]:
        with (root / path).open("rb") as stream:
            require(digest(stream) == manifest[key], "mismatch in " + path)
    if (root / "Challenge.md").exists():
        with (root / "Challenge.md").open("rb") as stream:
            require(digest(stream) == manifest["challenge_sha256"], "mismatch in Challenge.md")
    imports = re.findall(r"^import M(" + NAME + r")$", source, re.M)
    require(len(records) == len(imports) == 1907 and set(imports) == set(records),
            "unexpected list of records or imports")
    target = manifest["theorem"]
    decl = "theorem " + target + " " + manifest["statement"] + " := by\n  exact "
    prefix, found, answer = source.rpartition(decl)
    require(found and prefix and answer.strip() in records, "check the final theorem text")
    answer = answer.strip()
    require(records[answer]["statement"] == manifest["statement"], "last signature mismatch")
    return manifest, records, answer


def check_signature(package, name, signature, module):
    # Two forms of the replay command occur in this package. This is a
    # comparison of literal strings, not a Lean parser or a security test.
    path = "replay/" + module + ".lean"
    src = package.read(path).decode("utf-8")
    call = re.search(r'^run_cmd TMindCertificate\.replayChecked (".*") `(\w+)$', src, re.M)
    if call:
        value, decl = call.groups()
    else:
        literal = re.search(r'^  let signature : String := (".*")$', src, re.M)
        ident = re.search(r'^  let name : Name := `(\w+)$', src, re.M)
        require(literal and ident, "missing signature in " + path)
        value, decl = literal[1], ident[1]
    require(decl == name and json.loads(value) == signature, "signature mismatch in " + path)


def check_archive(root, manifest, records, archive):
    with zipfile.ZipFile(archive) as package:
        paths = package.namelist()
        entries = manifest["files"]
        documents = {"Challenge.md": manifest["challenge_sha256"], "Reproduce.md": REPRODUCE_SHA256}
        require(len(paths) == len(set(paths)), "duplicate path")
        require(set(paths) == set(entries) | FLAT | set(documents), "different file list")
        for path, sha in documents.items():
            with package.open(path) as stream:
                require(digest(stream) == sha, "mismatch in " + path)
        for path in FLAT:
            with package.open(path) as outer, (root / path).open("rb") as local:
                require(digest(outer) == digest(local), "different " + path)
        for path, sha in entries.items():
            with package.open(path) as stream:
                require(digest(stream) == sha, "mismatch in " + path)
        print(f"Checked {len(entries):,} archive entries, four shared files and two original documents.")
        for key, record in records.items():
            check_signature(package, key, record["statement"], "M" + key)
        check_signature(package, manifest["theorem"], manifest["statement"], "Proof")
        print(f"Matched {len(records)+1:,} replay signature strings and names.")


def select(query, records, answer):
    if query == "last":
        return answer
    if query.isdecimal():
        query = "tmind_lemma_file_" + query
    if query in records:
        return query
    hits = [key for key in records if key.startswith("tmind_lemma_draft_" + query)]
    require(len(hits) == 1, "use a file number, full name, unique draft hash prefix or 'last'")
    return hits[0]


def tactics(record):
    return record.get("reviewed_tactics", record["tactics"])


def trace(records, answer, end):
    queue = deque([[answer]])
    seen = {answer}
    while queue:
        path = queue.popleft()
        current = path[-1]
        if current == end:
            return path
        rec = records[current]
        for key in REF.findall(rec["statement"] + "\n" + "\n".join(tactics(rec))):
            if key in records and key not in seen:
                queue.append(path + [key])
                seen.add(key)
    raise ValueError("no textual path found")


def cases(records):
    """Repeat the combinatorial count in Part E, independently of the geometry."""
    statement = records["tmind_lemma_file_2946"]["statement"]
    # Only the literal list of pairs is needed. Convert pairs to JSON arrays.
    _, found, rest = statement.partition("let rules : List (List ℕ × ℕ) := ")
    data, end, _ = rest.partition("let hit :=")
    require(found and end, "cannot locate the subset rules in 2946")
    rules = json.loads(data.replace("(", "[").replace(")", "]"))
    require(len(rules) == 19, "unexpected number of subset rules")

    def top(word):
        return word[:5] in ((0, 1, 2, 4, 5), (0, 1, 3, 4, 5))

    def route(word, sign):
        if any(s in (sign, 2) and set(part).issubset(word) for part, s in rules):
            return 0
        if top(word) and word[5:] != (8, 9):
            return 2 + sign
        if sign == 1 and top(tuple(sorted(-k % 10 for k in word))):
            return 4
        return 1

    groups = [[] for _ in range(5)]
    for word in combinations(range(10), 7):
        for sign in (0, 1):
            groups[route(word, sign)].append("".join(map(str, word)) + "/" + str(sign))
    print("Sector words followed by /0 or /1 for the sign. Sorting only.")
    for i, entries in enumerate(groups):
        print(f"Group {i} ({len(entries)})")
        for start in range(0, len(entries), 7):
            print("  " + " ".join(entries[start:start + 7]))
    require(list(map(len, groups)) == [173, 40, 9, 9, 9], "different counts from record 2946")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT, help="directory with Proof.lean")
    commands = parser.add_subparsers(dest="action", required=True)
    check = commands.add_parser("check", help="compare text and hashes, optionally read a zip")
    check.add_argument("--archive", type=Path)
    commands.add_parser("cases", help="sort the 240 signed sector words as in Part E")
    show = commands.add_parser("show", help="read a record")
    show.add_argument("record")
    show.add_argument("--proof", action="store_true", help="also print the recorded proof steps")
    route = commands.add_parser("trace", help="print one path of textual references")
    route.add_argument("record")
    args = parser.parse_args()
    manifest, records, answer = load(args.root)
    if args.action == "cases":
        cases(records)
        return
    if args.action == "check":
        print(f"Matched {len(records):,} records, imports, certificate digest entries and final statement.")
        if args.archive:
            check_archive(args.root, manifest, records, args.archive)
        print("Consistency check only. No Lean replay was performed.")
        return
    key = select(args.record, records, answer)
    if args.action == "trace":
        print(manifest["theorem"])
        for name in trace(records, answer, key):
            print("  -> dependencies/" + name + ".json")
    else:
        rec = records[key]
        print(key, rec["statement"])
        if args.proof:
            print("\n" + ("reviewed_tactics" if "reviewed_tactics" in rec else "tactics"))
            print("\n".join(tactics(rec)))


if __name__ == "__main__":
    try:
        main()
    except (OSError, KeyError, ValueError, zipfile.BadZipFile) as error:
        sys.exit(f"Cannot read this package. {error}")
