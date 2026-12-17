import Button from "../components/common/Button";
import Container from "../components/common/Container";
import CTASection from "../components/common/CTASection";
import FlagshipVisual from "../components/common/FlagshipVisual";
import Icon from "../components/common/Icon";
import ProgramCard from "../components/common/ProgramCard";
import Reveal from "../components/common/Reveal";
import SectionHeading from "../components/common/SectionHeading";
import PageHero from "../components/layout/PageHero";
import { backgrounds } from "../data/backgrounds";
import { flagship, programs } from "../data/programs";
import usePageMeta from "../hooks/usePageMeta";

export default function Programs() {
  usePageMeta({
    title: "Programs",
    description:
      "Explore HWR-RW programs: inclusive education for orphans and children with disabilities, reproductive health, vocational training, leadership mentoring, mobility devices, community health and advocacy.",
    path: "/programs",
  });

  return (
    <>
      <PageHero
        eyebrow="Our programs"
        title="Programs designed around dignity and opportunity."
        description="Education is the heart of our work. Around it, HWR-RW builds programs that support health, livelihoods, leadership, mobility and the rights of women and children with disabilities."
        breadcrumbs={[{ label: "Programs" }]}
        image={backgrounds.vocationalTraining}
        imagePosition="center 40%"
      />

      <section className="py-20 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <span className="eyebrow eyebrow-line text-brand-600">
              {flagship.eyebrow}
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-4xl lg:text-[44px]">
              {flagship.title}
            </h2>
            <div className="prose-brand mt-6 max-w-xl">
              {flagship.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 space-y-3">
              {flagship.whyItMatters.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  <p className="text-sm leading-6 text-ink/65">{point}</p>
                </div>
              ))}
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button to={`/programs/${flagship.slug}`} icon="arrowRight">
                Explore the Flagship Project
              </Button>
              <Button to="/donate" variant="outline">
                Support Education
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120} className="space-y-5">
            <FlagshipVisual className="min-h-[26rem]" />
            <div className="grid grid-cols-2 gap-4 border border-ink/10 bg-white p-6 shadow-card">
              {flagship.objectives.slice(0, 4).map((objective) => (
                <div key={objective.target} className="border-l border-brand-300/60 pl-3">
                  <p className="font-display text-2xl font-semibold leading-none text-brand-600">
                    {objective.target}
                  </p>
                  <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-ink/35">
                    Target
                  </p>
                </div>
              ))}
            </div>
            <p className="text-[9px] uppercase tracking-[0.16em] text-ink/35">
              SMART objectives and targets — not verified achievements
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-ink/10 bg-white py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What the flagship delivers"
              title="Practical support, from the classroom to the family."
              description="Six connected areas of support help children enroll, stay in school and thrive."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {flagship.deliverables.map((item, index) => (
              <Reveal key={item.title} delay={index * 60} className="h-full">
                <article className="group relative flex h-full flex-col border border-ink/10 bg-cream p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-card">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors duration-500 group-hover:bg-brand-500 group-hover:text-white">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-[17px] font-semibold leading-snug text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-ink/60">
                    {item.description}
                  </p>
                  {item.note && (
                    <p className="mt-4 border-t border-ink/10 pt-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-600">
                      {item.note}
                    </p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="More programs"
                title="Support across the moments that matter."
                description="Each program has its own page with the full description and focus areas."
              />
            </Reveal>
            <Reveal delay={100}>
              <Button to="/impact" variant="outline" icon="arrowRight">
                See Our Impact Goals
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((program, index) => (
              <Reveal key={program.slug} delay={index * 60} className="h-full">
                <ProgramCard program={program} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Support a program"
        title="Help a program reach the next person."
        description="Give, volunteer or partner with HWR-RW. Every contribution helps remove a barrier for a woman or child in Rwanda."
        primary={{ label: "Donate", to: "/donate" }}
        secondary={{ label: "Contact HWR-RW", to: "/contact" }}
        tone="orange"
        image={backgrounds.inclusiveEducation}
        imagePosition="center 35%"
      />
    </>
  );
}
