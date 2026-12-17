import founderField from "../assets/images/founder-field.jpg";
import founderPortrait from "../assets/images/founder-portrait.jpg";
import founderSpeaking from "../assets/images/founder-speaking.jpg";
import Button from "../components/common/Button";
import Container from "../components/common/Container";
import CTASection from "../components/common/CTASection";
import Icon from "../components/common/Icon";
import Reveal from "../components/common/Reveal";
import SectionHeading from "../components/common/SectionHeading";
import PageHero from "../components/layout/PageHero";
import { backgrounds } from "../data/backgrounds";
import { organization } from "../data/organization";
import usePageMeta from "../hooks/usePageMeta";

export default function Founder() {
  usePageMeta({
    title: "Our Founder — Neema Namadamu",
    description:
      "Meet Neema Namadamu, founder of HERO WOMEN RISING RWANDA. A disability rights advocate named among the BBC 100 Most Inspiring and Influential Women in the World for 2023.",
    path: "/founder",
  });

  return (
    <>
      <PageHero
        eyebrow="Our founder"
        title="Meet Our Founder — Neema Namadamu"
        description="A woman who stubbornly refuses to be a victim; a remarkable human described as having “the resilience of a warrior and the natural beauty of a wildflower.”"
        breadcrumbs={[{ label: "Our Founder" }]}
        image={backgrounds.womenLeadership}
        imagePosition="center 30%"
      >
        <div className="relative overflow-hidden border border-white/10 bg-white/[0.04] p-6 sm:p-7">
          <Icon name="star" className="h-6 w-6 text-brand-400" />
          <p className="mt-4 font-display text-xl font-medium italic leading-snug text-white">
            “{organization.founderStatement}”
          </p>
          <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
            <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/45">
              Founder statement
            </span>
            <span className="inline-flex items-center gap-2 border border-brand-400/30 bg-brand-500/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-brand-200">
              BBC 100 Women 2023
            </span>
          </div>
        </div>
      </PageHero>

      <section className="py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16">
          <Reveal className="relative mx-auto w-full max-w-md">
            <div className="absolute -left-4 -top-4 h-full w-full border border-brand-500/30" />
            <img
              src={founderPortrait}
              alt="Portrait of Neema Namadamu wearing a patterned dress and a cream headwrap"
              className="relative aspect-[4/5] w-full object-cover shadow-card"
              loading="eager"
            />
            <div className="absolute -bottom-5 left-5 right-5 bg-ink px-5 py-4 text-white shadow-soft">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-brand-300">
                Founder
              </p>
              <p className="mt-1 font-display text-lg font-semibold">Neema Namadamu</p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <SectionHeading
              eyebrow="Her story"
              title="A voice for the voiceless."
            />
            <div className="prose-brand mt-7 max-w-2xl">
              {organization.founderBio.slice(0, 2).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-7 border-l-2 border-brand-500 pl-5 font-display text-2xl font-medium italic leading-snug text-ink/80">
              “{organization.founderStatement}”
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/programs" icon="arrowRight">
                Explore the Work She Leads
              </Button>
              <Button to="/about" variant="outline">
                About HWR-RW
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-brand-500 py-20 text-white sm:py-24">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-white/15" />
        <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full border border-white/10" />
        <Container className="relative">
          <Reveal className="mx-auto max-w-4xl text-center">
            <span className="eyebrow justify-center text-white/70">In her own words</span>
            <blockquote className="mt-7">
              <Icon name="star" className="mx-auto mb-6 h-8 w-8 text-white/50" />
              <p className="font-display text-2xl font-medium leading-[1.35] tracking-[-0.01em] sm:text-3xl lg:text-[38px]">
                “{organization.founderQuote}”
              </p>
              <footer className="mt-8 text-[10px] font-bold uppercase tracking-[0.22em] text-white/65">
                Neema Namadamu · Founder, HERO WOMEN RISING RWANDA
              </footer>
            </blockquote>
          </Reveal>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-sand py-20 sm:py-24">
        <div className="absolute inset-0 pattern-lines opacity-60" />
        <Container className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Disability & resilience"
              title="Her disability did not kill her dreams. It fueled them."
            />
            <div className="prose-brand mt-7 max-w-xl">
              {organization.founderStory.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>
                Instead of accepting the script written for her, Neema used her
                voice, her education and her determination to advocate for
                children and women with disabilities.
              </p>
            </div>
            <div className="mt-8 flex items-start gap-3 border-l-2 border-brand-500 pl-4">
              <Icon name="sun" className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
              <p className="text-sm leading-6 text-ink/60">
                Today, her story is a reminder that disability is not a curse —
                and that a child written off by society can become a leader.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="relative mx-auto w-full max-w-md">
            <img
              src={founderField}
              alt="Neema Namadamu standing with crutches in a field of yellow flowers"
              className="aspect-[4/5] w-full object-cover shadow-card"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -left-4 bg-white px-5 py-4 shadow-soft">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-brand-600">
                Born in Itombwe
              </p>
              <p className="mt-1 text-xs font-semibold text-ink/60">
                Eastern Democratic Republic of Congo
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <img
              src={founderSpeaking}
              alt="Neema Namadamu speaking into a microphone at a public event"
              className="aspect-[4/3] w-full object-cover shadow-card"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={120} className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Recognition"
              title="Among the BBC 100 Women of 2023."
            />
            <p className="mt-6 text-[15px] leading-7 text-ink/65 sm:text-base sm:leading-8">
              {organization.founderRecognition}
            </p>
            <p className="mt-4 text-[15px] leading-7 text-ink/65 sm:text-base sm:leading-8">
              The recognition honors her lifelong advocacy for women's rights and
              disability rights — and the movement she continues to build.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 border border-brand-200 bg-brand-50 px-5 py-4">
              <span className="font-display text-3xl font-semibold text-brand-600">BBC</span>
              <span className="text-[10px] font-bold uppercase leading-4 tracking-[0.16em] text-brand-800/70">
                100 Most Inspiring
                <br />
                &amp; Influential Women
                <br />
                2023
              </span>
            </div>
            <div className="mt-10 border-l-2 border-brand-500 pl-5">
              <p className="font-display text-2xl font-medium italic leading-snug text-ink/80">
                “{organization.founderClosing}”
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection
        eyebrow="Carry the work forward"
        title="Neema's story is the story of the women HWR-RW serves."
        description="Support inclusive education, mobility, mentorship and dignity for women, orphans and children with disabilities in Rwanda."
        primary={{ label: "Donate", to: "/donate" }}
        secondary={{ label: "Get Involved", to: "/get-involved" }}
        tone="dark"
        image={backgrounds.womenEmpowerment}
        imagePosition="center 40%"
      />
    </>
  );
}
