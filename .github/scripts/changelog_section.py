#!/usr/bin/env python3
"""Extract one version's section from CHANGELOG.md.

Usage:
    changelog_section.py 1.2.3 [--out release-notes.md]

Writes the section body to stdout (and optionally to a file). Exits non-zero
if the version has no section, so a release can't ship empty notes.

Matches `## [1.2.3]` (with optional surrounding text) up to the next `## [`
heading or end of file. Written as a file rather than an inline heredoc so the
indentation is stable and the logic can be tested outside Actions.
"""

from __future__ import annotations

import argparse
import re
import sys

HEADING = re.compile(r"^## \[(?P<version>[^\]]+)\][^\n]*\n", re.MULTILINE)
# Link-reference definitions such as `[1.2.3]: https://...` close each section.
# They're a Markdown implementation detail and read as noise in release notes.
LINK_DEF = re.compile(r"^\[[^\]]+\]:\s*\S+\s*$")


def _strip_link_defs(body: str) -> str:
    lines = body.splitlines()
    while lines and (not lines[-1].strip() or LINK_DEF.match(lines[-1].strip())):
        lines.pop()
    return "\n".join(lines).strip()


def extract(text: str, version: str) -> str | None:
    """Return the body of `## [version]`, or None when absent."""
    headings = list(HEADING.finditer(text))
    for index, match in enumerate(headings):
        if match.group("version") != version:
            continue
        start = match.end()
        end = headings[index + 1].start() if index + 1 < len(headings) else len(text)
        return _strip_link_defs(text[start:end])
    return None


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("version", help="Version without the leading v, e.g. 1.2.3")
    parser.add_argument("--file", default="CHANGELOG.md", help="Changelog path")
    parser.add_argument("--out", help="Also write the body to this file")
    args = parser.parse_args()

    try:
        text = open(args.file, encoding="utf-8").read()
    except OSError as exc:
        print(f"::error::Cannot read {args.file}: {exc}", file=sys.stderr)
        return 1

    body = extract(text, args.version)
    if body is None:
        print(
            f"::error::No CHANGELOG.md section found for [{args.version}]. "
            f"Add one before tagging.",
            file=sys.stderr,
        )
        return 1
    if not body:
        print(
            f"::error::CHANGELOG.md section for [{args.version}] is empty.",
            file=sys.stderr,
        )
        return 1

    if args.out:
        with open(args.out, "w", encoding="utf-8") as handle:
            handle.write(body + "\n")

    print(body)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
