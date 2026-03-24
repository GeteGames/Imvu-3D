# WASM Investigation

## Why it matters
If look recomposition, decryption, or rig logic lives in WASM, normal JS hooks may only observe I/O and never expose the actual state machine.

## Things to verify
- Does Network load `.wasm`?
- Does `WebAssembly.instantiate` fire?
- Is memory exported?
- Are there obvious strings, matrices, or repeating structures during look load?

## Next-level ideas
- Compare memory snapshots before/after look changes
- Search memory for likely float matrices
- Search for keys or repeated asset identifiers
