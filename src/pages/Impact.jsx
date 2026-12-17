import Button from "../components/common/Button";
import Container from "../components/common/Container";
import CTASection from "../components/common/CTASection";
import Icon from "../components/common/Icon";
import ImpactCard from "../components/common/ImpactCard";
import ObjectiveCard from "../components/common/ObjectiveCard";
import Reveal from "../components/common/Reveal";
import SectionHeading from "../components/common/SectionHeading";
import PageHero from "../components/layout/PageHero";
import { backgrounds } from "../data/backgrounds";
import {
  impactNote,
  longTermGoals,
  measurementAreas,
  smartObjectives,
} from "../data/impact";
import usePageMeta from "../hooks/usePageMeta";

export default function Impact() {
  usePageMeta({
    title: "Impact",
    description:
      "HWR-RW's long-term impact goals and SMART project objectives for inclusive education, rehabilitation, economic empowerment and disability rights. Targets, not verified results.",
    path: "/impact",
  });

  return (
    <>
      <PageHero
        eyebrow="Impact"
        title="The change we are building toward."
        description="Our long-term goals are ambitious, measurable and rooted in the lives of the women, orphans and children with disabilities we serve."
        breadcrumbs={[{ label: "Impact" }]}
        image={backgrounds.girlsEducation}
        imagePosition="center 35%"
      >
        <div className="relative overflow-hidden border border-brand-400/30 bg-brand-500/10 p-6">
          <Icon name="info" className="h-6 w-6 text-brand-300" />
          <p className="mt-4 text-sm leading-6 text-white/70">{impactNote}</p>
        </div>
      </PageHero>

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Long-term goals · 3–5 years"
              title="Four goals. One vision."
              description="These goals guide our programs and partnerships over the next three to five years."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {longTermGoals.map((goal, index) => (
              <Reveal key={goal.title} delay={index * 70} className="h-full">
                <ImpactCard goal={goal} index={index} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-24">
        <div className="absolute inset-0 pattern-dots opacity-10" />
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl" />
        <Container className="relative">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Flagship SMART objectives · 12 to 24 months"
                title="Specific, measurable targets."
                description="The flagship education project sets clear 12–24 month targets. They are objectives, not verified results."
                tone="light"
              />
            </Reveal>
            <Reveal delay={100}>
              <span className="inline-flex items-center gap-2 border border-brand-400/30 bg-brand-500/10 px-4 py-2.5 text-[9px] font-bold uppercase tracking-[0.16em] text-brand-200">
                <Icon name="info" className="h-3.5 w-3.5" />
                Targets, not achievements
              </span>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {smartObjectives.map((objective, index) => (
              <Reveal key={objective.target} delay={index * 50} className="h-full">
                <ObjectiveCard objective={objective} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <p className="mt-8 max-w-3xl border-t border-white/10 pt-5 text-xs leading-6 text-white/40">
              {impactNote}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Measuring progress"
              title="What we will track."
              description="Progress will be reviewed against the objectives we have set. Results will be published only when verified and authorized."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/programs/education-of-orphans-and-children-with-disabilities" icon="arrowRight">
                View the Flagship Project
              </Button>
              <Button to="/news" variant="outline">
                News &amp; Gallery
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="border border-ink/10 bg-white p-7 shadow-card sm:p-9">
              <ul className="divide-y divide-ink/10">
                {measurementAreas.map((area) => (
                  <li key={area} className="flex items-start gap-3 py-4 first:pt-0 last:pb-0">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                      <Icon name="check" className="h-3 w-3" />
                    </span>
                    <p className="text-sm leading-6 text-ink/65">{area}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-ink/10 bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <Reveal>
              <SectionHeading
                eyebrow="Success stories"
                title="Stories will be shared only when verified."
                description="HWR-RW will not publish testimonials, beneficiary counts or outcomes that have not been measured and authorized. When verified stories are ready, they will appear here."
              />
            </Reveal>
            <Reveal delay={120}>
              <div className="relative overflow-hidden bg-sand p-8 sm:p-10">
                <div className="absolute inset-0 pattern-lines opacity-60" />
                <div className="relative flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
                    <Icon name="shield" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">
                      Our commitment to honest reporting
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-ink/60">
                      Accountability and safeguarding are core values. We will
                      report progress transparently, protect the privacy of the
                      people we serve, and never present targets as achievements.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Fuel the work"
        title="Turn goals into outcomes."
        description="Your support helps HWR-RW move from targets to results — one child, one teacher, one family at a time."
        primary={{ label: "Donate", to: "/donate" }}
        secondary={{ label: "Get Involved", to: "/get-involved" }}
        tone="dark"
        image={backgrounds.communityDevelopment}
        imagePosition="center 40%"
      />
    </>
  );
}
