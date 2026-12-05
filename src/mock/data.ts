/**
 * Seeded demo data. In production these come from the FastAPI backend
 * (see src/mock/api.ts for the endpoint-shaped functions).
 * Demand figures are an illustrative, dated snapshot for the prototype.
 */

export const DEMAND_SNAPSHOT = 'Demo snapshot · Nov 2026 · 1,240 junior tech postings (illustrative)'

export interface Goal {
  id: string
  title: string
  bn: string
  blurb: string
  weeks: number
  hoursPerWeek: number
  demand: number // % of postings in target roles that ask for this pathway's core skills
  trend: 'up' | 'flat' | 'down'
  roles: string[]
  available: boolean
  emoji: string
}

export const GOALS: Goal[] = [
  {
    id: 'automation',
    title: 'Junior Automation Developer',
    bn: 'জুনিয়র অটোমেশন ডেভেলপার',
    blurb: 'Write Python scripts that save businesses hours: tidy spreadsheets, rename files, send reports.',
    weeks: 8,
    hoursPerWeek: 4,
    demand: 62,
    trend: 'up',
    roles: ['Automation developer', 'Junior Python developer', 'Freelance scripting (Upwork, Fiverr)'],
    available: true,
    emoji: '⚙️',
  },
  {
    id: 'data',
    title: 'Entry-level Data Analyst',
    bn: 'এন্ট্রি-লেভেল ডেটা অ্যানালিস্ট',
    blurb: 'Clean data, build dashboards, and answer business questions with spreadsheets and SQL.',
    weeks: 10,
    hoursPerWeek: 5,
    demand: 48,
    trend: 'up',
    roles: ['Data analyst', 'MIS executive', 'Business analyst trainee'],
    available: false,
    emoji: '📊',
  },
  {
    id: 'marketing',
    title: 'Digital Marketing Associate',
    bn: 'ডিজিটাল মার্কেটিং অ্যাসোসিয়েট',
    blurb: 'Plan campaigns, read analytics and write content that converts.',
    weeks: 6,
    hoursPerWeek: 4,
    demand: 37,
    trend: 'flat',
    roles: ['Digital marketing executive', 'Social media associate'],
    available: false,
    emoji: '📣',
  },
  {
    id: 'design',
    title: 'Junior UI Designer',
    bn: 'জুনিয়র ইউআই ডিজাইনার',
    blurb: 'Design clear, accessible app screens and hand them off to developers.',
    weeks: 9,
    hoursPerWeek: 5,
    demand: 29,
    trend: 'up',
    roles: ['UI designer', 'Product design intern'],
    available: false,
    emoji: '🎨',
  },
]

export interface Competency {
  id: string
  title: string
  short: string
  bnqf: string
  esco: string
  demand: number
  minutes: number
  prereq: string | null
  why: string
  roles: string[]
}

export const COMPETENCIES: Competency[] = [
  {
    id: 'basics',
    title: 'Python basics & variables',
    short: 'Basics',
    bnqf: 'BNQF Level 4',
    esco: 'ESCO · Python (computer programming)',
    demand: 71,
    minutes: 60,
    prereq: null,
    why: 'Every script starts by storing values in variables.',
    roles: ['Automation developer', 'Data analyst'],
  },
  {
    id: 'conditions',
    title: 'Decisions with if / else',
    short: 'Conditions',
    bnqf: 'BNQF Level 4',
    esco: 'ESCO · Develop software logic',
    demand: 66,
    minutes: 75,
    prereq: 'basics',
    why: 'Scripts need to make choices, like skipping refunds or empty rows.',
    roles: ['Automation developer'],
  },
  {
    id: 'loops',
    title: 'Loops: repeat work automatically',
    short: 'Loops',
    bnqf: 'BNQF Level 4',
    esco: 'ESCO · Use algorithms',
    demand: 64,
    minutes: 90,
    prereq: 'conditions',
    why: 'Loops are how a script handles 10,000 rows as easily as 10.',
    roles: ['Automation developer', 'Junior Python developer'],
  },
  {
    id: 'functions',
    title: 'Functions: reusable steps',
    short: 'Functions',
    bnqf: 'BNQF Level 5',
    esco: 'ESCO · Use software design patterns',
    demand: 58,
    minutes: 90,
    prereq: 'loops',
    why: 'Functions turn a one-off script into a tool you can reuse.',
    roles: ['Junior Python developer'],
  },
  {
    id: 'files',
    title: 'Working with files & CSV',
    short: 'Files & CSV',
    bnqf: 'BNQF Level 5',
    esco: 'ESCO · Manage data files',
    demand: 61,
    minutes: 120,
    prereq: 'functions',
    why: 'Most business automation means reading and writing spreadsheets.',
    roles: ['Automation developer', 'MIS executive'],
  },
  {
    id: 'automation',
    title: 'Automating real tasks',
    short: 'Automation',
    bnqf: 'BNQF Level 5',
    esco: 'ESCO · Automate tasks with scripts',
    demand: 62,
    minutes: 150,
    prereq: 'files',
    why: 'Put it all together: schedule a script that does a real job.',
    roles: ['Automation developer', 'Freelance scripting'],
  },
]

export const compById = (id: string) => COMPETENCIES.find((c) => c.id === id)!

export interface DiagItem {
  id: string
  comp: string
  prompt: string
  code?: string
  options: string[]
  answer: number
  explain: string
}

export const DIAGNOSTIC: DiagItem[] = [
  {
    id: 'd1',
    comp: 'basics',
    prompt: 'What does this print?',
    code: 'price = 120\nprice = price + 30\nprint(price)',
    options: ['120', '150', 'price + 30', 'An error'],
    answer: 1,
    explain: 'The variable is updated to 120 + 30 before it is printed.',
  },
  {
    id: 'd2',
    comp: 'conditions',
    prompt: 'Which line correctly checks if an order is a refund (a negative amount)?',
    options: ['if amount < 0:', 'if amount = negative:', 'if amount < 0', 'when amount < 0:'],
    answer: 0,
    explain: 'Python uses "if", a comparison, and a colon.',
  },
  {
    id: 'd3',
    comp: 'loops',
    prompt: 'How many times does this print "hi"?',
    code: 'for i in range(1, 5):\n    print("hi")',
    options: ['5 times', '4 times', '6 times', 'It never prints'],
    answer: 1,
    explain: 'range(1, 5) gives 1, 2, 3, 4: the end number is not included.',
  },
  {
    id: 'd4',
    comp: 'functions',
    prompt: 'What does a function return if it has no return statement?',
    options: ['0', 'An empty string', 'None', 'The last value it calculated'],
    answer: 2,
    explain: 'Without return, a Python function gives back None.',
  },
  {
    id: 'd5',
    comp: 'files',
    prompt: 'Which is the safest way to open a file so it always closes?',
    options: ['f = open("a.csv")', 'with open("a.csv") as f:', 'open.file("a.csv")', 'read("a.csv")'],
    answer: 1,
    explain: 'The with-block closes the file automatically, even after an error.',
  },
]

/* ---------------- Focus session content: loops ---------------- */

export interface PracticeItem {
  id: string
  prompt: string
  code?: string
  options: string[]
  answer: number
  misconception: string
  feedbackRight: string
  feedbackWrong: string[]
  ladder: string[] // help ladder steps 1-6 (PRD §8.2)
}

export const LOOP_WARMUP: PracticeItem = {
  id: 'w1',
  prompt: 'Quick warm-up from last time. What does this print?',
  code: 'amount = 500\nif amount > 0:\n    print("sale")\nelse:\n    print("refund")',
  options: ['sale', 'refund', 'sale and refund', 'Nothing'],
  answer: 0,
  misconception: 'if/else runs both branches',
  feedbackRight: '500 is greater than 0, so only the "sale" branch runs. Nice recall.',
  feedbackWrong: ['Only one branch of an if/else ever runs. 500 > 0 is True, so it prints "sale".'],
  ladder: [
    'What do you think happens first: the check, or the print?',
    'Look at the condition on line 2. Is it True or False for 500?',
    'This is about if/else: exactly one branch runs.',
    'Since 500 > 0 is True, Python runs the indented line right under the if.',
    'Similar example: x = -2; if x > 0: print("up") else: print("down") prints "down".',
    'Full explanation: the condition 500 > 0 is True, so line 3 runs and prints "sale". The else branch is skipped entirely.',
  ],
}

export const LOOP_PRACTICE: PracticeItem[] = [
  {
    id: 'p1',
    prompt: 'A shop has 3 orders. How many times does the loop body run?',
    code: 'orders = [1200, 450, 800]\nfor amount in orders:\n    print(amount)',
    options: ['Once', '3 times', '4 times', '1200 times'],
    answer: 1,
    misconception: 'loop runs once / runs value times',
    feedbackRight: 'Yes: one pass per item in the list, so 3 passes.',
    feedbackWrong: ['A for loop runs its body once for each item in the list. There are 3 items, so 3 passes.'],
    ladder: [
      'What do you think "amount" holds the first time through?',
      'Count the items in the list on line 1.',
      'This is about iteration: a for loop visits each item once.',
      'The loop gives "amount" the value 1200, then 450, then 800.',
      'Similar example: for name in ["Rina", "Tamim"]: print(name) prints 2 lines.',
      'Full explanation: the body runs once per item. 3 items means 3 runs, printing 1200, 450 and 800.',
    ],
  },
  {
    id: 'p2',
    prompt: 'What is printed at the end?',
    code: 'total = 0\nfor amount in [100, 200, 300]:\n    total = total + amount\nprint(total)',
    options: ['300', '600', '0', '100200300'],
    answer: 1,
    misconception: 'accumulator keeps only last value',
    feedbackRight: 'Correct: total collects every amount: 100 + 200 + 300 = 600.',
    feedbackWrong: [
      'total is updated each pass and keeps its old value: 0 → 100 → 300 → 600.',
    ],
    ladder: [
      'What is the value of total after the first pass?',
      'Trace it: write down total after each of the three passes.',
      'This pattern is called an accumulator: a variable that builds up a result.',
      'After pass 1 total is 100. After pass 2 it is 300…',
      'Similar example: count = 0; for x in [5, 5]: count = count + 1 → count is 2.',
      'Full explanation: total starts at 0 once, before the loop. Each pass adds the amount: 100, 300, 600. print runs once, after the loop.',
    ],
  },
  {
    id: 'p3',
    prompt: 'You want to print each order number from 1 to 5. Which line is right?',
    options: ['for n in range(5):', 'for n in range(1, 5):', 'for n in range(1, 6):', 'for n in range(0, 5):'],
    answer: 2,
    misconception: 'range end is inclusive',
    feedbackRight: 'Exactly: range stops just before the end number, so you need 6 to reach 5.',
    feedbackWrong: ['range(start, end) stops before end. To include 5 you need range(1, 6).'],
    ladder: [
      'What numbers do you think range(1, 5) produces?',
      'Try listing range(1, 5) out loud: does it include 5?',
      'This is about range boundaries: the end is excluded.',
      'range(1, 5) gives 1, 2, 3, 4. You need one more.',
      'Similar example: range(2, 4) gives 2 and 3 only.',
      'Full explanation: range(1, 6) gives 1, 2, 3, 4, 5. The end value 6 is not included.',
    ],
  },
]

export const LOOP_EXPLANATIONS = {
  concise: {
    title: 'In short',
    paras: [
      'A for loop repeats the same steps for every item in a list.',
      'Each time round, the loop variable holds the next item.',
      'Code that is indented under the for line runs on every pass. Code that is not indented runs once, after the loop.',
    ],
  },
  example: {
    title: 'Worked example',
    steps: [
      { label: 'Goal', text: 'Add up today\'s sales: 1200, 450 and 800 taka.' },
      { label: 'Step 1', text: 'Start a running total at zero, before the loop.', code: 'total = 0' },
      { label: 'Step 2', text: 'Visit each amount in the list.', code: 'for amount in [1200, 450, 800]:' },
      { label: 'Step 3', text: 'Add the current amount to the total (indented, so it repeats).', code: '    total = total + amount' },
      { label: 'Step 4', text: 'After the loop, print the result once (not indented).', code: 'print(total)  # 2450' },
    ],
  },
  visual: {
    title: 'See it step by step',
    trace: [
      { pass: 1, amount: 1200, total: 1200 },
      { pass: 2, amount: 450, total: 1650 },
      { pass: 3, amount: 800, total: 2450 },
    ],
  },
}

/* ---------------- Build mode: speech-to-code ---------------- */

export const BUILD_TASK = {
  title: 'Sum today\'s sales, skipping refunds',
  brief:
    'A small shop in Mirpur records orders as numbers. Refunds are negative. Describe, in your own words, a script that adds up only the real sales and prints the total once.',
  orders: [1200, -300, 450, 800, -50],
  expected: 2450,
  sampleTranscript:
    'orders list er proti ta amount er jonno, total zero set koro, tarpor amount positive hole total e add koro, sheshe total print koro.',
  sampleTranscriptEn:
    'For each amount in the orders list, set total to zero, then if the amount is positive add it to total, and at the end print total.',
}

/* ---------------- Review queue (spaced, interleaved) ---------------- */

export interface ReviewCard {
  id: string
  comp: string
  prompt: string
  code?: string
  answer: string
  due: string
  recall: number
  type: string
}

export const REVIEW_CARDS: ReviewCard[] = [
  {
    id: 'r1',
    comp: 'basics',
    type: 'Predict output',
    prompt: 'What is the value of x?',
    code: 'x = 7\nx = x * 2\nx = x - 4',
    answer: '10. x goes 7 → 14 → 10.',
    due: 'Last practised 4 days ago',
    recall: 71,
  },
  {
    id: 'r2',
    comp: 'loops',
    type: 'Spot the bug',
    prompt: 'This should print 1 to 3. What is wrong?',
    code: 'for n in range(1, 3):\n    print(n)',
    answer: 'range(1, 3) stops at 2. Use range(1, 4).',
    due: 'You found this tricky yesterday',
    recall: 58,
  },
  {
    id: 'r3',
    comp: 'conditions',
    type: 'Explain',
    prompt: 'In your own words: when does the else branch run?',
    answer: 'Only when the if condition is False.',
    due: 'Last practised 6 days ago',
    recall: 66,
  },
  {
    id: 'r4',
    comp: 'loops',
    type: 'Transfer',
    prompt: 'A list holds 4 exam scores. Describe a loop that counts how many are 40 or above.',
    answer: 'Start count = 0 before the loop; for each score, if score >= 40, add 1 to count; print count after the loop.',
    due: 'New context for a skill you know',
    recall: 63,
  },
]

/* ---------------- Mentor / cohort ---------------- */

export const COHORT = [
  { name: 'Nadia R.', m: [0.92, 0.85, 0.55, 0.2, 0.05, 0] },
  { name: 'Rafi H.', m: [0.88, 0.6, 0.3, 0.1, 0, 0] },
  { name: 'Sumaiya K.', m: [0.95, 0.9, 0.82, 0.64, 0.4, 0.1] },
  { name: 'Tanvir A.', m: [0.7, 0.45, 0.25, 0, 0, 0] },
  { name: 'Mitu D.', m: [0.9, 0.88, 0.76, 0.7, 0.55, 0.3] },
  { name: 'Arif S.', m: [0.85, 0.7, 0.35, 0.15, 0, 0] },
  { name: 'Jannat F.', m: [0.98, 0.93, 0.9, 0.8, 0.72, 0.5] },
  { name: 'Hasib M.', m: [0.6, 0.4, 0.2, 0, 0, 0] },
  { name: 'Priya B.', m: [0.9, 0.8, 0.38, 0.22, 0.1, 0] },
  { name: 'Sabbir N.', m: [0.82, 0.78, 0.66, 0.5, 0.3, 0.1] },
]

export const MENTOR_ALERTS = [
  {
    id: 'a1',
    learner: 'Rafi H.',
    kind: 'Disengagement after a regular pattern',
    summary: 'Has not completed a review in 9 days after a 3-week streak of 4 sessions a week.',
    suggestion: 'Send a short check-in message and offer a 10-minute review block.',
    evidence: [
      'Nov 4–24 · 12 focus blocks completed (avg 4/week)',
      'Nov 24 · last review session, 3 of 5 loop items correct',
      'Nov 26 · started a session, left after 2 minutes (connection stable)',
      'Dec 5 · 6 reviews now overdue',
    ],
  },
  {
    id: 'a2',
    learner: 'Priya B.',
    kind: 'Persistent difficulty on one competency',
    summary: 'Loops: 4 sessions, mastery estimate stuck near 0.38. Repeated "resets total inside loop" error.',
    suggestion: 'Assign the worked-example set on accumulators, or book a 15-minute mentor call.',
    evidence: [
      '4 loop sessions in 10 days',
      '7 of 11 accumulator items wrong with the same misconception tag',
      'Hint level 4+ needed on 6 items',
      'Confidence ratings high (4/5) while accuracy low: calibration gap',
    ],
  },
]

export const MISCONCEPTIONS = [
  { tag: 'Resets accumulator inside the loop', learners: 7, comp: 'Loops' },
  { tag: 'Treats range() end as inclusive', learners: 5, comp: 'Loops' },
  { tag: 'Uses = instead of == in conditions', learners: 3, comp: 'Conditions' },
]

export const HELD_ITEMS = [
  {
    id: 'L-214',
    comp: 'Loops',
    reason: 'Unusual error pattern: 6 of 8 high-mastery learners answered wrong (possible ambiguous wording).',
    prompt: 'How many times does while n < 5 run if n starts at 5 and increases by 1?',
  },
  {
    id: 'F-031',
    comp: 'Functions',
    reason: 'Validator uncertain: second model could not confirm answer key against source library.',
    prompt: 'What does print(add(2)) show if def add(a, b=3): return a + b ?',
  },
]
