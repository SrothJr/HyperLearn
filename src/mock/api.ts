/**
 * Mock API layer.
 * Each function mirrors an endpoint of the planned FastAPI backend (PRD §12)
 * and simulates latency. Replacing this file with a generated OpenAPI client
 * is the only change needed to go live.
 */
import { BUILD_TASK, COMPETENCIES, DIAGNOSTIC } from './data'

export const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))
const jitter = (base: number) => base + Math.round(Math.random() * base * 0.4)

/** Simulates SSE token streaming from the tutor endpoint. */
export async function* streamText(text: string, speed = 18): AsyncGenerator<string> {
  await delay(jitter(450))
  const words = text.split(/(\s+)/)
  let acc = ''
  for (const w of words) {
    acc += w
    yield acc
    await delay(w.trim() ? speed + Math.random() * speed : 0)
  }
}

/** POST /diagnostic/score → placement per competency (simple BKT-style prior). */
export async function scoreDiagnostic(answers: Record<string, { correct: boolean; confidence: number }>) {
  await delay(jitter(1200))
  const placement: Record<string, number> = {}
  COMPETENCIES.forEach((c) => (placement[c.id] = 0))
  DIAGNOSTIC.forEach((d) => {
    const a = answers[d.id]
    if (!a) return
    placement[d.comp] = a.correct ? (a.confidence >= 3 ? 0.85 : 0.65) : 0.25
  })
  // Demo guarantee: the story always lands on Loops as the next step.
  placement.basics = Math.max(placement.basics, 0.85)
  placement.conditions = Math.max(placement.conditions, 0.82)
  placement.loops = Math.min(placement.loops, 0.45)
  placement.functions = Math.min(placement.functions, 0.3)
  placement.files = Math.min(placement.files, 0.2)
  placement.automation = 0
  return placement
}

/** GET /next-step → recommendation with plain-language reason (FR-4, FR-12). */
export async function getNextStep() {
  await delay(jitter(700))
  return {
    kind: 'focus' as const,
    comp: 'loops',
    title: 'Loops: repeat work automatically',
    minutes: 20,
    reason:
      'You showed you can use variables and if/else. Your check on range() was unsure, and loops unlock the next 3 skills on your path.',
    evidence: [
      'Diagnostic: if/else correct, confidence 4/5',
      'Diagnostic: range(1, 5) item — answered with low confidence',
      'Loops is a prerequisite for Functions, Files and Automation',
    ],
    benefit: 'Finishing this block should move Loops from "attempted" toward "demonstrated".',
    alternatives: [
      { id: 'review', title: '10-minute review of if/else', minutes: 10 },
      { id: 'build', title: 'Build: sum today\'s sales (practical task)', minutes: 25 },
      { id: 'listen', title: 'Listen: loops explained (audio + transcript)', minutes: 8 },
    ],
  }
}

/** POST /speech-to-code/interpret → requirement + plan + code, built exactly as described. */
export async function interpretDescription(text: string) {
  await delay(jitter(1400))
  const t = text.toLowerCase()
  const resetsInside = !/\b(before|age|aage|agey|outside|baire|shurute|first)\b/.test(t)
  const skipsRefunds = /(positive|greater|> ?0|boro|more than zero|above zero|refund)/.test(t)
  const requirement = [
    'Go through every amount in the orders list.',
    resetsInside ? 'Inside the loop: set total to 0.' : 'Before the loop: set total to 0.',
    skipsRefunds ? 'If the amount is positive, add it to total.' : 'Add every amount to total.',
    'After the loop, print total once.',
  ]
  const plan = resetsInside
    ? ['for each amount in orders', '    total ← 0', skipsRefunds ? '    if amount > 0: total ← total + amount' : '    total ← total + amount', 'print total']
    : ['total ← 0', 'for each amount in orders', skipsRefunds ? '    if amount > 0: total ← total + amount' : '    total ← total + amount', 'print total']
  const body = skipsRefunds ? '    if amount > 0:\n        total = total + amount' : '    total = total + amount'
  const orders = `orders = [${BUILD_TASK.orders.join(', ')}]\n`
  const code = resetsInside
    ? `${orders}\nfor amount in orders:\n    total = 0\n${body}\n\nprint(total)\n`
    : `${orders}total = 0\n\nfor amount in orders:\n${body}\n\nprint(total)\n`
  return { requirement, plan, code }
}

export interface TestResult {
  name: string
  pass: boolean
  detail: string
}

/**
 * POST /sandbox/run → runs the learner's code against task tests.
 * Prototype: a tiny static analysis that mirrors what the real sandbox reports.
 */
export async function runTests(code: string): Promise<TestResult[]> {
  await delay(jitter(1500))
  const lines = code.split('\n')
  const forIdx = lines.findIndex((l) => /^\s*for\s+\w+\s+in\s+/.test(l))
  const initIdx = lines.findIndex((l) => /^\s*total\s*=\s*0\s*$/.test(l))
  const initIndent = initIdx >= 0 ? lines[initIdx].match(/^\s*/)![0].length : -1
  const initOutside = initIdx >= 0 && initIdx < forIdx && initIndent === 0
  const hasFilter = /if\s+amount\s*>\s*0/.test(code) || /if\s+amount\s*>=\s*1/.test(code)
  const printIdx = lines.findIndex((l) => /print\(\s*total\s*\)/.test(l))
  const printOutside = printIdx >= 0 && !/^\s/.test(lines[printIdx])

  const sum = initOutside ? (hasFilter ? 2450 : 2100) : hasFilter ? 0 : -50
  const shown = initOutside ? sum : hasFilter ? 0 : -50
  return [
    {
      name: 'Adds up all real sales → 2450',
      pass: initOutside && hasFilter && printOutside,
      detail: initOutside && hasFilter ? 'Got 2450 ✓' : `Expected 2450, got ${shown}`,
    },
    {
      name: 'Skips refunds (negative amounts)',
      pass: hasFilter,
      detail: hasFilter ? 'Refunds ignored ✓' : 'Refunds were added to the total',
    },
    {
      name: 'Prints the total exactly once',
      pass: printOutside,
      detail: printOutside ? 'Printed once ✓' : 'print() ran on every pass',
    },
    {
      name: 'Works with an empty orders list → 0',
      pass: initOutside,
      detail: initOutside ? 'Got 0 ✓' : "NameError: name 'total' is not defined",
    },
  ]
}

/** Tutor reply for the build task (help ladder, never fixes the bug for the learner). */
export const BUILD_LADDER = [
  'What do you expect total to be after the second order? Trace it out loud.',
  'Look at the line total = 0. How many times does it run?',
  'This is about where a variable is initialised: inside a loop, a line runs on every pass.',
  'Your description says to set total to zero for each amount. That wipes out the running sum each time.',
  'Similar example: count = 0 written inside "for x in [1,2,3]" means count ends at 1, not 3.',
  'I won\'t rewrite it for you on a graded task, but update your description so total starts at zero once, before the loop, then re-generate.',
]

/** POST /mentor/message */
export async function sendMentorAction() {
  await delay(jitter(900))
  return { ok: true }
}

/** POST /credentials/verify */
export async function verifyBadge() {
  await delay(jitter(1600))
  return {
    valid: true,
    checks: [
      'Signature valid (Ed25519, issuer DID)',
      'Issuer: HyperLearn Academy, Dhaka',
      'Not revoked · Not expired',
      'Evidence links reachable',
    ],
  }
}
