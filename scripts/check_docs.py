#!/usr/bin/env python3
"""Repository health & documentation integrity validator for cs-self-learning.

Checks:
1. mkdocs.yml syntax and duplicate mapping keys (e.g., duplicate nav_translations).
2. All nav entries exist in docs/.
3. No orphan Chinese .md files in docs/ missing from mkdocs.yml nav.
4. Internal relative .md links resolve to existing files in docs/.
5. Bilingual (.md / .en.md) pairing coverage (reported as warnings for known legacy exceptions).
"""

from __future__ import annotations

import os
import re
import sys
from urllib.parse import unquote
import yaml


KNOWN_MISSING_EN: set[str] = set()


class UniqueKeyLoader(yaml.SafeLoader):
    """YAML loader that records duplicate mapping keys."""

    duplicate_keys: list[tuple[str, int]] = []


def _construct_mapping(loader: UniqueKeyLoader, node: yaml.MappingNode, deep: bool = False):
    mapping = {}
    for key_node, value_node in node.value:
        key = loader.construct_object(key_node, deep=deep)
        if key in mapping:
            loader.duplicate_keys.append((str(key), key_node.start_mark.line + 1))
        mapping[key] = loader.construct_object(value_node, deep=deep)
    return mapping


UniqueKeyLoader.add_constructor(
    yaml.resolver.BaseResolver.DEFAULT_MAPPING_TAG, _construct_mapping
)
UniqueKeyLoader.add_multi_constructor(
    "tag:yaml.org,2002:python/", lambda loader, suffix, node: None
)


def walk_nav(node, acc: list[str]) -> None:
    if isinstance(node, list):
        for item in node:
            walk_nav(item, acc)
    elif isinstance(node, dict):
        for value in node.values():
            walk_nav(value, acc)
    elif isinstance(node, str):
        acc.append(node)


def check_internal_links(docs_dir: str, rel_path: str) -> list[str]:
    errors: list[str] = []
    full_path = os.path.join(docs_dir, rel_path)
    with open(full_path, encoding="utf-8") as f:
        text = f.read()

    # Strip fenced code blocks to avoid false positives
    text = re.sub(r"```.*?```", "", text, flags=re.DOTALL)
    # Match inline markdown links [text](target)
    for match in re.finditer(r"!?\[[^\]]*\]\(([^)]+)\)", text):
        raw_target = match.group(1).strip()
        if not raw_target or raw_target.startswith(("#", "http://", "https://", "mailto:")):
            continue
        target = raw_target.split("#", 1)[0].split("?", 1)[0].strip()
        if not target or not target.endswith(".md"):
            continue
        target = unquote(target)
        base_dir = os.path.dirname(full_path)
        resolved = os.path.normpath(os.path.join(base_dir, target))
        if not os.path.isfile(resolved):
            # Also try resolving relative to docs root (mkdocs-static-i18n sometimes uses root-relative links)
            root_resolved = os.path.normpath(os.path.join(docs_dir, target.lstrip("./")))
            if not os.path.isfile(root_resolved):
                errors.append(f"Broken relative link in {rel_path}: {raw_target}")
    return errors


def main() -> int:
    repo_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    mkdocs_path = os.path.join(repo_root, "mkdocs.yml")
    docs_dir = os.path.join(repo_root, "docs")

    errors: list[str] = []
    warnings: list[str] = []

    UniqueKeyLoader.duplicate_keys = []
    with open(mkdocs_path, encoding="utf-8") as f:
        cfg = yaml.load(f, Loader=UniqueKeyLoader)

    for dup_key, line_no in UniqueKeyLoader.duplicate_keys:
        errors.append(f"Duplicate YAML key in mkdocs.yml line {line_no}: {dup_key!r}")

    nav_files: list[str] = []
    walk_nav(cfg.get("nav", []), nav_files)
    nav_set = set(nav_files)

    if len(nav_files) != len(nav_set):
        seen: set[str] = set()
        for item in nav_files:
            if item in seen:
                errors.append(f"Duplicate nav path in mkdocs.yml: {item}")
            seen.add(item)

    zh_files: set[str] = set()
    en_files: set[str] = set()
    all_md_files: list[str] = []

    for root, _, files in os.walk(docs_dir):
        for fn in files:
            if not fn.endswith(".md"):
                continue
            rel = os.path.relpath(os.path.join(root, fn), docs_dir).replace(os.sep, "/")
            all_md_files.append(rel)
            if fn.endswith(".en.md"):
                en_files.add(rel[:-6] + ".md")
            else:
                zh_files.add(rel)

    for missing in sorted(nav_set - zh_files):
        errors.append(f"Nav entry missing file in docs/: {missing}")

    for orphan in sorted(zh_files - nav_set):
        errors.append(f"Orphan docs file not listed in mkdocs.yml nav: {orphan}")

    for orphan_en in sorted(en_files - zh_files):
        errors.append(f"English file without Chinese counterpart: {orphan_en[:-3]}.en.md")

    for missing_en in sorted(zh_files - en_files):
        if missing_en in KNOWN_MISSING_EN:
            warnings.append(f"Known legacy file missing English translation: {missing_en}")
        else:
            errors.append(f"Missing English translation (.en.md) for: {missing_en}")

    for rel in sorted(all_md_files):
        errors.extend(check_internal_links(docs_dir, rel))

    print(f"Checked {len(nav_set)} nav entries, {len(zh_files)} zh docs, {len(en_files)} en docs.")
    for w in warnings:
        print(f"[WARN] {w}")
    for e in errors:
        print(f"[ERROR] {e}")

    if errors:
        print(f"\nValidation failed with {len(errors)} error(s).")
        return 1

    print("All documentation integrity checks passed!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
