import Button from "../components/common/Button";
import Container from "../components/common/Container";
import CTASection from "../components/common/CTASection";
import Icon from "../components/common/Icon";
import { LogoMark } from "../components/common/Logo";
import Reveal from "../components/common/Reveal";
import SectionHeading from "../components/common/SectionHeading";
import ValueCard from "../components/common/ValueCard";
import PageHero from "../components/layout/PageHero";
import { backgrounds } from "../data/backgrounds";
import { organization } from "../data/organization";
import { useSite } from "../context/SiteContext";
import usePageMeta from "../hooks/usePageMeta";

export default function AboutUs() {
  const { content } = useSite();

  usePageMeta({
    title: "About Us",
    description:
      "Who we are: HERO WOMEN RISING RWANDA is a non-profit, women-led and women-focused organization established on 12th March 2025 in Kigali, Rwanda.",
    path: "/about",
  });

  return (
    <>
      <PageHero
        eyebrow={content.about?.eyebrow}
        title="Who we are"
        description={content.about?.description}
        breadcrumbs={[{ label: "About Us" }]}
        image={backgrounds.communityDevelopment}
        imagePosition="center 40%"
      />

      <section className="py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Our identity"
              title={content.about?.title}
            />
            <div className="prose-brand mt-7 max-w-2xl">
              <p>{content.about?.intro}</p>
              <p>
                HWR-RW is a non-profit organization. Our work is guided by the
                belief that women are empowered with the insight and capacity to
                contribute to society according to their own inspiration.
              </p>
              <p>
                We work with orphans, children with disabilities, women with
                disabilities (WWDs), adolescent girls, caregivers and women
                leaders — removing barriers and creating pathways to education,
                dignity and independence.
              </p>
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button to="/programs" icon="arrowRight">
                Explore Our Programs
              </Button>
              <Button to="/founder" variant="outline">
                Meet Our Founder
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative overflow-hidden bg-ink p-7 text-white shadow-soft sm:p-9">
              <div className="absolute inset-0 pattern-dots opacity-10" />
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <LogoMark className="h-14 w-14" />
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40">
                    Organization profile
                  </span>
                </div>
                <dl className="mt-8 divide-y divide-white/10">
                  {organization.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <dt className="text-[9px] font-bold uppercase tracking-[0.18em] text-brand-300/80">
                        {fact.label}
                      </dt>
                      <dd className="text-sm font-medium text-white/80 sm:text-right">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-ink/10 bg-white py-20 sm:py-24">
        <Container className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="h-full border-l-2 border-brand-500 bg-cream p-8 sm:p-10">
              <span className="eyebrow text-brand-600">Our vision</span>
              <p className="mt-5 font-display text-2xl font-medium leading-relaxed text-ink sm:text-[28px] sm:leading-[1.4]">
                “{content.organization?.vision}”
              </p>
            </article>
          </Reveal>
          <Reveal delay={120}>
            <article className="relative h-full overflow-hidden bg-ink p-8 text-white sm:p-10">
              <div className="absolute inset-0 pattern-dots opacity-10" />
              <div className="relative">
                <span className="eyebrow text-brand-300">Our mission</span>
                <p className="mt-5 text-[15px] leading-7 text-white/70 sm:text-base sm:leading-8">
                  {content.organization?.mission}
                </p>
              </div>
            </article>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Values & guiding principles"
              title="How we work matters as much as what we do."
              description="Five principles guide HWR-RW's planning, governance, program design and relationships with the communities we serve."
            />
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {organization.values.map((value, index) => (
              <Reveal key={value.title} delay={index * 60}>
                <ValueCard value={value} index={index} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-sand py-20 sm:py-24">
        <div className="absolute inset-0 pattern-lines opacity-60" />
        <Container className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <SectionHeading
              eyebrow="Legal status & governance"
              title="Accountable by design."
              description="HWR-RW operates under a constitution and the laws governing non-governmental organisations in Rwanda."
            />
            <div className="mt-8 flex items-start gap-3 border-l-2 border-brand-500 pl-4">
              <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
              <p className="text-sm leading-6 text-ink/60">
                Strict child protection policies and transparent financial
                reporting protect vulnerable children and build donor trust.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="space-y-5">
            <article className="border border-ink/10 bg-white p-7 shadow-card sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Icon name="book" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    Legal status
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-ink/60">
                    {organization.legal}
                  </p>
                </div>
              </div>
            </article>

            <article className="border border-ink/10 bg-white p-7 shadow-card sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Icon name="users" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    Governance
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-ink/60">
                    {organization.governance}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </Container>
      </section>

      <CTASection
        eyebrow="Work with us"
        title="A community of people building a fairer future."
        description="Whether you are a local leader, teacher, caregiver, partner or supporter, there is a place for you in this work."
        primary={{ label: "Contact HWR-RW", to: "/contact" }}
        secondary={{ label: "Get Involved", to: "/get-involved" }}
        tone="dark"
        image={backgrounds.womenLeadership}
        imagePosition="center 35%"
      />
    </>
  );
}
