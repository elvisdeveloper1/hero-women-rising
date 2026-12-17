import { Link, useParams } from "react-router-dom";
import Button from "../components/common/Button";
import Container from "../components/common/Container";
import CTASection from "../components/common/CTASection";
import Icon from "../components/common/Icon";
import ObjectiveCard from "../components/common/ObjectiveCard";
import Reveal from "../components/common/Reveal";
import SectionHeading from "../components/common/SectionHeading";
import PageHero from "../components/layout/PageHero";
import NotFound from "./NotFound";
import { backgrounds } from "../data/backgrounds";
import { flagship, getProgramBySlug, programs } from "../data/programs";
import { organization } from "../data/organization";
import usePageMeta from "../hooks/usePageMeta";

const programImages = {
  "education-of-orphans-and-children-with-disabilities": backgrounds.girlsEducation,
  "reproductive-health-and-hygiene": backgrounds.healthcareRehabilitation,
  "economic-empowerment-and-vocational-training": backgrounds.vocationalTraining,
  "womens-leadership-mentoring": backgrounds.womenLeadership,
  "mobility-and-assistive-devices": backgrounds.disabilityInclusion,
  "community-health-support": backgrounds.communityDevelopment,
  "stigma-reduction-and-advocacy": backgrounds.womenEmpowerment,
};

export default function ProgramDetail() {
  const { slug } = useParams();
  const program = getProgramBySlug(slug);

  usePageMeta({
    title: program ? program.shortTitle : "Program not found",
    description: program?.summary ?? "The program you are looking for could not be found.",
    path: `/programs/${slug}`,
  });

  if (!program) {
    return <NotFound />;
  }

  const isFlagship = program.slug === flagship.slug;
  const related = programs.filter((item) => item.slug !== program.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={isFlagship ? "Flagship project" : "Program"}
        title={program.title}
        description={program.summary}
        breadcrumbs={[
          { label: "Programs", to: "/programs" },
          { label: program.shortTitle },
        ]}
        image={programImages[program.slug] ?? backgrounds.rwandaCommunity}
        imagePosition="center 35%"
      >
        <div className="relative overflow-hidden border border-white/10 bg-white/[0.04] p-6">
          <div className="flex items-center justify-between gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500/15 text-brand-300">
              <Icon name={program.icon} className="h-5 w-5" />
            </span>
            <span className="font-display text-xs font-semibold tracking-[0.22em] text-white/30">
              {program.number}
            </span>
          </div>
          <dl className="mt-6 space-y-4">
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/35">
                Who it serves
              </dt>
              <dd className="mt-1 text-sm font-medium text-white/75">{program.audience}</dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/35">
                Focus
              </dt>
              <dd className="mt-1 text-sm font-medium text-white/75">{program.focus}</dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/35">
                Where
              </dt>
              <dd className="mt-1 text-sm font-medium text-white/75">
                {organization.location}
              </dd>
            </div>
          </dl>
        </div>
      </PageHero>

      <section className="py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_21rem] lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Overview"
                title={isFlagship ? "Education is the heart of our work." : "About this program"}
              />
              <div className="prose-brand mt-6 max-w-2xl">
                {program.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            {isFlagship ? (
              <>
                <Reveal delay={80} className="mt-12">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    Why this project matters
                  </h3>
                  <div className="mt-5 space-y-4">
                    {program.whyItMatters.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3 border border-ink/10 bg-white p-5"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                          <Icon name="check" className="h-3 w-3" />
                        </span>
                        <p className="text-sm leading-6 text-ink/65">{point}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={120} className="mt-12">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    What the project delivers
                  </h3>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {program.deliverables.map((item) => (
                      <article
                        key={item.title}
                        className="group border border-ink/10 bg-white p-6 transition hover:border-brand-200 hover:shadow-card"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                          <Icon name={item.icon} className="h-4 w-4" />
                        </span>
                        <h4 className="mt-4 font-display text-base font-semibold leading-snug text-ink">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-sm leading-6 text-ink/60">
                          {item.description}
                        </p>
                        {item.note && (
                          <p className="mt-3 border-t border-ink/10 pt-2.5 text-[9px] font-bold uppercase tracking-[0.12em] text-brand-600">
                            {item.note}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                </Reveal>
              </>
            ) : (
              <Reveal delay={80} className="mt-12">
                <h3 className="font-display text-xl font-semibold text-ink">
                  What this program includes
                </h3>
                <ul className="mt-5 space-y-3">
                  {program.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 border border-ink/10 bg-white p-5"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                        <Icon name="check" className="h-3 w-3" />
                      </span>
                      <p className="text-sm leading-6 text-ink/65">{highlight}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {isFlagship && (
              <Reveal delay={100} className="mt-12 border border-brand-200 bg-brand-50 p-6 sm:p-7">
                <div className="flex items-start gap-3">
                  <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <p className="text-xs leading-6 text-brand-900/70">
                    The objectives on this page are targets for the 12–24 month
                    project period. They are not verified achievements.
                  </p>
                </div>
              </Reveal>
            )}
          </div>

          <aside className="space-y-5">
            <Reveal delay={80}>
              <div className="border border-ink/10 bg-white p-6 shadow-card">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600">
                  At a glance
                </p>
                <dl className="mt-5 space-y-4">
                  <div>
                    <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">
                      Program
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-ink">
                      {isFlagship ? "Flagship project" : `Program ${program.number}`}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">
                      Who it serves
                    </dt>
                    <dd className="mt-1 text-sm text-ink/65">{program.audience}</dd>
                  </div>
                  <div>
                    <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">
                      Focus
                    </dt>
                    <dd className="mt-1 text-sm text-ink/65">{program.focus}</dd>
                  </div>
                  {isFlagship && (
                    <div>
                      <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">
                        Timeframe
                      </dt>
                      <dd className="mt-1 text-sm text-ink/65">{program.timeframe}</dd>
                    </div>
                  )}
                </dl>
                <div className="mt-6 space-y-3">
                  <Button to="/contact" fullWidth size="sm" icon="arrowRight">
                    Ask About This Program
                  </Button>
                  <Button to="/donate" variant="outline" fullWidth size="sm">
                    Donate
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="relative overflow-hidden bg-ink p-6 text-white">
                <div className="absolute inset-0 pattern-dots opacity-10" />
                <div className="relative">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-300">
                    Related programs
                  </p>
                  <ul className="mt-4 divide-y divide-white/10">
                    {related.map((item) => (
                      <li key={item.slug}>
                        <Link
                          to={`/programs/${item.slug}`}
                          className="group flex items-center justify-between gap-3 py-3 text-sm text-white/65 transition hover:text-brand-300"
                        >
                          <span>{item.shortTitle}</span>
                          <Icon
                            name="arrowRight"
                            className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </aside>
        </Container>
      </section>

      {isFlagship && (
        <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-24">
          <div className="absolute inset-0 pattern-dots opacity-10" />
          <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl" />
          <Container className="relative">
            <Reveal>
              <SectionHeading
                eyebrow="SMART objectives · 12 to 24 months"
                title="Targets that keep the work focused."
                description="These are project objectives and targets, not verified achievements. Progress will be measured and reported only when verified."
                tone="light"
              />
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {program.objectives.map((objective, index) => (
                <Reveal key={objective.target} delay={index * 50} className="h-full">
                  <ObjectiveCard
                    objective={{
                      ...objective,
                      number: String(index + 1).padStart(2, "0"),
                    }}
                  />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection
        eyebrow={isFlagship ? "Support inclusive education" : "Support this program"}
        title={
          isFlagship
            ? "Help a child enroll, stay in school and thrive."
            : "Help this program reach further."
        }
        description="Contact HWR-RW to give, volunteer or partner. Together, we can remove the barriers that keep women and children from their full potential."
        primary={{ label: "Donate", to: "/donate" }}
        secondary={{ label: "Contact HWR-RW", to: "/contact" }}
        tone="orange"
        image={programImages[program.slug] ?? backgrounds.rwandaCommunity}
        imagePosition="center 35%"
      />
    </>
  );
}
