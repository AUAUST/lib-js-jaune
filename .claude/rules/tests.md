---
paths:
  - tests/**
  - "**/*.test.*"
---

<!-- @reference @auaust/engrenage/metalbrain/rules/tests.md -->

# Tests

Refines Verification and Project structure › A test of public behavior for test files.

## Not checked by tools

- Share each helper, fixture and instance, those existing tests provide included, with every case it can serve. Give a case its own only where sharing cannot work: the case changes state another case reads, or a result would depend on the order cases run in.
- Assert the behavior the tested contract states, through the surface the test imports, an internal module's reached through `.src` included, never what a change keeping that behavior could alter.
- Let nothing that varies between runs decide a result: await the effect itself or control the time the code reads, never wait a fixed delay.

<!-- @end -->
