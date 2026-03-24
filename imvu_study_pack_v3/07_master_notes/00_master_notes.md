# IMVU Reverse Engineering — Master Notes V3

## What changed in this revision
This revision expands the study beyond manual console observation and includes:
- WASM suspicion/investigation
- early hook injection
- scalable instrumentation via Puppeteer
- offline binary analysis
- MITM / local override control

## Core boundary discovered
You reached the boundary between:
- declarative avatar state (look / asset references)
- execution runtime (composition / rig / render / possibly decryption)

## New strong possibilities
1. Runtime control may still be viable if the true initialization path is captured early enough.
2. WASM may explain why higher-level JS control points were not visible.
3. Binary assets may be unpackable offline if compression/custom headers are understood.
4. Network capture plus binary analysis can become a full pipeline.
