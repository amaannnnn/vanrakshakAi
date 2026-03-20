import Image from "next/image";

const helpCards = [
  {
    title: "AI-Powered Forest Monitoring",
    body: "Blend satellite feeds, ranger reports, and IoT sensors into a single live forest view.",
    tag: "Live canopy overview",
    image: "/card1.jpg",
  },
  {
    title: "Real‑time Threat Detection",
    body: "Spot intrusions, suspicious movement, and high‑risk zones before damage is done.",
    tag: "Poaching & encroachment risk",
    image: "/card2.jpg",
  },
  {
    title: "Ranger‑First Command Center",
    body: "Give control rooms a calm, prioritized stream of events instead of noisy alerts.",
    tag: "Designed with field teams",
    image: "/card3.jpg",
  },
];

const missionPillars = [
  {
    title: "Biodiversity Shield",
    body: "Protection protocols for over 500+ endangered species across 4 continents.",
  },
  {
    title: "Neural Reforestation",
    body: "Autonomous drone seeding powered by dynamic soil and moisture analysis.",
  },
  {
    title: "Cyber Deterrence",
    body: "Non‑invasive acoustic and visual deterrents to prevent human‑wildlife conflict.",
  },
  {
    title: "Global Data Link",
    body: "Encrypted satellite backbone ensuring constant connectivity in remote areas.",
  },
];

const techPillars = [
  {
    title: "Multi‑sensor fusion",
    body: "Combine camera traps, drones, acoustic sensors, and satellites into one AI brain.",
  },
  {
    title: "Edge + cloud AI",
    body: "Run fast models in the field, with deeper analysis and history in the cloud.",
  },
  {
    title: "Built for low‑connectivity",
    body: "Offline‑first workflows and smart caching for remote landscapes.",
  },
];

export function FeatureGrid() {
  return (
    <div className="bg-slate-50">
      {/* Help Tech Crews section */}
      <section className="border-b border-slate-200 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">
                Help Tech Crews Intervene
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Turn raw forest signals into clear, calm action.
              </h2>
            </div>
            <button className="hidden text-xs font-medium text-sky-700 hover:text-sky-800 sm:inline">
              View all stories
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {helpCards.map((card) => (
              <article
                key={card.title}
                className="flex flex-col rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-40 w-full overflow-hidden rounded-2xl rounded-b-none bg-slate-200">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
                  <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 sm:text-sm">{card.body}</p>
                  <span className="mt-auto inline-flex w-fit rounded-full bg-sky-50 px-3 py-1 text-[11px] font-medium text-sky-700">
                    {card.tag}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mission section */}
      <section className="border-b border-slate-200 bg-slate-100/80 py-14 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:px-8 lg:items-center">
          <div className="flex-1 space-y-5">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Our Mission:{" "}
              <span className="block">Zero Poaching, Full Regeneration.</span>
            </h2>
            <p className="max-w-xl text-sm text-slate-600 sm:text-base">
              We aren&apos;t just observing; we are protecting. VanRakshak AI combines
              deep learning with on‑ground action to create sanctuaries where wildlife
              can flourish without the threat of illegal exploitation.
            </p>

            <div className="mt-4 grid gap-4 text-sm text-slate-800 sm:grid-cols-2">
              {missionPillars.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl bg-white p-4 text-left shadow-sm ring-1 ring-slate-100 sm:p-5"
                >
                  <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 sm:text-sm">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="relative flex-1">
            <div className="relative mx-auto h-72 w-full max-w-md overflow-hidden rounded-3xl bg-slate-900 shadow-xl shadow-slate-400/30">
              <Image
                src="/card3.jpg"
                alt="Ranger using VanRakshak AI mission console"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/30 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 text-xs text-slate-50">
                <p className="text-lg font-semibold tracking-tight">
                  98.4%{" "}
                  <span className="text-[11px] font-normal uppercase tracking-[0.18em]">
                    Incident detection accuracy
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech stack / value strip */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            The VanRakshak Tech Stack
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {techPillars.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl bg-white p-5 text-sm text-slate-800 shadow-sm ring-1 ring-slate-100"
              >
                <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 sm:text-sm">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About us – compact footer section */}
      <section className="bg-slate-950 py-10 text-slate-200 sm:py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 text-sm sm:flex-row sm:px-6 lg:px-8">
          <div className="sm:w-1/2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-300">
              About VanRakshak AI
            </h2>
            <p className="mt-3 text-sm text-slate-200/90">
              VanRakshak AI is a conservation-first technology initiative focused on
              protecting forests, wildlife, and ranger teams using practical, field-ready AI.
            </p>
          </div>
          <div className="sm:w-1/2 sm:text-right">
            <p className="text-xs text-slate-400">
              Built with forest departments, NGOs, and research partners, our mission is
              simple: make every hectare easier to watch over, and every ranger safer on duty.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

