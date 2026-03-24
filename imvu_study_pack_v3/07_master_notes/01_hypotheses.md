# Hypotheses

## H1 — Runtime recomposition exists
The viewer likely supports live avatar recomposition internally. The challenge is not capability, but access path.

## H2 — Missing entrypoint is due to encapsulation
Functions were not found because they may live in:
- closures
- module-scoped objects
- minified factories
- WASM-backed execution

## H3 — Asset binaries are not final public 3D assets
They may require:
- decompression
- key-driven decryption
- metadata assembly
- runtime conversion

## H4 — Early instrumentation is better than late console probing
Capturing object creation at init time is more promising than searching after boot.
