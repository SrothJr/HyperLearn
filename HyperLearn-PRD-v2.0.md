re# HyperLearn Product Requirements Document v2.0

Dec 5, 2026 · @xenopop

## Document control

HyperLearn v2.0 expands the v1.0 concept PRD with nine new capabilities, measurable acceptance criteria, an evaluation plan and a technical architecture.

| Field | Value |
| --- | --- |
| Product | HyperLearn |
| Document type | Product Requirements Document |
| Version | 2.0 (supersedes 1.0, 5 December 2026) |
| Status | Concept definition, pre-implementation |
| Competition category | Education (Edtech) |
| Primary SDG | SDG 4, Target 4.5: equal access for vulnerable learners, including persons with disabilities |
| Secondary SDG | SDG 4, Target 4.4: youth and adults with relevant skills for employment |
| First market | Bangladesh (Bangla and English) |

### What changed from v1.0

- **Nine new capabilities (FR-15 to FR-23):** live job-market skills map, portfolio and verifiable credentials, AI mock interviews, self-regulation support, human-in-the-loop dashboard, built-in experimentation, nationwide access and offline mode, cost-aware generation, and peer learning.
- **Acceptance criteria** for every functional requirement, so each can be tested.
- **Learning-science table** that maps each feature to its evidence base, plus an explicit list of claims HyperLearn does not make.
- **UDL 3.0 and WCAG 2.2** written as concrete requirements instead of general intent.
- **Ethics and privacy** aligned with Bangladesh's Personal Data Protection Ordinance 2025.
- **Non-functional requirements, technical architecture, evaluation plan and business model** added as full sections.
- **Competition MVP scope** defined, separate from the long-term roadmap.

## 1. Product summary and problem

HyperLearn is an AI-powered adaptive learning platform that takes learners from a career goal to verified, job-relevant competence, adjusting how it teaches based on evidence of what works for each learner.

It is built for learners who do not thrive in fixed course formats: people who need shorter steps, frequent feedback, audio support, structure, less visual load or other ways to show what they know. It is inclusive by default. It never asks for a diagnosis and never makes one.

**Product promise:** HyperLearn helps every learner find a more effective path to real-world competence.

### 1.1 Product definition: a closed learning loop

HyperLearn is neither a lesson library nor a chatbot. It is a closed-loop system in which every learner attempt produces evidence, the evidence updates a model of what the learner knows, and that model decides the next step.

&#91;embedded content: HyperLearn closed learning loop · 8 stages\]

The inner loop (activity, evidence, model, next step) runs every session; the outer loop (review, transfer, project) is what turns practice into verified skill.

### 1.2 User problem

Most online courses assume every learner starts with the same knowledge, sustains attention equally, benefits from the same practice and can show understanding through the same test. A capable learner can drop out because the format, pace, feedback or assessment does not fit their current needs, not because they cannot learn the subject.

### 1.3 Social and employment problem

Learners in Bangladesh need practical digital skills that lead to jobs, freelancing, entrepreneurship and further study. Much traditional and online education rewards memorization and content consumption over demonstrable ability. Learners with different attention, communication or processing needs are underserved twice: by rigid formats and by a lack of credible proof of skill.

HyperLearn connects two goals:

1. **Inclusive access:** learning that works regardless of how a learner prefers to engage.
2. **Job-relevant competence:** skills mapped to real labour-market demand and proven through practical tasks, projects and verifiable credentials.

### 1.4 Why AI is appropriate

AI makes personalization practical at scale. It can generate explanations at different levels, create fresh practice within an objective, spot misconceptions, tutor conversationally, turn spoken intent into an editable plan or code, run mock interviews and choose the next activity from many options.

AI is always constrained by human-defined learning objectives, reviewed source material, assessment rules and learner-agency safeguards. HyperLearn never uses AI as a decorative chatbot.

## 2. Vision, goals, non-goals and principles

**Vision:** a learning environment that adapts to the learner without reducing the learner to a label.

### 2.1 Long-term pathways

Every pathway is organized around competencies, prerequisites, practical outcomes and evidence of mastery, and is linked to labour-market demand (FR-15):

- programming and software development;
- data and analytics;
- digital marketing;
- design and creative technology;
- business and entrepreneurship;
- communication and workplace skills;
- financial and digital literacy.

The first version proves the adaptive loop on one narrow, job-relevant pathway. That pathway is a demonstration vehicle; every later pathway reuses the same learner model, content pipeline and assessment engine.

### 2.2 Primary goals

1. Help learners reach practical, in-demand skills through an adaptive experience.
2. Support multiple ways of receiving information and demonstrating understanding (UDL).
3. Detect learning needs from evidence, never from medical labels or stereotypes.
4. Use AI for meaningful tutoring, practice generation, feedback and interview practice.
5. Protect learner thinking and agency when AI is used for coding or other tasks.
6. Make every recommendation understandable, editable and reversible.
7. Measure learning through retention, transfer and performance, not completion.
8. Keep humans (educators, mentors, guardians) in control of high-impact decisions.
9. Produce credible, verifiable proof of skill that employers trust.
10. Run sustainably for individuals and institutions across Bangladesh, including low-bandwidth areas.

### 2.3 Secondary goals

1. Reduce avoidable course abandonment.
2. Help learners understand their own effective study conditions and build self-regulation habits.
3. Provide accessible learning without expensive one-to-one tutoring.
4. Let educators and institutions review and govern AI-generated material.
5. Build a learning community through structured peer learning.

### 2.4 Non-goals

HyperLearn will not:

- diagnose, screen for or claim to treat ADHD, dyslexia or any other condition;
- permanently classify a learner as a "learning type" or market learning styles;
- replace teachers, mentors or professional support;
- make employment, admission or financial decisions from inferred learning behaviour;
- generate a curriculum without human-defined learning objectives;
- optimize engagement at the expense of learning;
- let AI silently complete graded work;
- use webcam emotion recognition or covert biometric tracking;
- launch with every subject at once.

### 2.5 Product principles

| Principle | What it means in practice |
| --- | --- |
| Competence over consumption | Watching or reading proves nothing. Retrieval, application, transfer and delayed evidence decide progress. |
| Adaptation without labelling | "Performs better with worked examples on this concept right now" is allowed. "Is a visual learner" is not. |
| Learner control | Every recommendation can be chosen, overridden, paused or disabled. |
| Accessibility as core | Captions, transcripts, TTS, STT, readable display, keyboard use and focus mode are free and built in. |
| AI as a coach | AI prompts thinking, explains reasoning and gives graduated help. It never rewards passive copying. |
| Humans in the loop | Educators and mentors see, approve and override. AI flags; humans decide on anything high-impact. |
| Evidence before claims | Every adaptation has a reason, a measured outcome and a way to be tested in an experiment. |
| Safe personalization | Collect the minimum, explain its use, get granular consent, audit for bias. |
| Built for the whole country | Bangla-first, mobile-first, works on slow and intermittent connections. |

## 3. Target users and jobs to be done

The first audience is university students and recent graduates in Bangladesh seeking job-ready digital skills; institutions, mentors and employers are the people who make that learning count.

### 3.1 Users and their needs

| User | Who they are | Core needs |
| --- | --- | --- |
| Primary learner | Undergraduate or recent graduate who wants job-relevant digital skills but struggles with fixed-length lessons, inconsistent feedback or lack of structure | Clear path to a goal; realistic time estimates; activities that fit available energy; feedback that says what to do next; proof they can apply the skill |
| Neuroinclusive learner | Benefits from shorter steps, fewer distractions, frequent retrieval, audio, captions, visual structure, speech input or extra practice; may or may not have a diagnosis | Support without stigma; control over accommodations; multiple ways to access and express knowledge; executive-function support |
| Career switcher | Adult with limited time who wants a practical skill efficiently | Diagnostic entry instead of starting from zero; flexible session length; direct link to real tasks; portfolio evidence |
| Rural or low-connectivity learner | Learns mainly on a shared or low-end Android phone, with intermittent data | Bangla interface and audio; offline lessons; low data use; works on small screens |
| Educator or mentor | Teacher, trainer or mentor supporting a diverse cohort | Competency-level visibility; reasons behind recommendations; approve, edit or disable generated content; early, non-stigmatizing alerts |
| Parent or guardian (optional) | Supports a learner under 18, or an adult learner who chooses to share progress | Progress and wellbeing signals the learner has agreed to share; no access to private reflections |
| Institution | University, bootcamp, NGO or workforce programme | Scalable support; cohort outcome reports; privacy and governance controls; localized pathways; evidence of practical skill |
| Employer | Company hiring entry-level digital talent | Verifiable skills and project evidence; skills mapped to roles they hire for |

### 3.2 Jobs to be done

**Learner**

- "When I choose a career goal, show me the path, what employers want, and where I should start."
- "When I do not understand something, explain it another way without making me feel incapable."
- "When I have limited time or energy, give me one useful next step instead of an overwhelming course."
- "When I lose focus, help me get back on track without nagging."
- "When I use AI to code, help me express and test my own understanding."
- "When I finish a lesson, show me whether I actually remember and can apply it."
- "When the platform adapts, tell me why and let me change it."
- "When I apply for jobs, give me proof of skill and interview practice."

**Educator or mentor**

- "When learners struggle, show me the concept, not just the score."
- "When AI generates an activity, give me confidence it matches the objective."
- "When I support a cohort, show me patterns without exposing unnecessary personal information."

**Institution**

- "When we invest in training, show measurable skill development and job outcomes."
- "When learners use different accommodations, help us evaluate inclusion without profiling them."

**Employer**

- "When I review a candidate, let me verify what they can do, not just what course they took."

## 4. Product experience

A learner starts from a career outcome, not a course catalogue, and every session ends with a recommended next step and the reason for it.

### 4.1 End-to-end journey

1. **Goal selection.** The learner picks an outcome ("build simple automation tools", "get an entry-level data analyst job"). The platform shows the competency path, the milestones and how in-demand each skill currently is (FR-15).
2. **Support preferences.** The learner sets language (Bangla or English), available time, session intensity, captions, read-aloud, speech input, reduced visual density, keyboard-first use, break frequency, and whether they want more examples or more independent practice. These are preferences, never evidence of a disability.
3. **Baseline diagnostic.** A short, low-stakes, adaptive check of prerequisite knowledge, confidence, ability to apply a concept and common misconceptions. It never claims to measure intelligence.
4. **Learning sessions.** Structured focus blocks (4.2) with explanations, practice and retrieval.
5. **Spaced review.** Short retrieval sessions scheduled just before the learner is likely to forget.
6. **Projects and peer work.** Practical tasks, peer code review and study-group sessions.
7. **Proof of skill.** A capstone project, a verifiable credential and AI mock-interview practice.

### 4.2 Session structure: focus blocks

Each session is built from focus blocks. The default block length is set from the learner's preference and then tuned by evidence of attention drop-off; the learner can always change it.

A block may contain, in a varied amount and order:

1. a clear objective and a time estimate;
2. a short retrieval warm-up on earlier material;
3. an explanation in the representation that has worked best for this learner on this kind of concept;
4. guided practice with worked examples;
5. independent practice;
6. an explanation of reasoning, typed or spoken;
7. a low-stakes check with a confidence rating;
8. a short reflection prompt;
9. a break prompt and the next recommended action.

### 4.3 Learning modes

The platform may recommend a mode; the learner chooses.

| Mode | Purpose |
| --- | --- |
| Focus | One task at a time, minimal interface, no side panels or notifications |
| Deep | Longer explanations and connected examples for extended study |
| Listen | Audio-first learning with a synchronized transcript |
| Build | Practical coding or project work with tests and feedback |
| Review | Retrieval, spaced practice and misconception repair |
| Interview | Mock technical and behavioural interviews with feedback |

### 4.4 Progress experience

Progress shows:

- competencies attempted, demonstrated and verified (three distinct states);
- confidence versus actual performance;
- concepts due for review;
- projects and credentials earned;
- weekly goals and whether they were met;
- the next recommended action and why it was chosen.

Streaks, points and time spent are never the primary progress signal. Missed days do not trigger punishing messages.

## 5. Core functional requirements (FR-1 to FR-14)

These fourteen requirements carry over from v1.0, tightened and given acceptance criteria so each can be tested. Priority: **P0** = competition MVP, **P1** = pilot, **P2** = scale.

### FR-1: Goal and pathway selection (P0)

- Show the goal, milestones, expected outcomes and estimated time.
- Show prerequisite relationships in plain language.
- Allow the goal to be changed at any time without losing earned evidence.
- Never require a medical or disability label.

**Acceptance:** a new learner reaches a personalized competency path in under 3 minutes; 90% of test users can explain their path back in one sentence.

### FR-2: Learner-controlled support preferences (P0)

- Preferences are available inside and outside lessons and apply without restarting.
- The system stores preferences separately from inferred evidence and never treats one as the other.
- All accessibility support is free.

**Acceptance:** every preference can be changed from inside a lesson in two taps or fewer, and the change applies to the current screen.

### FR-3: Evidence-based learning profile (P0)

The profile may hold concept mastery estimates, delayed retention, accuracy, confidence, hint use, retries and revisions, performance by representation, session pacing and learner-selected preferences.

- Mastery is estimated per competency using knowledge tracing (Bayesian Knowledge Tracing at launch; deep models once data supports them).
- Item difficulty is calibrated with Item Response Theory.
- Estimates decay without evidence, so the profile is always current, never a permanent verdict.

**Acceptance:** the profile is never presented as a diagnosis or learner type; the learner can view every field that affects recommendations.

### FR-4: Adaptive content selection (P0)

The next activity is chosen from the current objective, prerequisite readiness, mastery evidence, observed misconceptions, retention needs, goal, available time, preferences and overload risk.

**Acceptance:** every recommendation has a plain-language reason the learner can open; an override is always one tap away.

### FR-5: Multiple representations (P0)

Each objective is available, where appropriate, as concise text, detailed text, visual explanation, worked example, audio, video, interactive demonstration and practical task.

**Acceptance:** each MVP objective has at least three representations; no representation is labelled as "best for" a type of learner.

### FR-6: AI tutor (P0)

The tutor explains at different levels, asks guiding questions, gives graduated hints (section 8.2), names likely misconceptions, summarizes the learner's reasoning, creates a new example within the same objective, recommends review and states its uncertainty.

**Acceptance:** the tutor never completes a graded task and never suggests a medical condition, verified across a red-team test set of at least 200 prompts.

### FR-7: Smart assessment (P0)

Assessment evidence includes accuracy, confidence, hint dependence, reasoning, revisions, transfer to a new context, delayed recall and practical task performance. Assessment length adapts to evidence while the objective stays the same.

**Acceptance:** each competency has at least one transfer item and one delayed check before it can be marked as verified.

### FR-8: Controlled content generation (P0)

Generated content must be grounded in approved objectives, prerequisite relationships, reviewed source material, item templates, difficulty and misconception tags, answer keys or rubrics, and validation rules. Content that is ambiguous, uncertain, structurally invalid or off-objective is held for review (section 8.6).

**Acceptance:** 100% of generated items pass schema validation before reaching a learner; generated coding items run against their own tests.

### FR-9: Speech-to-text and text-to-speech (P0)

Supports spoken questions and reflections, editable transcripts, read-aloud lessons, adjustable rate, synchronized transcript, replay and pause, and code-aware reading. Speech is always an extra mode, never the only one.

**Acceptance:** Bangla and English both supported; the learner can correct any transcript before it is used.

### FR-10: Speech-to-code and AI-supported coding (P0)

The learner describes a solution in words or speech. The flow then:

1. shows the interpreted requirement;
2. shows a proposed plan or pseudocode;
3. generates editable code that implements only what the learner described, including its flaws;
4. shows tests and expected behaviour;
5. asks the learner to confirm;
6. allows edits and a spoken or typed explanation;
7. records AI assistance separately from independent evidence.

After submission, an **oral explanation check** asks the learner to explain key lines of their solution.

**Acceptance:** generated code alone never marks a competency as demonstrated; the AI does not fix a logic error the learner did not describe.

### FR-11: Spaced review (P1)

Reviews are scheduled with a memory model (FSRS or similar) from retention, confidence and past performance. Learners see why a review is due and can defer it.

**Acceptance:** review items include interleaved problem types, not only repeats of the same question.

### FR-12: Explainability and override (P0)

Every major adaptation shows the reason, the evidence used, the expected benefit and an override.

> Example: "You solved the last two coding tasks correctly but needed several hints. We recommend one independent practice task before moving ahead."

**Acceptance:** override and acceptance rates are logged per adaptation type and reviewed in experiments (FR-20).

### FR-13: Learner data controls (P1)

Learners can view their profile, edit preferences, disable personalization, export or delete their data, consent separately to voice processing, and see how data affects recommendations.

**Acceptance:** export and deletion are self-service and complete within 30 days.

### FR-14: Educator governance (P1)

Authorized educators can review generated activities, edit or disable content, view competency progress, give feedback, configure pathway objectives and see alerts without unnecessary sensitive data. Detailed in FR-19.

**Acceptance:** an educator can disable a generated item for a whole cohort in one action.

## 6. New capabilities: career relevance and human support (FR-15 to FR-19)

These five requirements turn "job-relevant" from a claim into data, give learners proof employers trust, and keep humans in control.

### FR-15: Live job-market skills map (P1; static version P0)

HyperLearn links every competency to recognized occupational frameworks and to current job-posting demand, so the curriculum moves when the market does.

**Requirements**

- **Framework alignment.** Each competency maps to the [Bangladesh National Qualifications Framework (BNQF)](https://www.ilo.org/meetings-and-events/bangladesh-national-qualifications-framework-bnqf-approved-%E2%80%93-milestone) level and, where they exist, NSDA occupational and competency standards. International mappings to [ESCO](https://esco.ec.europa.eu/) and [O\*NET](https://www.onetcenter.org/) support freelancers and remote work.
- **Demand signals.** A pipeline ingests job postings from licensed or partner sources (Bangladeshi job boards, freelancing marketplaces, employer partners), extracts required skills with an LLM, normalizes them to the skills map and counts demand by role, region and month.
- **Curriculum response.** When a skill's demand rises or falls past a set threshold, the system proposes adding, reordering or retiring competencies. A human curriculum owner approves every change.
- **Learner view.** On goal selection and on each competency, learners see a plain demand indicator (for example, "requested in N% of junior data-analyst postings this quarter") and the roles a skill leads to.
- **Data ethics.** Only sources whose terms allow this use; no scraping against a site's terms; no personal data from postings.

**Acceptance:** the MVP pathway shows a framework mapping for 100% of competencies and a demand figure from a dated dataset; the pilot refreshes demand at least monthly.

### FR-16: Portfolio and verifiable credentials (P1)

Learners prove skill through real work, recorded in a portfolio and backed by credentials that anyone can verify.

**Requirements**

- **Projects.** Each pathway ends in a capstone built on a realistic brief, ideally co-designed with an employer partner. Projects carry their rubric, test results, peer reviews, mentor feedback and an authorship record (FR-10).
- **Portfolio page.** A public or private page the learner controls, listing projects, demonstrated competencies and evidence. The learner chooses what is shown.
- **Credentials.** Competency and pathway credentials are issued as [Open Badges 3.0](https://www.imsglobal.org/spec/ob/v3p0/), which follow the W3C Verifiable Credentials model, so employers can verify them without contacting HyperLearn. Each badge links to its criteria and the evidence behind it.
- **Integrity.** A credential requires independent evidence: a transfer task, a delayed check and the oral explanation check. AI-assisted work is labelled as such.

**Acceptance:** an employer can verify a badge's issuer, date, criteria and evidence link in under one minute.

### FR-17: AI mock interviews (P1)

Learners rehearse technical and behavioural interviews with an AI interviewer and get specific, actionable feedback.

**Requirements**

- **Technical interviews.** Questions are drawn from the learner's verified competencies and target role; they include live problem solving where the learner talks through their approach.
- **Behavioural interviews.** Structured questions (for example, STAR-format) about teamwork, problem solving and learning from mistakes.
- **Delivery.** Voice or text, in Bangla or English, with adjustable pace and the option to pause, think or re-answer. No timer unless the learner turns one on.
- **Feedback.** Rubric-based feedback on content, structure and clarity, with one or two concrete improvements per answer. Never feedback on accent, appearance or voice qualities.
- **Practice plan.** Weak areas found in interviews feed back into the learning loop as review items.

**Acceptance:** feedback cites the learner's own answer for every point it makes; mock-interview results are never shared without explicit consent.

### FR-18: Self-regulation and executive-function support (P0 core; P1 full)

Starting, planning and staying on task are often harder than the content itself, especially for learners with ADHD-like attention patterns. HyperLearn scaffolds these skills and gradually hands them back to the learner.

**Requirements**

- **Goal setting.** Weekly goals in concrete terms ("two focus blocks on loops, one review"), with an implementation plan: when, where and for how long.
- **Visible progress.** A simple progress view per goal and competency; small wins are shown immediately.
- **Focus blocks.** Pomodoro-style blocks with a learner-set length (default 15 to 25 minutes), a visible timer that can be hidden, and short breaks.
- **Gentle nudges.** When signs of drift appear (long idle time, rapid skipping, repeated rewinds), the platform offers a choice: take a break, switch to a shorter task, or switch format. It never scolds and never sends more than the learner allows.
- **Task breakdown.** Large tasks are split into small, ordered steps with a clear first action.
- **Reflection prompts.** Short prompts at the end of a block ("What was hardest? What will you try next time?") and confidence ratings to build calibration.
- **Fading support.** As the learner shows consistent self-regulation, scaffolds are reduced, with the learner's agreement.

**Acceptance:** nudge frequency is capped and learner-configurable; nudges can be turned off entirely; nudge acceptance and session-completion rates are tracked in experiments.

### FR-19: Human-in-the-loop dashboard (P1)

Teachers, mentors and (optionally) guardians see what they need to help, and AI flags issues instead of acting on them alone.

**Requirements**

- **Cohort view.** Competency heatmap across learners, common misconceptions, items with unusual error rates, and review backlog.
- **Individual view.** Mastery by competency, recent activity, adaptations made and why, and learner-written notes the learner chose to share.
- **Alerts.** Raised for persistent difficulty on a competency, sudden disengagement (for example, no activity for a set number of days after a regular pattern), repeated low confidence, or a tutor conversation flagged for safety. Each alert states the evidence and suggests a human action.
- **Human actions.** Message the learner, assign a task, adjust pathway pace, approve or override an adaptation, review or disable generated content.
- **Guardian view.** Only what the learner has agreed to share (adults) or what policy allows for minors; never private reflections or tutor conversations.
- **Wording.** Alerts describe learning evidence, never conditions: "has not completed a review in 9 days after a 3-week streak", not "may have ADHD".

**Acceptance:** every alert can be traced to the events that triggered it; mentors can mark alerts as helpful or not, and that feedback tunes alert thresholds.

## 7. New capabilities: evidence, reach and community (FR-20 to FR-23)

These four requirements prove the platform works, make it usable across Bangladesh at an affordable cost, and add the social side of learning.

### FR-20: Built-in experimentation engine (P1; design P0)

HyperLearn tests its own teaching strategies and keeps only what improves learning.

**Requirements**

- **Randomized experiments.** Learners (or cohorts) are randomly assigned to teaching-strategy variants: for example, worked examples first versus problem first, 15-minute versus 25-minute blocks, or hint ladder A versus B.
- **Learning outcomes, not engagement.** The primary outcome of every experiment is a learning measure: pre/post gain, delayed retention (7 and 30 days), transfer-task performance or project quality. Engagement is a secondary or guardrail metric only.
- **Pre-registration.** Each experiment records its hypothesis, primary metric, minimum sample size and stopping rule before it starts.
- **Guardrails.** Experiments stop automatically if a variant harms completion, accessibility or learner wellbeing signals. No experiment may remove an accessibility feature or withhold support a learner has asked for.
- **Ethics.** Learners consent to research use separately (section 11); experiments only compare reasonable, evidence-informed variants.
- **Learning from results.** Winning variants become defaults or adaptation rules; results are published internally in a strategy register.

**Acceptance:** every adaptation rule in production can be traced to an experiment result or a cited study; the pilot reports at least one completed experiment with effect size and confidence interval.

### FR-21: Nationwide access: language, mobile and offline (P0 core; P1 offline)

HyperLearn must work for a learner in a rural district on a low-end phone, not only in a Dhaka university lab.

**Requirements**

- **Language.** Full Bangla and English interface; Bangla and English TTS and STT, including mixed Bangla-English speech and English programming terms. Speech providers are chosen by benchmark on real learner audio (section 12).
- **Mobile-first.** Designed for small Android screens first, then scaled up. Installable as a Progressive Web App.
- **Low bandwidth.** Text-first lessons with optional media; adaptive video quality; audio-only mode; compressed assets. Target: a core lesson under 1 MB without video.
- **Offline mode.** Downloaded lessons, practice sets and review queues work offline. Answers sync when connectivity returns, with conflict handling. The tutor and speech features show a clear "needs connection" state.
- **Connectivity-aware learner model.** Gaps caused by connection loss or interruption are not read as disengagement or difficulty.

**Acceptance:** the core learning loop runs on a 2 GB RAM Android phone on a throttled 3G profile; a downloaded lesson and its review set complete fully offline.

### FR-22: Cost-aware generation and caching (P0)

Fresh content must not mean unaffordable inference costs. HyperLearn generates once, validates once and reuses where it can.

**Requirements**

- **Item bank that grows.** Every generated item that passes validation is stored with its objective, difficulty and misconception tags and can be served again to other learners. "Not pre-built" means generated on demand and checked, not regenerated every time.
- **Tiered models.** Small, cheap models handle classification, tagging and simple feedback; larger models handle tutoring and complex generation.
- **Caching.** Cache explanations, TTS audio and common tutor answers per objective and language.
- **Budgets.** Per-learner and per-cohort monthly AI budgets with graceful degradation (for example, served from the item bank instead of fresh generation).
- **Monitoring.** Cost per active learner and per verified competency tracked weekly.

**Acceptance:** cost per active learner per month is reported in the pilot and stays within the target set in the business model (section 15).

### FR-23: Peer learning (P1)

Explaining to others and reviewing others' work are among the most effective ways to learn. HyperLearn structures them so they are safe and useful.

**Requirements**

- **Study groups.** Small groups (3 to 6) matched by goal, pace and language, with optional scheduled sessions and shared goals.
- **Peer code review.** Learners review each other's submissions with a rubric and guided prompts; reviewers earn evidence for their own competency in reading and explaining code.
- **Teach-back.** Learners record a short explanation of a concept for peers; the AI checks it for accuracy before it is shared.
- **Q&A board.** Questions per competency; AI suggests an answer only after a peer has had a chance to answer, and marks it as AI-generated.
- **Safety.** Moderation, reporting and blocking; no private messaging with minors; learners choose how much of their identity to show.

**Acceptance:** peer reviews use the competency rubric; review quality is rated by the recipient and a sample is checked by mentors.

## 8. AI behaviour requirements

The AI coaches, generates and flags; it never decides alone on anything high-impact and never does the learner's thinking for them.

### 8.1 Grounding

Tutor answers and generated content are grounded in the current learning objective, reviewed source material (retrieved from a vetted library), the learner's own attempt and the assessment rubric. Answers cite the source passage when they state a fact.

### 8.2 Help ladder

The tutor escalates help one step at a time and records which step the learner needed:

1. ask what the learner thinks;
2. give a directional prompt;
3. name the relevant concept;
4. give a partial hint;
5. show a worked example of a similar (not identical) problem;
6. give a full explanation, only on practice items and only after the steps above.

### 8.3 Authorship labels

Every piece of work carries one of five labels, shown to the learner and to reviewers: learner-authored, AI suggestion, AI-generated, learner-edited AI output, independently verified.

### 8.4 Uncertainty

When the AI is unsure, it says so, shows its source or asks a clarifying question. It never invents a confident answer.

### 8.5 Safety boundaries

The AI must not:

- diagnose or screen for medical, psychological or learning conditions;
- make high-stakes judgments about ability, employability or admission;
- expose any learner's data to another learner;
- help with academic dishonesty on graded work;
- run code outside the sandbox (section 12);
- use inferred learning patterns for advertising;
- comment on a learner's accent, appearance or personal characteristics.

If a learner expresses distress, the tutor responds supportively, offers human help through their mentor or institution, and shares appropriate support resources.

### 8.6 Generation and validation pipeline

Every generated item passes through the same pipeline before a learner sees it:

1. **Specify.** Objective, difficulty target, misconception tag, representation and language.
2. **Generate.** LLM produces the item against a strict template.
3. **Validate structure.** Schema check; answer key or rubric present; coding items run against their tests in the sandbox.
4. **Validate content.** A second model checks factual accuracy against the source library, alignment to the objective and clarity.
5. **Check bias and language.** Screen for stereotypes, culturally inappropriate examples and unclear Bangla or English.
6. **Route.** Pass: serve and add to the item bank. Uncertain: hold for educator review. Fail: discard and log the reason.
7. **Calibrate.** Once learners answer it, IRT updates the item's difficulty; items that behave badly (for example, high performers getting them wrong) are retired automatically.

Targets: grounding rate of at least 95% on audited tutor answers; incorrect-content rate under 1% of served items, measured by weekly sampled review.

## 9. Learning science foundation

Every adaptive feature in HyperLearn rests on a well-replicated finding from learning science. The research supports the design principle; HyperLearn's own experiments (FR-20) must still show that its implementation works.

### 9.1 Feature-to-evidence map

| HyperLearn feature | Principle | Key evidence (section 18) |
| --- | --- | --- |
| Retrieval warm-ups, low-stakes checks | Retrieval practice strengthens long-term memory more than re-reading | Roediger & Karpicke 2006; Karpicke & Roediger 2008; Dunlosky et al. 2013 |
| Spaced review (FR-11) | Distributed practice beats massed practice | Cepeda et al. 2006; Dunlosky et al. 2013 |
| Interleaved review items | Mixing problem types improves discrimination and transfer | Rohrer & Taylor 2007 |
| Worked examples, progressive complexity | Reducing extraneous cognitive load helps novices | Sweller 1988 |
| Short segments, focus blocks | Shorter, segmented media sustain engagement and reduce load | Guo et al. 2014; Mayer's segmenting principle |
| Mastery-based progression, knowledge tracing | Mastery learning and tutoring produce large gains | Bloom 1984; Corbett & Anderson 1994; Piech et al. 2015 |
| AI tutor with help ladder | Step-level tutoring approaches human tutoring effectiveness | VanLehn 2011; Kulik & Fletcher 2016 |
| Formative feedback on every attempt | Specific, task-focused feedback improves learning | Black & Wiliam 1998; Hattie & Timperley 2007 |
| Speech-to-code that builds flawed instructions as given | Productive failure before instruction aids deeper understanding | Kapur 2008 |
| Explain-your-reasoning prompts, oral check | Self-explanation improves understanding | Chi et al. 1994 |
| Confidence ratings and reflection | Metacognitive calibration supports self-regulated learning | Zimmerman 2002 |
| Weekly goals with when/where plans | Implementation intentions improve follow-through | Gollwitzer 1999 |
| Teach-back and peer review (FR-23) | Learning by teaching and peer assessment benefit the explainer | Fiorella & Mayer 2013; Topping 1998 |
| Multiple representations, learner choice | Universal Design for Learning | CAST UDL Guidelines 3.0 |

### 9.2 What HyperLearn deliberately does not claim

- **No learning styles.** Matching instruction to a learner's preferred style does not improve learning (Pashler et al. 2008). HyperLearn offers format choice for access and motivation, and adapts format only when a learner's own evidence shows a difference on a given kind of content.
- **No diagnosis.** Behavioural signals are evidence about learning, not about medical conditions.
- **No emotion recognition.** Inferring emotion from faces is scientifically contested and invasive, so HyperLearn uses only learning-behaviour signals.
- **No "brain training" or neuro-claims.** HyperLearn makes no claims about changing attention or cognitive capacity.
- **No unproven effect sizes.** Published effect sizes describe research conditions; HyperLearn reports only effects it has measured itself.

## 10. Accessibility and inclusion

HyperLearn is designed to Universal Design for Learning (UDL) Guidelines 3.0 and must conform to WCAG 2.2 Level AA. Accessibility is part of the core product and is free for every learner.

### 10.1 UDL 3.0 mapping

UDL asks for multiple means of engagement (the why of learning), representation (the what) and action and expression (the how). [CAST UDL Guidelines 3.0](https://udlguidelines.cast.org/)

| UDL principle | HyperLearn implementation |
| --- | --- |
| Engagement | Career-goal framing and demand data (FR-15); learner choice of mode and pace; adjustable challenge; focus blocks, goals and reflection (FR-18); peer study groups (FR-23); non-punitive progress |
| Representation | Text at two depths, visuals, worked examples, audio with synced transcript, video with captions, interactive demos (FR-5); Bangla and English; glossary and vocabulary support |
| Action and expression | Answer by typing, speaking, selecting, coding or building; speech-to-code (FR-10); oral explanations; projects; graduated scaffolds that fade (FR-18) |

### 10.2 WCAG 2.2 AA requirements

All standard AA criteria apply. These matter most for HyperLearn's learners:

- **Keyboard and focus.** Full keyboard operation; visible focus; focused items never hidden by sticky headers or panels (WCAG 2.2 "Focus Not Obscured").
- **Targets and gestures.** Touch targets at least 24 by 24 CSS pixels; no action that requires dragging without a single-tap alternative.
- **Screen readers.** Semantic structure, labelled controls, accessible code editor and charts with text alternatives.
- **Contrast and text.** At least 4.5:1 text contrast; text resizable to 200% without loss; adjustable line spacing; optional dyslexia-friendly font as a preference (offered for comfort, with no claim of effect).
- **Media.** Captions and transcripts for all video and audio; playback speed from 0.5x to 2x; audio descriptions where visuals carry meaning.
- **Motion and distraction.** Reduced-motion option that respects the device setting; no autoplay; Focus mode removes side panels and notifications.
- **Time.** No time limits unless essential; any timer can be extended or turned off.
- **Errors and help.** Clear error messages with suggested fixes; consistent location for help; no need to re-enter information already given.
- **Authentication.** Sign-in without memory or transcription puzzles (supports password managers, passkeys or one-time links).

### 10.3 Inclusive language

The platform speaks about the task, never the person. "You may benefit from a shorter step" is allowed; "You have a poor attention span" is not. All system copy, alerts and AI feedback are reviewed against a written language guide in both Bangla and English.

### 10.4 Testing with real users

Accessibility is verified with automated checks on every release, manual screen-reader and keyboard audits each phase, and usability sessions with learners who use assistive technology or describe attention, reading or processing differences.

## 11. Ethics, data, privacy and trust

HyperLearn treats learning data as the learner's own, collects only what learning needs, and explains every use. It is designed to comply with Bangladesh's [Personal Data Protection Ordinance 2025](https://digitalpolicyalert.org/event/38600-president-implemented-personal-data-protection-ordinance-2025-ordinance-no-61-of-2025) (Ordinance No. 61 of 2025, issued 6 November 2025), which treats [individuals as the owners of their personal data](https://www.tbsnews.net/node/1281356). Legal review of the ordinance and its 2026 amendment is required before launch.

### 11.1 No diagnosis, no labels

- The platform never diagnoses, screens for or names a condition, in the interface, in reports, or in AI output.
- Learners may optionally share a diagnosis or support need to unlock nothing extra: every accommodation is available to everyone. Any self-disclosure is stored as sensitive data and never shared without explicit consent.
- Inferred patterns are described as recent learning evidence and expire over time.

### 11.2 Data minimization

| Data | Collected | Purpose | Retention |
| --- | --- | --- | --- |
| Account and preferences | Yes | Personalization, accessibility | Life of account |
| Learning events (answers, hints, timing) | Yes | Learner model, feedback, experiments | Life of account; pseudonymized for research |
| Raw voice audio | Only during processing | Transcription | Deleted after transcription unless the learner chooses to keep it |
| Transcripts | Yes, editable | Tutor, reflection, oral checks | Life of account |
| Webcam, face or emotion data | No | Not used | Not applicable |
| Location | Region only, optional | Demand data, language defaults | Life of account |
| Self-disclosed support needs | Optional | None required; learner's own record | Deletable at any time |

### 11.3 Consent

Consent is separate and revocable for: voice processing; personalization; research and experiments; sharing progress with an educator, institution or guardian; and a public portfolio. Declining any one does not block access to core learning.

### 11.4 Minors

Learners under 18 need guardian consent where required by law; peer features are restricted (no private messaging); and guardian views follow the limits in FR-19.

### 11.5 Transparency and explainability

The learner can always see what the system observed, what it recommended, why, and what they can change (FR-12). A plain-language "How HyperLearn uses your data" page is available in Bangla and English.

### 11.6 Fairness and bias audits

- Generated content and assessments are screened for bias at generation (section 8.6) and audited quarterly by humans.
- Item performance is compared across groups (language, region, device, accommodation use) to find items that are unfair for reasons unrelated to the skill (differential item functioning).
- Speech recognition accuracy is measured separately for regional accents and dialects; underperforming groups are not penalized in oral checks.
- Inclusion metrics are used to fix the product, never to rank or label learners.

### 11.7 Security

Encryption in transit and at rest; role-based access; audit logs for staff and educator access to learner data; isolated sandbox for code execution; regular dependency and penetration testing.

### 11.8 Human oversight

Learners and educators can report harmful, wrong or confusing AI behaviour from any screen. Reports reach a human reviewer, and confirmed issues update prompts, filters or content.

## 12. Non-functional requirements and technical architecture

HyperLearn runs as a Next.js progressive web app on top of a single modular Python (FastAPI) backend and PostgreSQL, chosen because the learner-model science (knowledge tracing, IRT, spaced repetition) lives in Python.

### 12.1 Non-functional requirements

| Area | Requirement |
| --- | --- |
| Performance | Page interactive in under 3 s on a mid-range Android over 3G; tutor starts streaming within 2 s; next-activity decision under 300 ms |
| Speech | Live transcription appears while speaking; TTS starts within 1 s from cache |
| Availability | 99.5% monthly uptime for core learning; offline mode covers outages for downloaded content |
| Scalability | Support 10,000 concurrent learners in pilot scale-up without redesign |
| Data footprint | Core lesson under 1 MB without video; audio-only mode for low data |
| Security | Encryption in transit and at rest; role-based access; audit logs; sandboxed code |
| Privacy | PDPO 2025 aligned; data export and deletion self-service (FR-13) |
| Accessibility | WCAG 2.2 AA (section 10) |
| Observability | Every AI call traced with prompt version, sources, cost and latency |
| Cost | AI cost per active learner tracked weekly against budget (FR-22) |

### 12.2 Architecture

&#91;embedded content: HyperLearn technical architecture · client, 6 backend modules, 6 services\]

The frontend only talks to the FastAPI backend; the backend is the single place that enforces grounding, authorship labels, consent and budgets before any AI or data service is called.

### 12.3 Technology choices

| Layer | Choice | Why |
| --- | --- | --- |
| Frontend | Next.js, TypeScript, Tailwind, shadcn/ui (Radix), TanStack Query, Monaco Editor | Accessible components out of the box; installable PWA; VS Code-grade code editor |
| Backend | Python FastAPI, Pydantic, one deployable split into modules | Learning-science libraries (BKT, IRT, FSRS, PyTorch) are Python-first; Pydantic enforces generated-content schemas |
| Background jobs | ARQ or Celery with Redis | Content generation, validation, IRT recalibration, job-posting ingestion |
| Database | PostgreSQL with pgvector; append-only learning-events table in an xAPI-style format | One store for relational data, the skills graph (recursive queries) and retrieval embeddings |
| API | REST with an OpenAPI spec and a generated TypeScript client; SSE for tutor streaming; WebSocket for live speech | Typed end to end; simpler caching and rate limits than GraphQL |
| AI | Provider-neutral LLM routing layer; tiered models | Swap models for cost or quality without code changes |
| Speech | Provider-neutral interface; vendor chosen by benchmark on 50 to 100 real learner clips, including mixed Bangla-English and code terms | Bangla accuracy varies widely by vendor and dialect |
| Code execution | Isolated sandbox (self-hosted Judge0 or gVisor/Firecracker containers) | Learner code never runs on application servers |
| Credentials | Open Badges 3.0 issuer service | Employer-verifiable without contacting HyperLearn |
| Analytics and experiments | PostHog (feature flags, experiments); Langfuse (LLM tracing); Sentry (errors) | Hypothesis testing and AI quality metrics |
| Hosting | Vercel (frontend); Railway, Render or Fly.io (API and workers); Supabase or Neon (Postgres) | Low ops burden for a small team; migrate to a regional cloud as scale and data-residency needs grow |

## 13. Evaluation plan, success metrics and hypotheses

HyperLearn's north-star metric is **verified competency gain per learner-hour, including delayed retention**; every other metric either explains it or guards against harm.

### 13.1 Evaluation plan

1. **Competition pilot (before final round).** 20 to 30 learners on the MVP pathway. Pre-test, two weeks of use, post-test and a 7-day delayed test. Report learning gain, completion, override rates and qualitative feedback. Small sample: reported as early evidence, not proof.
2. **Controlled pilot (Phase 2).** 150 to 300 learners at partner institutions, randomized to adaptive versus fixed-sequence versions of the same content. Primary outcome: delayed post-test score (30 days). Secondary: transfer-task and project scores. Pre-registered analysis.
3. **Continuous experiments (Phase 3 onward).** Strategy-level A/B tests through FR-20.

### 13.2 Success metrics

| Category | Metrics |
| --- | --- |
| Learner outcomes | Pre/post gain; delayed recall at 7 and 30 days; transfer-task performance; project rubric scores; confidence calibration; reduction in hint dependence over time |
| Career outcomes | Credentials earned; portfolio views by employers; mock-interview improvement; learner-reported interviews, jobs or freelance contracts at 3 and 6 months |
| Experience | First-session completion; return for spaced review; abandonment; adaptation acceptance and override rate; nudge acceptance; accessibility feature usefulness; tutor helpfulness; transcript correction rate |
| Self-regulation | Weekly goals set and met; focus blocks completed; learner-reported ease of starting a session |
| Quality | Generated-content validation pass rate; tutor grounding rate (target 95%+); incorrect content rate (target under 1%); coding tasks with passing tests; educator review time; alert usefulness rating |
| Inclusion | Completion and gain compared across support modes, languages, regions and devices; STT accuracy by dialect. Used to fix the product, never to rank learners |
| Business | Cost per active learner; AI cost per verified competency; free-to-paid conversion; institutional pilot conversion; willingness to pay; share of revenue funding subsidized seats |

### 13.3 Product hypotheses

| # | Hypothesis | Test |
| --- | --- | --- |
| H1 Adaptation | Evidence-driven adaptation produces better delayed retention and task completion than a fixed sequence | Controlled pilot: adaptive vs fixed |
| H2 Inclusion | Stigma-free choice of accessible representations increases session completion and review return | Compare completion with and without learner-selected supports; interviews |
| H3 Agency | AI coding that requires a learner-authored plan, confirmation and explanation builds more independent skill than unrestricted code generation | A/B: guided speech-to-code vs open AI assistant, measured on an unassisted transfer task |
| H4 Sustainability | A growing validated item bank keeps practice varied at lower marginal cost without quality loss | Track cost per learner and item quality as the bank grows |
| H5 Self-regulation | Focus blocks, goals and gentle nudges increase weekly study consistency for learners who report difficulty starting or staying on task | A/B on nudge and focus-block features; consistency and gain |
| H6 Career relevance | Demand-mapped pathways and verifiable portfolios improve employer trust and learner job outcomes | Employer review study; 6-month outcome survey |

Each hypothesis is judged by observed learning or career outcomes, never by feature usage alone.

## 14. Roadmap and competition MVP scope

The competition build proves one thing well: the adaptive loop visibly changes a learner's next step, for a reason the learner can see, on one job-relevant pathway.

### 14.1 Phased roadmap

&#91;embedded content: HyperLearn roadmap · 5 phases, 4 evidence gates (not to scale)\]

Phases move forward only when the gate below them is met with evidence; dates are set after Phase 0 interviews.

### 14.2 Competition MVP: in and out

| In the MVP | Deferred |
| --- | --- |
| One pathway, 5 to 8 competencies, mapped to BNQF and ESCO (static demand snapshot) | Live job-posting pipeline |
| Goal selection, preferences, baseline diagnostic | Full institution admin |
| Learner model (BKT) and explained next-step recommendations with override | Deep knowledge tracing |
| Three representations per objective; Focus, Build and Review modes | Interview and Deep modes |
| AI tutor with help ladder, grounded in a small reviewed source library | Educator content marketplace |
| Generation and validation pipeline with item bank | Bias audit tooling at scale |
| Speech-to-code flow with sandbox, authorship labels and oral check | Offline sync |
| Bangla and English TTS and STT (one benchmarked provider) | Additional local languages |
| Focus blocks, weekly goal, reflection prompt | Study groups and peer review |
| Simple mentor view of one cohort with one alert type | Guardian view |
| Pilot results from 20 to 30 learners | Randomized controlled pilot |

### 14.3 Demo script (5 minutes)

1. A learner picks "junior automation developer" and sees the competency path with framework mapping and demand.
2. The diagnostic places them; they switch on read-aloud and Focus mode.
3. They struggle with loops. The platform shortens the block, switches to a worked example and shows why.
4. In Build mode they describe a solution by voice in Bangla-English. The AI builds exactly what they said, including a bug; the tests fail; the learner fixes their own description.
5. The oral check confirms understanding; the progress view moves the competency to "demonstrated" with AI assistance labelled.
6. The mentor view shows the cohort heatmap and an evidence-based alert.
7. Close on pilot data: pre/post and 7-day delayed results.

## 15. Business model and sustainability

HyperLearn combines a free learner tier with paid institutional and employer revenue, so that accessibility and core learning stay free while AI-heavy features are funded by organizations that benefit from them.

### 15.1 Revenue streams

| Stream | Who pays | What they get |
| --- | --- | --- |
| Free learner tier | Nobody | Core pathway content, adaptive loop, all accessibility features, limited daily tutor and speech use |
| Learner premium | Individual learners | Higher tutor and speech limits, mock interviews, extra pathways, priority mentor review |
| Institutional licence | Universities, bootcamps, training providers | Per-seat licence, cohort dashboards, governance tools, custom pathways, outcome reports |
| Workforce and development programmes | NGOs, donors, government skills programmes | Funded cohorts for underserved learners, with impact reporting against SDG 4.4 and 4.5 |
| Employer partnerships | Hiring companies | Co-designed capstone briefs, access to opted-in verified portfolios, branded challenges |

Prices are set after Phase 0 willingness-to-pay interviews; the PRD fixes the structure, not the numbers.

### 15.2 Unit economics levers

- **AI cost per learner** is held down by the validated item bank, caching, tiered models and per-learner budgets (FR-22).
- **Content cost** falls as pathways reuse the same competency templates, generation pipeline and assessment engine.
- **Acquisition cost** is lowered by selling to institutions that bring whole cohorts.

### 15.3 Social commitment

A fixed share of institutional and employer revenue funds subsidized seats for learners who cannot pay. Accessibility features are never behind a paywall.

## 16. Risks, mitigations and open questions

The biggest risks are wrong AI content, misread behavioural signals and runaway costs; each has a built-in control.

### 16.1 Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| AI generates inaccurate or weak material | Grounded generation, two-stage validation, IRT calibration, educator review queue (section 8.6) |
| Behavioural data misread as a label or condition | No-diagnosis rule; evidence-only language; signals expire; connectivity-aware model (FR-21) |
| Speech recognition fails on accents, code terms or noise | Vendor benchmark on real audio; editable transcripts; typing always available; oral checks tolerant of transcription error |
| Personalization adds complexity instead of reducing it | Simple defaults; one recommendation at a time; usability tests each phase |
| AI assistance weakens independent reasoning | Speech-to-code builds only what is described; authorship labels; unassisted transfer tasks required for credentials |
| Inference and speech costs make the model unsustainable | Item bank, caching, tiered models, budgets (FR-22) |
| Job-posting data is biased, thin or legally restricted | Licensed or partner sources only; human approval of curriculum changes; multiple sources |
| Nudges feel like surveillance or nagging | Learner-set frequency; easy off switch; supportive wording; measured in experiments |
| Peer features expose learners to harassment | Moderation, reporting, restricted features for minors |
| Scope too broad to build or validate | Strict MVP scope (section 14.2); evidence gates between phases |
| Learners prefer convenience over durable learning | Make retrieval quick and rewarding; show delayed-retention gains to learners |

### 16.2 Open questions

1. Which adaptive signals predict learning best without being invasive?
2. How should the platform tell real difficulty apart from interruption or poor connectivity?
3. Which accessibility settings should switch on automatically, and which must always be the learner's choice?
4. How much generated practice is useful before educator review becomes a bottleneck?
5. What level of AI coding assistance improves learning rather than replacing it?
6. Which Bangla speech provider performs best on mixed Bangla-English and code vocabulary for our learners?
7. What evidence will Bangladeshi employers and institutions accept as proof of competence?
8. How should a teacher override an adaptation without removing learner agency?
9. Which job-posting sources can be used legally and reliably for demand data?
10. What nudge frequency helps consistency without causing annoyance or anxiety?

## 17. Competition alignment and final statement

HyperLearn answers every judging criterion with something the judges can see or check, not only a claim.

### 17.1 Alignment with judging criteria

| Criterion (weight) | How HyperLearn meets it | Evidence to show |
| --- | --- | --- |
| Problem statement and solution fit (30%) | Fixed-format learning and the employability gap, solved by an evidence-driven adaptive loop | Live demo of an adaptation with its reason (section 14.3) |
| Market research and target audience (25%) | Clearly defined first audience: students, graduates, career switchers, training providers in Bangladesh | Learner and educator interview findings; willingness-to-pay data; skills-demand snapshot |
| Business model and scalability (20%) | Free learner tier, institutional and programme licensing, employer partnerships; reusable competency assets | Revenue table; cost per learner; item-bank cost curve |
| Technical feasibility and frontend mockup (15%) | Proven stack; focused journey from goal to changed next step | Working MVP; architecture diagram; speech benchmark |
| UN SDG alignment (10%) | 4.5 inclusive access; 4.4 job-relevant skills | Inclusion metrics; career outcome tracking |

### 17.2 Competition theme

HyperLearn uses AI for social good: it widens access to meaningful learning for people underserved by fixed formats, ties that learning to real jobs, and funds itself through a sustainable revenue model.

### 17.3 Final product statement

HyperLearn is a research-informed, AI-assisted learning platform that adapts to each learner's demonstrated needs while protecting learner choice, privacy and independent thinking.

Its promise is not that AI knows the learner perfectly. Its promise is that HyperLearn will observe carefully, adapt transparently, test whether each adaptation helped, keep humans in control, and help every learner build and prove skills the job market actually needs.

## 18. Research foundation and references

These sources support HyperLearn's design principles; they do not prove HyperLearn will improve outcomes, which its own pilots must show. References added in v2.0 were compiled from the literature; verify each DOI before submission.

### 18.1 Learning science (from v1.0)

- CAST, [Universal Design for Learning Guidelines 3.0](https://udlguidelines.cast.org/)
- Dunlosky et al. (2013), [Improving Students' Learning With Effective Learning Techniques](https://doi.org/10.1177/1529100612453266)
- Karpicke & Roediger (2008), [The Critical Importance of Retrieval for Learning](https://doi.org/10.1037/0278-7393.34.1.157)
- Cepeda et al. (2006), [Distributed Practice in Verbal Recall Tasks](https://doi.org/10.1037/0033-2909.132.3.354)
- Black & Wiliam (1998), [Assessment and Classroom Learning](https://doi.org/10.1080/0969595980050102)
- Corbett & Anderson (1994), [Knowledge Tracing](https://doi.org/10.1007/BF01099821)
- Piech et al. (2015), [Deep Knowledge Tracing](https://arxiv.org/abs/1506.05908)
- Sweller (1988), [Cognitive Load During Problem Solving](https://doi.org/10.1007/BF00375135)
- UNESCO (2023), [Guidance for Generative AI in Education and Research](https://unesdoc.unesco.org/ark:/48223/pf0000386693)

### 18.2 Learning science (added in v2.0)

- Pashler et al. (2008), [Learning Styles: Concepts and Evidence](https://doi.org/10.1111/j.1539-6053.2009.01038.x)
- Roediger & Karpicke (2006), [Test-Enhanced Learning](https://doi.org/10.1111/j.1467-9280.2006.01693.x)
- Rohrer & Taylor (2007), [The Shuffling of Mathematics Problems Improves Learning](https://doi.org/10.1007/s11251-007-9015-8)
- Bloom (1984), [The 2 Sigma Problem](https://doi.org/10.3102/0013189X013006004)
- VanLehn (2011), [The Relative Effectiveness of Human Tutoring, Intelligent Tutoring Systems, and Other Tutoring Systems](https://doi.org/10.1080/00461520.2011.611369)
- Kulik & Fletcher (2016), [Effectiveness of Intelligent Tutoring Systems: A Meta-Analytic Review](https://doi.org/10.3102/0034654315581420)
- Hattie & Timperley (2007), [The Power of Feedback](https://doi.org/10.3102/003465430298487)
- Kapur (2008), [Productive Failure](https://doi.org/10.1080/07370000802212669)
- Chi et al. (1994), [Eliciting Self-Explanations Improves Understanding](https://doi.org/10.1207/s15516709cog1803_3)
- Zimmerman (2002), [Becoming a Self-Regulated Learner: An Overview](https://doi.org/10.1207/s15430421tip4102_2)
- Gollwitzer (1999), [Implementation Intentions: Strong Effects of Simple Plans](https://doi.org/10.1037/0003-066X.54.7.493)
- Fiorella & Mayer (2013), [The Relative Benefits of Learning by Teaching and Teaching Expectancy](https://doi.org/10.1016/j.cedpsych.2013.06.001)
- Topping (1998), [Peer Assessment Between Students in Colleges and Universities](https://doi.org/10.3102/00346543068003249)
- Guo, Kim & Rubin (2014), [How Video Production Affects Student Engagement](https://doi.org/10.1145/2556325.2566239)

### 18.3 Standards and frameworks

- W3C, [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- 1EdTech, [Open Badges 3.0](https://www.imsglobal.org/spec/ob/v3p0/)
- European Commission, [ESCO classification](https://esco.ec.europa.eu/)
- US Department of Labor, [O\*NET](https://www.onetcenter.org/)
- ILO, [Bangladesh National Qualifications Framework approved](https://www.ilo.org/meetings-and-events/bangladesh-national-qualifications-framework-bnqf-approved-%E2%80%93-milestone)
- Open Spaced Repetition, [FSRS algorithm](https://github.com/open-spaced-repetition)

### 18.4 Bangladesh policy

- Digital Policy Alert, [Personal Data Protection Ordinance 2025 (No. 61 of 2025)](https://digitalpolicyalert.org/event/38600-president-implemented-personal-data-protection-ordinance-2025-ordinance-no-61-of-2025)
- The Business Standard, [Govt issues gazettes of 2 landmark ordinances on data protection, governance](https://www.tbsnews.net/node/1281356)
