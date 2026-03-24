# MITM / Local Overrides Strategy

## Goal
Inject hooks directly into the minified runtime before the browser executes it.

## Safer entry options
- Chrome DevTools Local Overrides
- Service worker-style interception in controlled environments
- Local proxy for script rewrite (advanced)

## Why this matters
If controllers live in closures or private modules, post-load console access may never see them.
Rewriting the source in-flight can expose or log the exact objects at initialization time.

## What to inject
- logs around object creation
- logs around avatar/look controller creation
- logs around asset resolution
- logs around scene update / render scheduling
