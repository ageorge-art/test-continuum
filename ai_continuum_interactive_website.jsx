import React, { useState } from "react";

// Interactive website for the AI Use & Literacy Continuum
// Living prototype focused on the development of a self-directed learner from EY to SY.

const gradeBands = {
  EY: {
    label: "Early Years (EY)",
    color: "from-emerald-500 to-teal-500",
    purpose:
      "Lay the foundations of identity, agency, and shared thinking. Students begin to see themselves as learners who can talk about their learning, make small choices, and distinguish between human and machine.",
    milestones: [
      {
        text: "Notice and name their own learning (e.g., ‘I learned…’, ‘This was hard for me’).",
        pillars: ["P3"],
      },
      {
        text: "Make simple choices about how to engage (listen, look, act it out, draw) and give a simple reason.",
        pillars: ["P3"],
      },
      {
        text: "Participate in shared thinking out loud before consulting a device or adult for answers.",
        pillars: ["P3"],
      },
      {
        text: "Retell and reshape stories they have heard (from people, books, or devices) in their own way.",
        pillars: ["P3"],
      },
      {
        text: "Recognize that digital images, voices, and texts can look or sound real but may be pretend or incomplete.",
        pillars: ["P1"],
      },
      {
        text: "Begin to identify simple unfair situations and say why they feel unfair.",
        pillars: ["P2"],
      },
      {
        text: "Understand that machines do not have feelings, and that people remain responsible for how tools are used.",
        pillars: ["P1"],
      },
    ],
    examples: [
      {
        title: "Group wondering before checking",
        description:
          "When a question arises, the class first shares guesses and ideas. Only after a short discussion does the teacher model looking up information (book, trusted site, or AI tool), explicitly contrasting their thinking with the tool’s response.",
        pillars: ["P1", "P3"],
      },
      {
        title: "Story remix",
        description:
          "After a read-aloud or AI-told story, students change characters, settings, or endings and act them out. The emphasis is on their decisions: ‘What do you want to happen next?’",
        pillars: ["P2", "P3"],
      },
      {
        title: "Fair / not fair sorts",
        description:
          "Using images or simple scenarios (some digital, some not), students sort ‘fair’ and ‘not fair’ and explain their choices, occasionally including AI-generated content.",
        pillars: ["P2"],
      },
      {
        title: "Robot vs smart helper",
        description:
          "Students compare a simple robot that follows instructions with a tool that seems to answer questions. They talk about what each can and cannot do, and who is really in charge.",
        pillars: ["P1"],
      },
    ],
    profile:
      "An accomplished EY learner is an emerging live thinker with growing agency: they notice and name their own learning, make simple choices about how to learn, think out loud with others, reshape stories instead of just consuming them, give reasons in kid language, invite humans into their thinking rather than always turning to devices, and can tolerate not yet knowing.",
    ethicsFocus: [
      "Who is making the choices here?",
      "Is this kind and fair?",
      "Is this pretend or real, and how do we know?",
    ],
  },
  MY: {
    label: "Middle Years (MY)",
    color: "from-sky-500 to-indigo-500",
    purpose:
      "Students move from being guided to being co-regulated learners. They begin to set and monitor their own goals, choose strategies, debate and explain ideas, and use AI tools as one option among many.",
    milestones: [
      {
        text: "Set simple, short-term learning goals and later comment on their progress.",
        pillars: ["P3"],
      },
      {
        text: "Choose learning strategies (discussion, sketching, outlining, reading, using a tool) and justify their choices.",
        pillars: ["P3"],
      },
      {
        text: "Engage in structured debates and dialogues, offering reasons and responding to counterarguments without scripts.",
        pillars: ["P3"],
      },
      {
        text: "Explain complex ideas in their own words to different audiences.",
        pillars: ["P3"],
      },
      {
        text: "Ask questions that expand inquiry, not just clarify instructions (e.g., ‘Who benefits?’, ‘Who is missing?’).",
        pillars: ["P3", "P2"],
      },
      {
        text: "Notice patterns in stories, media, and data, including bias or missing voices, and name them.",
        pillars: ["P2"],
      },
      {
        text: "Work with teacher-designed digital learning environments, beginning to adapt prompts or settings for clarity and usefulness.",
        pillars: ["P1"],
      },
      {
        text: "Use AI outputs as material to critique, compare, and build on, rather than as finished answers.",
        pillars: ["P1", "P2"],
      },
    ],
    examples: [
      {
        title: "Goal-setting and check-ins",
        description:
          "At the start of a unit or lesson, students write or say brief goals. Midway or at the end, they revisit them: ‘Did I move toward this? What helped? What did not?’",
        pillars: ["P3"],
      },
      {
        title: "Strategy choice and defense",
        description:
          "For a common task, students choose how to start (for example, talk it out, read a summary, or ask an AI for examples) and briefly defend their choice, later evaluating whether it helped.",
        pillars: ["P1", "P3"],
      },
      {
        title: "Debate or Socratic circle",
        description:
          "Students debate a relevant question (school policy, online behaviour, community issue) without live AI support. Preparation may involve AI tools; performance is fully human.",
        pillars: ["P2", "P3"],
      },
      {
        title: "Prompt improvement lab",
        description:
          "In a teacher-built AI environment, students experiment with different prompts, track which produce more useful help, and share their improved prompts with classmates.",
        pillars: ["P1"],
      },
      {
        title: "Bias and pattern spotting",
        description:
          "Students examine sets of images, stories, search results, or AI outputs and identify who is overrepresented, underrepresented, or stereotyped, then discuss why that matters.",
        pillars: ["P2"],
      },
    ],
    profile:
      "An accomplished MY learner is a live explainer and everyday philosopher with growing self-direction: they set and monitor goals, choose and justify strategies, debate real issues with stamina, explain ideas in their own voice, ask questions that deepen discussion, notice patterns in content and in themselves, help groups co-regulate work, and sit with uncertainty long enough to learn from it.",
    ethicsFocus: [
      "Who benefits, who is ignored, and who is harmed when systems or rules operate this way?",
      "How do data, stories, and designs shape what feels normal or true?",
      "When does using AI support learning and integrity, and when does it undermine them?",
    ],
  },
  SY: {
    label: "Senior Years (SY)",
    color: "from-fuchsia-500 to-rose-500",
    purpose:
      "Students move from co-regulation to genuine self-direction. They design and manage their own learning projects and AI workflows, participate in public reasoning, and take responsibility for their stances and decisions.",
    milestones: [
      {
        text: "Set meaningful, multi-step learning or inquiry goals and adapt them as they learn.",
        pillars: ["P3"],
      },
      {
        text: "Design and manage extended projects, including choosing questions, resources (human, print, digital, AI), timelines, and criteria for success.",
        pillars: ["P1", "P3"],
      },
      {
        text: "Participate in substantial debates and dialogues on complex issues, drawing on evidence, lived experience, and ethical principles.",
        pillars: ["P2", "P3"],
      },
      {
        text: "Deliver talks and facilitate discussions that are structured, purposeful, and responsive to the audience.",
        pillars: ["P3"],
      },
      {
        text: "Frame and explore philosophical questions about technology, justice, identity, and the future, and connect them to real choices.",
        pillars: ["P2"],
      },
      {
        text: "Critically examine norms and narratives, including claims about AI (for example, ‘inevitable’, ‘neutral’, ‘smart’, ‘dangerous’).",
        pillars: ["P2"],
      },
      {
        text: "Design and refine their own AI-supported workflows or DLEs for authentic tasks, including setting data boundaries and evaluation criteria.",
        pillars: ["P1"],
      },
      {
        text: "Articulate and defend a personal stance about where they welcome automation, where they demand a human in the loop, and where they resist machine decision-making.",
        pillars: ["P2", "P3"],
      },
    ],
    examples: [
      {
        title: "Student-designed inquiry project",
        description:
          "Students propose and carry out projects that investigate questions they care about. AI may serve as research assistant, critic, or simulator, but goals and judgments remain in human hands.",
        pillars: ["P1", "P3"],
      },
      {
        title: "Capstone debates or seminars",
        description:
          "Students engage in live debates or Socratic seminars on issues such as data privacy, automation and work, algorithmic bias, or AI in democracy. Preparation can involve AI; performance is unscripted and human.",
        pillars: ["P2", "P3"],
      },
      {
        title: "Workflow design and defense",
        description:
          "Students design an AI-assisted workflow (e.g., a research-and-writing pipeline), implement it, then defend their choices in an oral exam or panel, explaining trade-offs and boundaries.",
        pillars: ["P1", "P3"],
      },
      {
        title: "Personal tech manifesto",
        description:
          "Students write and present a short manifesto articulating where they draw lines on technology use in work, relationships, and community, and why.",
        pillars: ["P2", "P3"],
      },
    ],
    profile:
      "An accomplished SY learner is a public reasoner and meaning-maker with mature self-direction: they set and act on multi-step goals, design and manage their own learning projects, hold their own in serious debate, lead discussions, think philosophically about life and technology, interrogate norms and narratives, host difficult conversations, narrate their own intellectual trajectory, and articulate a personal stance on technology and agency.",
    ethicsFocus: [
      "Who should be accountable when AI systems shape outcomes in health, justice, education, work, or politics?",
      "When and how should we regulate, redesign, or refuse certain uses of AI?",
      "What does it mean, personally and collectively, to live well with powerful machines?",
    ],
  },
};

const pillarMeta = {
  P1: {
    label: "AI Fluency",
    color: "bg-sky-100 text-sky-800 border-sky-300",
    description: "Understanding and working intelligently with AI systems.",
  },
  P2: {
    label: "Human Judgment & Ethics",
    color: "bg-amber-100 text-amber-800 border-amber-300",
    description: "Philosophy, ethics, and digital citizenship in an AI world.",
  },
  P3: {
    label: "Human Practices",
    color: "bg-emerald-100 text-emerald-800 border-emerald-300",
    description: "Self-direction, collaboration, and live human performance.",
  },
};

const PillarChip: React.FC<{ code: keyof typeof pillarMeta }> = ({ code }) => {
  const meta = pillarMeta[code];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${meta.color}`}
    >
      {meta.label}
    </span>
  );
};

const GradeTimeline: React.FC<{
  selected: keyof typeof gradeBands;
  onSelect: (k: keyof typeof gradeBands) => void;
}> = ({ selected, onSelect }) => {
  const keys: (keyof typeof gradeBands)[] = ["EY", "MY", "SY"];
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-slate-900/90 p-4 text-slate-50 shadow-lg">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
        K–12 Continuum
      </h2>
      <p className="text-sm text-slate-200">
        Follow the journey from emerging agency in Early Years to mature self-direction in Senior Years.
      </p>
      <ol className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-stretch">
        {keys.map((key, index) => {
          const band = gradeBands[key];
          const active = key === selected;
          return (
            <li key={key} className="flex-1">
              <button
                onClick={() => onSelect(key)}
                className={`group flex w-full flex-col rounded-xl border p-3 text-left transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 ${
                  active
                    ? "border-white/80 bg-white/15 ring-2 ring-emerald-300/70"
                    : "border-slate-600/70 bg-slate-800/60 hover:border-slate-200/80 hover:bg-slate-800"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Step {index + 1}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      active ? "bg-emerald-300" : "bg-slate-500 group-hover:bg-slate-200"
                    }`}
                  />
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-50">
                  {band.label}
                </p>
                <p className="mt-1 text-xs text-slate-200 line-clamp-2">
                  {band.purpose}
                </p>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

const GradeDetail: React.FC<{ bandKey: keyof typeof gradeBands }> = ({ bandKey }) => {
  const band = gradeBands[bandKey];
  const [pillarFilter, setPillarFilter] = useState<keyof typeof pillarMeta | "ALL">(
    "ALL",
  );

  const filteredMilestones = band.milestones.filter((m) =>
    pillarFilter === "ALL" ? true : m.pillars.includes(pillarFilter),
  );

  const filteredExamples = band.examples.filter((m) =>
    pillarFilter === "ALL" ? true : m.pillars.includes(pillarFilter),
  );

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Grade Band Purpose</h2>
        <p className="mt-2 text-sm text-slate-700">{band.purpose}</p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">Pillar Lens</h3>
            <p className="mt-1 text-xs text-slate-600">
              Highlight milestones by pillar or view the full picture.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setPillarFilter("ALL")}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                pillarFilter === "ALL"
                  ? "border-slate-900 bg-slate-900 text-slate-50"
                  : "border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              All pillars
            </button>
            {Object.entries(pillarMeta).map(([code, meta]) => (
              <button
                key={code}
                onClick={() => setPillarFilter(code as keyof typeof pillarMeta)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                  pillarFilter === code
                    ? "border-slate-900 bg-slate-900 text-slate-50"
                    : "border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {meta.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-2 md:grid-cols-3">
          {Object.entries(pillarMeta).map(([code, meta]) => (
            <div key={code} className="flex gap-2 text-xs text-slate-700">
              <span
                className={`mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full border text-[0.6rem] font-semibold ${meta.color}`}
              >
                {code}
              </span>
              <div>
                <p className="font-semibold">{meta.label}</p>
                <p className="text-[0.7rem] text-slate-600">{meta.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-base font-semibold text-slate-900">Milestones</h3>
        <p className="mt-1 text-xs text-slate-600">
          What students at this band are increasingly able to do.
        </p>
        <ul className="mt-3 space-y-3">
          {filteredMilestones.map((m, idx) => (
            <li key={idx} className="flex gap-3">
              <div className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-slate-900 text-[0.7rem] font-semibold text-slate-50">
                {idx + 1}
              </div>
              <div>
                <p className="text-sm text-slate-800">{m.text}</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {m.pillars.map((p) => (
                    <PillarChip key={p} code={p as keyof typeof pillarMeta} />
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">
            What it looks like in classrooms
          </h3>
          <p className="mt-1 text-xs text-slate-600">
            Sample practices you can adapt; these are not prescriptions.
          </p>
          <div className="mt-3 space-y-3">
            {filteredExamples.map((ex, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-100 bg-slate-50 p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-900">
                    {ex.title}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {ex.pillars.map((p) => (
                      <PillarChip key={p} code={p as keyof typeof pillarMeta} />
                    ))}
                  </div>
                </div>
                <p className="mt-1 text-xs text-slate-700">{ex.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-semibold text-slate-900">
              Profile of an accomplished learner
            </h3>
            <p className="mt-2 text-sm text-slate-700">{band.profile}</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-semibold text-slate-900">
              Ethical focus at this band
            </h3>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {band.ethicsFocus.map((q, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-slate-500" />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-10 text-slate-50 shadow-xl sm:px-10">
      <div className="absolute inset-y-0 right-[-6rem] hidden w-80 bg-gradient-to-b from-emerald-400/40 via-sky-400/40 to-fuchsia-400/40 blur-3xl sm:block" />
      <div className="relative z-10 max-w-3xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
          Living prototype
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Student Continuum for AI Use & Literacy
        </h1>
        <p className="text-sm text-slate-200 sm:text-base">
          A developmental map from Early Years to Senior Years, focused on
          building self-directed, ethically grounded learners who can live and
          learn well in an AI-saturated world.
        </p>
        <div className="flex flex-wrap gap-2 pt-2 text-xs text-slate-200">
          <span className="inline-flex items-center rounded-full bg-slate-800/80 px-3 py-1">
            <span className="mr-1 h-1.5 w-1.5 rounded-full bg-emerald-300" />
            Self-direction as the through-line
          </span>
          <span className="inline-flex items-center rounded-full bg-slate-800/80 px-3 py-1">
            <span className="mr-1 h-1.5 w-1.5 rounded-full bg-sky-300" />
            AI as context, not the hero
          </span>
          <span className="inline-flex items-center rounded-full bg-slate-800/80 px-3 py-1">
            <span className="mr-1 h-1.5 w-1.5 rounded-full bg-fuchsia-300" />
            Human performance in public
          </span>
        </div>
      </div>
    </section>
  );
};

const PillarOverview: React.FC = () => {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-lg font-semibold text-slate-900">The Three Pillars</h2>
      <p className="mt-2 text-sm text-slate-700">
        Every activity on this site can be read through three lenses. Most rich
        learning experiences touch more than one pillar at once.
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {Object.entries(pillarMeta).map(([code, meta]) => (
          <div
            key={code}
            className="flex flex-col gap-2 rounded-2xl border border-slate-100 bg-slate-50 p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {code}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[0.65rem] font-semibold ${meta.color}`}
              >
                Pillar
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-900">{meta.label}</p>
            <p className="text-xs text-slate-700">{meta.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const SpiralSummary: React.FC = () => {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-lg font-semibold text-slate-900">
        The Human & Creative Spiral
      </h2>
      <p className="mt-2 text-sm text-slate-700">
        Across EY, MY, and SY, students move from experiencing themselves as
        human makers, to co-creating and questioning within digital systems, to
        publicly reasoning about what it means to be human and creative in an
        AI-shaped society.
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Early Years
          </p>
          <p className="mt-1 text-sm font-semibold text-emerald-900">
            Human makers in a world with machines
          </p>
          <p className="mt-1 text-xs text-emerald-900/80">
            EY students taste what it feels like to be a human creator and
            decision-maker: they play with real vs artificial, learn that their
            stories and choices matter, and begin to talk about fairness.
          </p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-sky-50 to-indigo-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
            Middle Years
          </p>
          <p className="mt-1 text-sm font-semibold text-sky-900">
            Co-creating and questioning
          </p>
          <p className="mt-1 text-xs text-sky-900/80">
            MY learners navigate AI, media, and digital citizenship together:
            they debate, critique bias, and explore what part of a mixed
            human–machine product is really theirs.
          </p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-fuchsia-50 to-rose-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-fuchsia-700">
            Senior Years
          </p>
          <p className="mt-1 text-sm font-semibold text-fuchsia-900">
            Public reasoning in an AI-shaped society
          </p>
          <p className="mt-1 text-xs text-fuchsia-900/80">
            SY students design workflows, host debates, and take public
            positions on how AI should and should not be used, accepting
            responsibility for their judgments.
          </p>
        </div>
      </div>
    </section>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 text-slate-900 sm:px-6 lg:px-8">
      <main className="mx-auto flex max-w-6xl flex-col gap-6 pb-10">
        {children}
      </main>
    </div>
  );
};

const ContinuumSite: React.FC = () => {
  const [selectedBand, setSelectedBand] = useState<keyof typeof gradeBands>("EY");

  return (
    <Layout>
      <HeroSection />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col gap-6">
          <PillarOverview />
          <SpiralSummary />
        </div>
        <GradeTimeline selected={selectedBand} onSelect={setSelectedBand} />
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Grade Band Detail
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              Explore how the continuum plays out in a specific band. Switch
              bands using the K–12 continuum above.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            <span className="h-2 w-2 rounded-full bg-slate-500" />
            <span>{gradeBands[selectedBand].label}</span>
          </div>
        </div>

        <div className="mt-6">
          <GradeDetail bandKey={selectedBand} />
        </div>
      </section>
    </Layout>
  );
};

export default ContinuumSite;
