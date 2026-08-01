# Agent Spec hierarchy authority gap

A persona-spawn check cannot express hierarchy-scoped mutation authority for existing Agent Specs.

## Reproduction

```bash
bun repro.ts
```

The command intentionally exits with status 1 when the gap is reproduced.

## Expected

An actor authorized to manage its declared subtree may update a descendant, while the same mutation against an unrelated target is denied.

## Actual

The spawn gate sees only the actor persona and target persona. Both targets in the fixture use the same persona, so it allows both even though only one is a descendant.

```text
root -> descendant: spawnGate=true, ancestor=true, expected=true
root -> unrelated:  spawnGate=true, ancestor=false, expected=false
REPRODUCED: a persona-spawn gate cannot distinguish a descendant from an unrelated target with the same persona.
```

## Versions

- Runtime: Bun 1.3.13
- OS: Linux

## Related issue

https://github.com/schickling/dotfiles/issues/1357
