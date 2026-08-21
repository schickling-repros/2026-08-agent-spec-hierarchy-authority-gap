# Agent Policy Resource-effect E2E fixture

This intentionally small documentation change is the external side effect used
to test the Agent Policy Resource-effect prototype.

The test requires an explicit agent-local binding intent for `gh pr create`,
creates the pull request under `schickling-assistant`, and verifies that the
policy engine resolves the returned PR URI before attempting the Agent Spec
binding. The repository contains no production system or deployed artifact.
