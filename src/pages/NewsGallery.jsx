import Button from "../components/common/Button";
import Container from "../components/common/Container";
import CTASection from "../components/common/CTASection";
import Icon from "../components/common/Icon";
import { LogoMark } from "../components/common/Logo";
import Reveal from "../components/common/Reveal";
import SectionHeading from "../components/common/SectionHeading";
import PageHero from "../components/layout/PageHero";
import { backgrounds } from "../data/backgrounds";
import { futureNewsNote, launchEvent } from "../data/events";
import { organization } from "../data/organization";
import { useSite } from "../context/SiteContext";
import usePageMeta from "../hooks/usePageMeta";

const futureCategories = [
  {
    title: "Program updates",
    description:
      "Verified updates from the flagship education project and HWR-RW programs.",
    icon: "book",
  },
  {
    title: "Community stories",
    description:
      "Stories from beneficiaries and communities, published only with consent and authorization.",
    icon: "users",
  },
  {
    title: "Events & gatherings",
    description:
      "Confirmed HWR-RW events, community meetings and future celebrations.",
    icon: "calendar",
  },
];

export default function NewsGallery() {
  const { content, photos } = useSite();

  usePageMeta({
    title: "News & Gallery",
    description:
      "The Big Opening of Hero Women Rising Rwanda in Kigali, CBHI distribution to beneficiaries, and launch gallery placeholders.",
    path: "/news",
  });

  return (
    <>
      <PageHero
        eyebrow="News & gallery"
        title="The Big Opening of Hero Women Rising Rwanda."
        description={launchEvent.intro}
        breadcrumbs={[{ label: "News & Gallery" }]}
        image={backgrounds.rwandaCommunity}
        imagePosition="center 40%"
      >
        <div className="relative overflow-hidden border border-white/10 bg-white/[0.04] p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500/15 text-brand-300">
              <Icon name="calendar" className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/40">
                Event
              </p>
              <p className="text-sm font-semibold text-white">Official launch</p>
            </div>
          </div>
          <dl className="mt-5 space-y-3 border-t border-white/10 pt-4">
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/35">
                Location
              </dt>
              <dd className="mt-1 text-sm text-white/70">{launchEvent.location}</dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/35">
                Host
              </dt>
              <dd className="mt-1 text-sm text-white/70">{organization.name}</dd>
            </div>
          </dl>
        </div>
      </PageHero>

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Launch highlights"
              title="A joyful beginning, shared with the community."
              description="Board members, local leaders, women, children and supporters came together to mark the official opening of HWR-RW."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {launchEvent.highlights.map((highlight, index) => (
              <Reveal key={highlight.title} delay={index * 70} className="h-full">
                <article className="flex h-full items-start gap-4 border border-ink/10 bg-white p-6 transition hover:border-brand-200 hover:shadow-card sm:p-7">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                    <Icon name={highlight.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink">
                      {highlight.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-ink/60">
                      {highlight.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-ink/10 bg-white py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow={content.gallery?.eyebrow}
                title={content.gallery?.title}
                description={content.gallery?.description}
              />
            </Reveal>
            <Reveal delay={100}>
              <Button to="/contact" variant="outline" icon="arrowRight">
                Share Launch Photos
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo, index) => (
              <Reveal
                key={photo.id || photo.label}
                delay={index * 60}
                className={index === 0 ? "sm:col-span-2" : ""}
              >
                <figure
                  className={`group relative overflow-hidden bg-ink ${
                    index === 0 ? "aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                    <span className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white/75">
                      <LogoMark className="h-5 w-5 shrink-0" />
                      HWR-RW launch
                    </span>
                    <p className="mt-3 font-display text-lg font-semibold leading-snug">
                      {photo.label}
                    </p>
                    <p className="mt-2 max-w-2xl text-xs leading-5 text-white/65">
                      {photo.caption}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Newsroom"
              title="A structure ready for confirmed news."
              description={futureNewsNote}
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {futureCategories.map((category, index) => (
              <Reveal key={category.title} delay={index * 70} className="h-full">
                <article className="flex h-full flex-col border border-dashed border-ink/20 bg-cream p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-600">
                    <Icon name={category.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-semibold text-ink">
                    {category.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-ink/55">
                    {category.description}
                  </p>
                  <span className="mt-5 inline-flex w-fit items-center gap-2 border border-ink/15 bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-ink/40">
                    To be published
                  </span>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-10 flex flex-col items-start justify-between gap-5 border border-ink/10 bg-ink p-7 text-white sm:flex-row sm:items-center sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-300">
                  <Icon name="mail" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">Get updates first.</h3>
                  <p className="mt-1 text-sm leading-6 text-white/55">
                    Contact HWR-RW to join the mailing list for confirmed news and events.
                  </p>
                </div>
              </div>
              <Button to="/contact" variant="white" size="sm" icon="arrowRight">
                Contact Us
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection
        eyebrow="Be part of the story"
        title="The next chapter is still being written."
        description="Support the programs behind the headlines. Give, volunteer or partner with HWR-RW."
        primary={{ label: "Donate", to: "/donate" }}
        secondary={{ label: "Get Involved", to: "/get-involved" }}
        tone="orange"
        image={backgrounds.communityDevelopment}
        imagePosition="center 35%"
      />
    </>
  );
}
