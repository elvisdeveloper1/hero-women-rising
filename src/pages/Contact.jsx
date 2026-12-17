import Button from "../components/common/Button";
import Container from "../components/common/Container";
import Icon from "../components/common/Icon";
import Reveal from "../components/common/Reveal";
import SectionHeading from "../components/common/SectionHeading";
import ContactForm from "../components/forms/ContactForm";
import PageHero from "../components/layout/PageHero";
import { contact, organization } from "../data/organization";
import usePageMeta from "../hooks/usePageMeta";

export default function Contact() {
  usePageMeta({
    title: "Contact",
    description:
      "Contact HERO WOMEN RISING RWANDA in Kigali. Phone +250 785 255 620, email neema@herowomenrising.org.",
    path: "/contact",
  });

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk."
        description="Reach out to HWR-RW to give, volunteer, partner, ask a question or simply learn more about our work in Rwanda."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Get in touch"
              title="We would be glad to hear from you."
              description="Use the contact details below or send us a message. We welcome questions, ideas and offers of support."
            />

            <div className="mt-9 space-y-3">
              <a
                href={contact.phoneHref}
                className="group flex items-center justify-between gap-4 border border-ink/10 bg-white p-5 shadow-card transition hover:border-brand-300"
              >
                <span className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                    <Icon name="phone" className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">
                      Phone
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-ink group-hover:text-brand-600">
                      {contact.phone}
                    </span>
                  </span>
                </span>
                <Icon name="arrowUpRight" className="h-4 w-4 text-ink/30 group-hover:text-brand-500" />
              </a>

              <a
                href={contact.emailHref}
                className="group flex items-center justify-between gap-4 border border-ink/10 bg-white p-5 shadow-card transition hover:border-brand-300"
              >
                <span className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                    <Icon name="mail" className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">
                      Email
                    </span>
                    <span className="mt-1 block break-all text-sm font-semibold text-ink group-hover:text-brand-600">
                      {contact.email}
                    </span>
                  </span>
                </span>
                <Icon name="arrowUpRight" className="h-4 w-4 text-ink/30 group-hover:text-brand-500" />
              </a>

              <div className="flex items-center gap-4 border border-ink/10 bg-white p-5 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Icon name="mapPin" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">
                    Location
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-ink">
                    {contact.location}
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-8 border border-ink/10 bg-sand p-6">
              <div className="flex items-start gap-3">
                <Icon name="info" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-700">
                    Giving
                  </p>
                  <p className="mt-2 text-sm leading-6 text-ink/60">
                    For donation information, visit the Donate page. Verified
                    account details are still being finalized; please contact us
                    directly to give today.
                  </p>
                  <div className="mt-4">
                    <Button to="/donate" variant="outline" size="sm" icon="arrowRight">
                      Donate
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="border border-ink/10 bg-white p-7 shadow-card sm:p-9">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Icon name="send" className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold text-ink">
                    Send a message
                  </h2>
                  <p className="text-xs text-ink/45">
                    This form opens your email app — no data is sent to a server.
                  </p>
                </div>
              </div>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-ink/10 bg-ink py-12 text-white">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-300">
              <Icon name="mapPin" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/35">
                Based in
              </p>
              <p className="mt-1 font-display text-lg font-semibold">
                {organization.location}
              </p>
              <p className="mt-1 text-xs text-white/45">
                Exact street address not yet published.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={contact.phoneHref} variant="outlineLight" size="sm" icon="phone" iconPosition="left">
              Call HWR-RW
            </Button>
            <Button href={contact.emailHref} variant="white" size="sm" icon="mail" iconPosition="left">
              Email HWR-RW
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
