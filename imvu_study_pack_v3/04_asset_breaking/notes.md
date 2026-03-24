# Asset Breaking

## Current hypothesis
Assets do not look like ready-to-use GLB/GLTF files. They may be:
- custom containers
- compressed chunks with proprietary headers
- partially encrypted or obfuscated payloads

## Strategy
1. Capture raw binaries
2. Inspect headers
3. Search for known signatures
4. Attempt decompression from offsets
5. Compare multiple assets of same category
