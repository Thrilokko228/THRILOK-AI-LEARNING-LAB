"""Validate every Python example and execute those using only the standard library.

Third-party examples are syntax-checked but not run in CI, so CI never downloads
large ML frameworks or model weights.
"""
from __future__ import annotations

import ast
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
EXAMPLES = ROOT / "python-examples"
STDLIB = set(getattr(sys, "stdlib_module_names", ()))
LOCAL_MODULES = {path.stem for path in EXAMPLES.glob("*.py")}
TIMEOUT_SECONDS = 20


def imported_roots(source: str) -> set[str]:
    tree = ast.parse(source)
    roots: set[str] = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            roots.update(alias.name.split(".")[0] for alias in node.names)
        elif isinstance(node, ast.ImportFrom) and node.module:
            roots.add(node.module.split(".")[0])
    return roots


def main() -> int:
    files = sorted(EXAMPLES.glob("*.py"))
    if not files:
        print("ERROR: no Python examples found")
        return 1

    runnable: list[pathlib.Path] = []
    skipped: list[tuple[pathlib.Path, set[str]]] = []
    for path in files:
        source = path.read_text(encoding="utf-8")
        compile(source, str(path), "exec")
        dependencies = imported_roots(source)
        external = dependencies - STDLIB - LOCAL_MODULES
        if external:
            skipped.append((path, external))
        else:
            runnable.append(path)

    failures: list[str] = []
    for path in runnable:
        try:
            result = subprocess.run(
                [sys.executable, str(path)],
                cwd=ROOT,
                capture_output=True,
                text=True,
                timeout=TIMEOUT_SECONDS,
                check=False,
            )
        except subprocess.TimeoutExpired:
            failures.append(f"{path.name}: exceeded {TIMEOUT_SECONDS}s")
            continue
        if result.returncode:
            failures.append(
                f"{path.name}: exit {result.returncode}\n{result.stdout}\n{result.stderr}"
            )
        else:
            print(f"PASS {path.name}")
            if result.stdout.strip():
                print(result.stdout.strip())

    for path, dependencies in skipped:
        print(f"SYNTAX-ONLY {path.name} (external dependencies: {', '.join(sorted(dependencies))})")

    print(f"\nChecked {len(files)} Python files; executed {len(runnable)}; syntax-only {len(skipped)}.")
    if failures:
        print("\n".join(failures))
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
