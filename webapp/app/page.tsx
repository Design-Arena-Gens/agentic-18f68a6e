export default function Home() {
  const heroPhrases = [
    "Say goodbye to heavy bags…",
    "One smart book, packed with everything your child needs!",
    "Scribble. Learn. Erase. Repeat.",
  ];

  const highlights = [
    {
      title: "Smart Bagless Concept",
      description:
        "Replace bulky backpacks with a single, lightweight LearningNest book crafted for every subject.",
    },
    {
      title: "Wipe & Clean Magic",
      description:
        "Glossy, erasable pages invite creativity without the waste. Write, wipe, and start fresh in seconds.",
    },
    {
      title: "Integrated Curriculum",
      description:
        "Thoughtfully sequenced lessons blend literacy, numeracy, discovery, and play for joyful learning every day.",
    },
  ];

  const steps = [
    {
      label: "Experience",
      line:
        "Scene opens with featherlight bags and a single LearningNest book gleaming under soft light.",
    },
    {
      label: "Discover",
      line:
        "“One smart book, packed with everything your child needs!” pages glow with interactive spreads.",
    },
    {
      label: "Create",
      line:
        "Happy child doodles, wipes clean, and keeps exploring – the joy of endless practice without the mess.",
    },
    {
      label: "Shine",
      line:
        "Smiling friends learn together while our guide nurtures every bright idea with warmth.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-rose-100 text-slate-900">
      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-32 px-6 pb-24 pt-24 sm:px-10 lg:px-16">
        <section className="relative flex flex-col items-center gap-16 text-center lg:flex-row lg:items-start lg:gap-24 lg:text-left">
          <div className="relative flex max-w-xl flex-col items-center gap-8 lg:items-start">
            <span className="rounded-full bg-sky-100 px-4 py-1 text-sm font-medium text-sky-700 shadow-sm">
              Bagless Learning Reimagined
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
              LearningNest
              <span className="block text-transparent bg-gradient-to-r from-sky-500 via-emerald-500 to-amber-500 bg-clip-text">
                One smart book. Endless adventures.
              </span>
            </h1>
            <p className="max-w-lg text-lg leading-relaxed text-slate-600">
              Step into the Bagless Concept where every lesson, story, and activity lives inside a beautifully
              crafted smart book. No clutter. No weight. Just pure curiosity, ready to bloom.
            </p>
            <div className="flex flex-col items-center gap-4 text-sm uppercase tracking-wide text-slate-500 lg:items-start">
              {heroPhrases.map((phrase) => (
                <span key={phrase} className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-sky-400" />
                  {phrase}
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#experience"
                className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-sky-600"
              >
                Explore the Experience
              </a>
              <a
                href="#curriculum"
                className="rounded-full border border-sky-200 px-6 py-3 text-sm font-semibold text-sky-600 transition hover:border-sky-500 hover:text-sky-700"
              >
                Discover the Curriculum
              </a>
            </div>
          </div>

          <div className="relative w-full max-w-2xl">
            <div className="relative h-full w-full overflow-hidden rounded-3xl bg-white/80 p-10 shadow-2xl backdrop-blur">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_55%)]" />
              <div className="relative flex flex-col gap-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="floating-card rounded-2xl border border-sky-100 bg-gradient-to-br from-white via-sky-50 to-emerald-50 p-6 shadow-lg">
                    <h2 className="text-lg font-semibold text-slate-800">Bagless Concept</h2>
                    <p className="mt-2 text-sm text-slate-600">
                      Ultra-light, sleek and smart. Children carry curiosity, not weight.
                    </p>
                  </div>
                  <div className="floating-card delay-300 rounded-2xl border border-amber-100 bg-gradient-to-br from-white via-amber-50 to-rose-50 p-6 shadow-lg">
                    <h2 className="text-lg font-semibold text-slate-800">Wipe &amp; Clean</h2>
                    <p className="mt-2 text-sm text-slate-600">
                      Glossy pages welcome doodles and discoveries that erase flawlessly.
                    </p>
                  </div>
                </div>
                <div className="floating-sheet relative rounded-3xl border border-white/60 bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-400 p-[2px] shadow-xl">
                  <div className="rounded-[calc(1.5rem-2px)] bg-white/95 p-6">
                    <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
                      Inside the LearningNest Book
                    </p>
                    <ul className="mt-4 space-y-3 text-sm text-slate-600">
                      <li className="flex items-start gap-3">
                        <span className="mt-[6px] inline-flex h-2.5 w-2.5 flex-none rounded-full bg-sky-400" />
                        Interactive modules for core subjects.
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-[6px] inline-flex h-2.5 w-2.5 flex-none rounded-full bg-emerald-400" />
                        Wipe-clean practice zones for limitless repetition.
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-[6px] inline-flex h-2.5 w-2.5 flex-none rounded-full bg-amber-400" />
                        Guided prompts that nurture creativity and confidence.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute -right-12 top-10 hidden h-36 w-36 rounded-full bg-sky-200/40 blur-3xl lg:block" />
              <div className="pointer-events-none absolute -left-16 bottom-0 hidden h-40 w-40 rounded-full bg-emerald-200/40 blur-3xl lg:block" />
            </div>
          </div>
        </section>

        <section
          id="experience"
          className="relative overflow-hidden rounded-[3rem] border border-white/60 bg-white/80 px-8 py-16 shadow-xl backdrop-blur-lg sm:px-12 lg:px-20"
        >
          <div className="pointer-events-none absolute -top-40 right-16 h-72 w-72 rounded-full bg-sky-200/50 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-10 h-48 w-48 rounded-full bg-rose-200/40 blur-3xl" />
          <div className="relative flex flex-col gap-12 lg:flex-row lg:items-center">
            <div className="space-y-6 text-center lg:w-1/2 lg:text-left">
              <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
                A Storyboard for Joyful, Mess-Free Learning
              </h2>
              <p className="text-lg text-slate-600">
                Visualise the LearningNest experience from first glance to radiant smiles. Each frame is crafted
                to showcase the magic of our smart, wipe-clean books as if you were watching a cinematic reveal.
              </p>
            </div>
            <div className="grid gap-6 lg:w-1/2">
              {steps.map((step, index) => (
                <div
                  key={step.label}
                  className="group rounded-3xl border border-slate-100 bg-white/90 p-6 shadow-lg transition hover:-translate-y-1 hover:border-sky-200 hover:shadow-2xl"
                >
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                    <span>{step.label}</span>
                    <span className="text-sky-500">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-slate-700">{step.line}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="curriculum" className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
              Why families adore the LearningNest book
            </h2>
            <p className="text-lg text-slate-600">
              We transformed the traditional notebook into a tactile, reusable journey that nurtures bright minds
              without waste. Every page feels premium, every module flows seamlessly, and every child glows with pride.
            </p>
            <div className="grid gap-6 sm:grid-cols-3">
              {highlights.map((highlight) => (
                <div
                  key={highlight.title}
                  className="rounded-3xl border border-slate-100 bg-white/80 p-6 shadow-lg"
                >
                  <h3 className="text-lg font-semibold text-slate-800">{highlight.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{highlight.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex flex-col gap-6 rounded-[2.5rem] border border-sky-100 bg-gradient-to-br from-white via-sky-50 to-emerald-50 p-10 shadow-xl">
            <div className="pointer-events-none absolute -top-20 right-0 h-40 w-40 rounded-full bg-emerald-200/30 blur-3xl" />
            <div className="relative space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
                Wipe &amp; Clean Advantage
              </p>
              <h3 className="text-2xl font-semibold text-slate-900">No mess, no waste — just brilliant reuse</h3>
              <p className="text-base leading-relaxed text-slate-600">
                Our glossy finish resists smudges while delivering a silky writing feel. Pair it with the included
                smooth-tip markers and microfiber wipes for a sustainable, mess-free routine the whole family loves.
              </p>
              <div className="grid gap-4">
                <div className="flex items-center justify-between rounded-2xl bg-white/90 px-5 py-3 text-sm font-medium text-slate-700 shadow">
                  <span>Old Notebook</span>
                  <span className="text-rose-500 line-through">Torn pages · Ink stains</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-lg">
                  <span>LearningNest</span>
                  <span className="text-white/80">Glossy · Erasable · Ready to shine</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden rounded-[3rem] border border-white/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-8 py-20 text-white shadow-2xl sm:px-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.35),_transparent_60%)]" />
          <div className="relative flex flex-col items-center gap-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-200">Let Them Shine</p>
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight">
              Let your little one explore, learn, and shine brighter every day! <span className="text-sky-200">🌟</span>
            </h2>
            <p className="max-w-2xl text-lg text-slate-200">
              The LearningNest smart book becomes a companion for discovery—where handwriting, problem-solving, and
              imagination thrive without the burden of heavy bags or messy desks.
            </p>
            <a
              href="#"
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:bg-slate-200"
            >
              Bring LearningNest Home
            </a>
            <div className="grid gap-6 text-left sm:grid-cols-3">
              <div className="rounded-2xl bg-white/10 px-6 py-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-200">Kinder Ready</p>
                <p className="mt-3 text-sm text-slate-100">
                  Curriculum curated for emerging readers and budding storytellers.
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 px-6 py-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-200">Holistic Growth</p>
                <p className="mt-3 text-sm text-slate-100">
                  Integrates literacy, numeracy, discovery, art, and social-emotional learning.
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 px-6 py-5">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-200">Mess-Free Promise</p>
                <p className="mt-3 text-sm text-slate-100">
                  Wipe-clean finish keeps every page photo-ready, lesson after lesson.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-sky-300" />
                LearningNest – An integrated curriculum where learning becomes joyful, smart, and mess-free!
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
