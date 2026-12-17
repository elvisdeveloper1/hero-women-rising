import { Link } from "react-router-dom";
import founderField from "../assets/images/founder-field.jpg";
import founderPortrait from "../assets/images/founder-portrait.jpg";
import Button from "../components/common/Button";
import Container from "../components/common/Container";
import CTASection from "../components/common/CTASection";
import FlagshipVisual from "../components/common/FlagshipVisual";
import Icon from "../components/common/Icon";
import ImpactCard from "../components/common/ImpactCard";
import ProgramCard from "../components/common/ProgramCard";
import Reveal from "../components/common/Reveal";
import SectionHeading from "../components/common/SectionHeading";
import { longTermGoals } from "../data/impact";
import { backgrounds, launchPhotos } from "../data/backgrounds";
import { launchEvent } from "../data/events";
import { contact, organization } from "../data/organization";
import { flagship, programs } from "../data/programs";
import { useSite } from "../context/SiteContext";
import usePageMeta from "../hooks/usePageMeta";

const focusStrip = [
  "Education for orphaned children",
  "Reproductive health & hygiene",
  "Sewing & Street Business School",
  "Women's leadership mentoring",
  "Mobility & assistive aids",
  "CBHI & community health",
  "Community partnership",
];

const homeTargets = flagship.objectives.slice(0, 4);

export default function Home() {
  const { content, photos } = useSite();
  const heroPhoto = photos[0]?.url || launchPhotos[0];
  const heroPhoto2 = photos[1]?.url || launchPhotos[1];
  const heroPhotoAlt1 = photos[0]?.caption || "HERO WOMEN RISING RWANDA launch photograph";
  const heroPhotoAlt2 = photos[1]?.caption || "HERO WOMEN RISING RWANDA community activity";
  const heroPhotoLabel1 = photos[0]?.label || "HWR-RW launch • Kigali";
  const heroPhotoLabel2 = photos[1]?.label || "Community activity • HWR-RW";

  usePageMeta({
    title: "Rise with her",
    description:
      "HERO WOMEN RISING RWANDA (HWR-RW) is a women-led, women-focused organization in Kigali. Education, dignity and opportunity for women, orphans and children with disabilities.",
    path: "/",
  });

  return (
    <>
      <section className="relative overflow-hidden bg-ink">
        <img
          src={backgrounds.heroLaunch}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/35 to-black/15" />

        <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:py-24">
          <Reveal>
            <span className="eyebrow eyebrow-line text-brand-300">
              {content.home?.eyebrow}
            </span>
            <h1 className="mt-6 font-display text-[2.9rem] font-semibold leading-[0.98] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.7rem]">
              {content.home?.title}
              <span className="block text-brand-300">{content.home?.subtitle}</span>
            </h1>
            <p className="mt-7 max-w-xl text-[15px] leading-7 text-white/80 sm:text-lg sm:leading-8">
              {content.home?.description}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button to="/donate" size="lg" icon="arrowRight">
                Donate
              </Button>
              <Button to="/programs" variant="outlineLight" size="lg">
                Explore Our Work
              </Button>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/20 pt-6">
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/60">
                  Established
                </dt>
                <dd className="mt-1.5 font-display text-sm font-semibold text-white">
                  12 March 2025
                </dd>
              </div>
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/60">
                  Based in
                </dt>
                <dd className="mt-1.5 font-display text-sm font-semibold text-white">
                  Kigali, Rwanda
                </dd>
              </div>
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/60">
                  Led by
                </dt>
                <dd className="mt-1.5 font-display text-sm font-semibold text-white">
                  Women
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={140} className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
            <div className="absolute -inset-4 rounded-t-[16rem] bg-brand-500/10" />
            <div className="absolute -bottom-8 -right-4 hidden h-32 w-32 overflow-hidden rounded-full border-4 border-cream shadow-card sm:block">
              <img
                src={founderPortrait}
                alt="Portrait of Neema Namadamu, founder of Hero Women Rising Rwanda"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[15rem] border-[7px] border-white bg-sand shadow-soft">
              <img
                src={founderField}
                alt="Neema Namadamu, founder of Hero Women Rising Rwanda, standing with crutches in a field of yellow flowers"
                className="h-full w-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <p className="font-display text-xl font-medium italic leading-snug sm:text-2xl">
                  “{organization.founderStatement}”
                </p>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.22em] text-white/65">
                  Neema Namadamu · Founder
                </p>
              </div>
            </div>

            <div className="absolute -left-4 top-8 hidden items-center gap-3 border border-ink/10 bg-cream px-4 py-3 shadow-card sm:flex lg:-left-8">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-white">
                <Icon name="sun" className="h-4 w-4" />
              </span>
              <span className="text-[9px] font-bold uppercase leading-4 tracking-[0.16em] text-ink/55">
                Women-led.
                <br />
                Community-rooted.
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      <div className="overflow-hidden border-y border-white/10 bg-ink py-3.5">
        <div className="flex w-max animate-marquee items-center gap-8 pr-8">
          {[...focusStrip, ...focusStrip].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex shrink-0 items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/55"
              aria-hidden={index >= focusStrip.length}
            >
              <Icon name="sun" className="h-3.5 w-3.5 text-brand-400" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <section className="relative py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow={content.about?.eyebrow}
              title={content.about?.title}
              description={content.about?.intro}
            />
            <div className="mt-8">
              <Button to="/about" variant="outline" icon="arrowRight">
                More About HWR-RW
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120} className="space-y-5">
            <div className="border-l-2 border-brand-500 bg-white p-7 shadow-card sm:p-8">
              <span className="eyebrow text-brand-600">Our vision</span>
              <p className="mt-4 font-display text-xl font-medium leading-relaxed text-ink sm:text-2xl">
                “{content.organization?.vision}”
              </p>
            </div>
            <div className="relative overflow-hidden bg-ink p-7 text-white sm:p-8">
              <div className="absolute inset-0 pattern-dots opacity-10" />
              <div className="relative">
                <span className="eyebrow text-brand-300">Our mission</span>
                <p className="mt-4 text-[15px] leading-7 text-white/70 sm:text-base sm:leading-8">
                  {content.organization?.mission}
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgrounds.communityDevelopment})` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink via-ink/95 to-ink/75"
        />
        <div className="absolute inset-0 pattern-dots opacity-10" />
        <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-brand-500/15 blur-3xl" />
        <Container className="relative grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <span className="eyebrow eyebrow-line text-brand-300">
              Flagship project
            </span>
            <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] sm:text-4xl lg:text-[46px]">
              {flagship.title}
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-7 text-white/65 sm:text-base sm:leading-8">
              {flagship.summary}
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {flagship.deliverables.slice(0, 4).map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 border border-white/10 bg-white/[0.03] p-4"
                >
                  <Icon name={item.icon} className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                  <p className="text-xs font-semibold leading-5 text-white/75">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button to={`/programs/${flagship.slug}`} icon="arrowRight">
                Explore the Flagship
              </Button>
              <Button to="/donate" variant="outlineLight">
                Support Inclusive Education
              </Button>
            </div>
          </Reveal>

          <Reveal delay={140} className="space-y-5">
            <FlagshipVisual className="min-h-[24rem]" />
            <div className="border border-white/10 bg-white/[0.03] p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-300">
                  SMART targets
                </p>
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/35">
                  12–24 months
                </p>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4">
                {homeTargets.map((objective) => (
                  <div key={objective.target} className="border-l border-brand-400/40 pl-3">
                    <p className="font-display text-2xl font-semibold leading-none text-brand-300">
                      {objective.target}
                    </p>
                    <p className="mt-1.5 text-[10px] leading-4 text-white/45">
                      Project target
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-5 border-t border-white/10 pt-3 text-[9px] uppercase tracking-[0.16em] text-white/30">
                Objectives and targets — not verified achievements
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Our programs"
                title="Support that meets women and children where they are."
                description="Beyond the flagship project, HWR-RW works across health, livelihoods, leadership, mobility, community health and advocacy."
              />
            </Reveal>
            <Reveal delay={100}>
              <Button to="/programs" variant="outline" icon="arrowRight">
                View All Programs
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

      <section className="relative overflow-hidden bg-sand py-20 sm:py-24">
        <div className="absolute inset-0 pattern-lines opacity-60" />
        <Container className="relative grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
          <Reveal className="relative mx-auto w-full max-w-md">
            <div className="absolute -left-4 -top-4 h-full w-full border border-brand-500/30" />
            <img
              src={founderPortrait}
              alt="Portrait of Neema Namadamu, founder of Hero Women Rising Rwanda"
              className="relative aspect-[4/5] w-full object-cover shadow-card"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -right-4 hidden bg-brand-500 px-5 py-4 text-white shadow-soft sm:block">
              <p className="font-display text-2xl font-semibold leading-none">BBC</p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white/80">
                100 Women 2023
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <SectionHeading
              eyebrow="Meet our founder"
              title="Neema Namadamu"
              description="A woman who stubbornly refuses to be a victim — and who turned disability into fuel for a lifetime of advocacy."
            />
            <p className="mt-7 font-display text-2xl font-medium italic leading-snug text-ink/80">
              “{organization.founderStatement}”
            </p>
            <div className="prose-brand mt-6 max-w-xl">
              {organization.founderBio.slice(0, 2).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-5 max-w-xl text-sm leading-7 text-ink/55">
              {organization.founderRecognition}
            </p>
            <div className="mt-8">
              <Button to="/founder" variant="dark" icon="arrowRight">
                Read Neema's Story
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our impact goals"
              title="The change we are building toward."
              description="Our long-term goals for the next 3–5 years. These are ambitions and targets, not verified results."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {longTermGoals.map((goal, index) => (
              <Reveal key={goal.title} delay={index * 70} className="h-full">
                <ImpactCard goal={goal} index={index} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={180}>
            <p className="mt-9 text-center text-xs leading-6 text-ink/45">
              Targets and objectives are labeled as such throughout this site.{" "}
              <Link to="/impact" className="link-underline">
                See the SMART objectives
              </Link>
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-ink/10 bg-white py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="News & gallery"
              title={launchEvent.title}
              description={launchEvent.intro}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/news" icon="arrowRight">
                Visit the Gallery
              </Button>
              <Button to="/get-involved" variant="outline">
                Get Involved
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-3 border-l-2 border-brand-500 pl-4">
              <Icon name="info" className="h-4 w-4 shrink-0 text-brand-500" />
              <p className="text-xs leading-5 text-ink/50">
                Approved launch photographs supplied by HERO WOMEN RISING RWANDA.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="grid gap-4 sm:grid-cols-2">
            <figure className="group relative aspect-[4/5] overflow-hidden bg-ink">
              <img
                src={heroPhoto}
                alt={heroPhotoAlt1}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 text-xs font-semibold text-white">
                {heroPhotoLabel1}
              </figcaption>
            </figure>
            <div className="grid gap-4">
              <figure className="group relative aspect-[4/3] overflow-hidden bg-ink">
                <img
                  src={heroPhoto2}
                  alt={heroPhotoAlt2}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-[11px] font-semibold text-white">
                  {heroPhotoLabel2}
                </figcaption>
              </figure>
              <div className="relative overflow-hidden bg-brand-500 p-6 text-white">
                <div className="absolute inset-0 pattern-dots opacity-20" />
                <div className="relative">
                  <Icon name="heart" className="h-6 w-6 text-white/70" />
                  <p className="mt-4 font-display text-lg font-medium leading-snug">
                    A joyful ceremony bringing together board members, local
                    leaders and the community.
                  </p>
                  <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.18em] text-white/60">
                    The Big Opening · Kigali
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <Reveal>
            <span className="eyebrow eyebrow-line text-brand-600">Contact</span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-4xl">
              Let's build this together.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-ink/60">
              Reach out to HWR-RW to support a program, partner with us, or ask
              how you can help.
            </p>
          </Reveal>
          <Reveal delay={100} className="grid gap-3 sm:grid-cols-3 lg:min-w-[34rem]">
            <a
              href={contact.phoneHref}
              className="group border border-ink/10 bg-white p-5 transition hover:border-brand-300 hover:shadow-card"
            >
              <Icon name="phone" className="h-5 w-5 text-brand-500" />
              <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.18em] text-ink/40">
                Call
              </p>
              <p className="mt-1 text-sm font-semibold text-ink group-hover:text-brand-600">
                {contact.phone}
              </p>
            </a>
            <a
              href={contact.emailHref}
              className="group border border-ink/10 bg-white p-5 transition hover:border-brand-300 hover:shadow-card"
            >
              <Icon name="mail" className="h-5 w-5 text-brand-500" />
              <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.18em] text-ink/40">
                Email
              </p>
              <p className="mt-1 break-all text-sm font-semibold text-ink group-hover:text-brand-600">
                {contact.email}
              </p>
            </a>
            <div className="border border-ink/10 bg-white p-5">
              <Icon name="mapPin" className="h-5 w-5 text-brand-500" />
              <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.18em] text-ink/40">
                Location
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                {contact.location}
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection
        eyebrow="Get involved"
        title="Stand with her. Build what comes next."
        description="Your time, partnership or gift can help a child stay in school, a woman access a wheelchair, or a community shift its attitudes about disability."
        primary={{ label: "Donate", to: "/donate" }}
        secondary={{ label: "Get Involved", to: "/get-involved" }}
        tone="orange"
        image={backgrounds.girlsEducation}
        imagePosition="center 35%"
      />
    </>
  );
}
