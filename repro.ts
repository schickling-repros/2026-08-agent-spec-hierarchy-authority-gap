type Persona = "orchestrator" | "worker"

const spawn: Record<Persona, ReadonlyArray<Persona>> = {
  orchestrator: ["worker"],
  worker: [],
}

const persona: Record<string, Persona> = {
  root: "orchestrator",
  descendant: "worker",
  otherRoot: "orchestrator",
  unrelated: "worker",
}

const supervisor: Record<string, string | undefined> = {
  root: undefined,
  descendant: "root",
  otherRoot: undefined,
  unrelated: "otherRoot",
}

const currentSpawnGate = (actor: string, target: string) =>
  spawn[persona[actor]!]!.includes(persona[target]!)

const isAncestor = (actor: string, target: string) => {
  let cursor = supervisor[target]
  while (cursor !== undefined) {
    if (cursor === actor) return true
    cursor = supervisor[cursor]
  }
  return false
}

const cases = [
  { actor: "root", target: "descendant", expected: true },
  { actor: "root", target: "unrelated", expected: false },
] as const

let failed = false

for (const testCase of cases) {
  const actual = currentSpawnGate(testCase.actor, testCase.target)
  const relation = isAncestor(testCase.actor, testCase.target)
  console.log(
    `${testCase.actor} -> ${testCase.target}: spawnGate=${actual}, ancestor=${relation}, expected=${testCase.expected}`,
  )
  if (actual !== testCase.expected) failed = true
}

if (!failed) throw new Error("reproduction did not expose the authority gap")

console.error(
  "REPRODUCED: a persona-spawn gate cannot distinguish a descendant from an unrelated target with the same persona.",
)
process.exit(1)
