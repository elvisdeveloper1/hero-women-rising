import Button from "../components/common/Button";
import Container from "../components/common/Container";
import CTASection from "../components/common/CTASection";
import Icon from "../components/common/Icon";
import Reveal from "../components/common/Reveal";
import SectionHeading from "../components/common/SectionHeading";
import PageHero from "../components/layout/PageHero";
import { backgrounds } from "../data/backgrounds";
import { contact, organization } from "../data/organization";
import usePageMeta from "../hooks/usePageMeta";
import DonationIntentForm from "../components/forms/DonationIntentForm";

const givingAreas = [
  {
    title: "Inclusive education",
    icon: "book",
    description:
      "School fees, uniforms, accessible learning materials and teacher training for orphans and children with disabilities.",
  },
  {
    title: "Mobility & assistive devices",
    icon: "accessibility",
    description:
      "Wheelchairs, crutches, canes, walkers, toilet risers and other aids that help women with disabilities participate fully.",
  },
  {
    title: "Livelihoods",
    icon: "scissors",
    description:
      "Sewing training and Street Business School entrepreneurial training for women, girls, youth with disabilities and caregivers.",
  },
  {
    title: "Community health",
    icon: "health",
    description:
      "Support for access to Community-Based Health Insurance (CBHI)/Mutuelle de Sante and rehabilitation services.",
  },
];

const donationMethods = [
  {
    title: "Bank transfer",
    icon: "bank",
    description:
      "Official HWR-RW bank details will be published here once verified.",
    fields: [
      { label: "Account name", value: "To be added" },
      { label: "Bank name", value: "To be added" },
      { label: "Account number", value: "To be added" },
      { label: "SWIFT / BIC", value: "To be added" },
    ],
    note: "Editable placeholder — replace with verified bank details.",
  },
  {
    title: "Mobile money",
    icon: "phone",
    description:
      "Official HWR-RW mobile money details will be published here once verified.",
    fields: [
      { label: "Provider", value: "To be added" },
      { label: "Mobile money number", value: "To be added" },
      { label: "Account name", value: "To be added" },
    ],
    note: "Editable placeholder — replace with verified mobile money details.",
  },
  {
    title: "Online giving",
    icon: "globe",
    description:
      "This card is ready for a verified online giving provider and payment API.",
    fields: [
      { label: "Payment provider", value: "To be integrated" },
      { label: "Giving link / checkout", value: "To be integrated" },
      { label: "Recurring gifts", value: "To be confirmed" },
    ],
    note: "Ready for payment API integration when the provider is confirmed.",
  },
];

export default function Donate() {
  usePageMeta({
    title: "Donate",
    description:
      "Support HERO WOMEN RISING RWANDA by bank transfer, mobile money or online giving. Verified donation details are being finalized; contact HWR-RW to give today.",
    path: "/donate",
  });

  return (
    <>
      <PageHero
        eyebrow="Donate"
        title="Your gift removes barriers."
        description="Every contribution helps HWR-RW provide education, mobility, mentoring and health support to women, orphans and children with disabilities in Rwanda."
        breadcrumbs={[{ label: "Donate" }]}
        image={backgrounds.womenEntrepreneurship}
        imagePosition="center 35%"
      >
        <div className="relative overflow-hidden border border-brand-400/30 bg-brand-500/10 p-6">
          <Icon name="info" className="h-6 w-6 text-brand-300" />
          <p className="mt-4 text-sm leading-6 text-white/70">
            Bank account, mobile money and online giving details are being
            finalized. For now, please contact HWR-RW directly to give using
            official details.
          </p>
          <div className="mt-5 flex flex-col gap-2 text-sm">
            <a
              href={contact.phoneHref}
              className="flex items-center gap-2 font-semibold text-white transition hover:text-brand-300"
            >
              <Icon name="phone" className="h-4 w-4 text-brand-300" />
              {contact.phone}
            </a>
            <a
              href={contact.emailHref}
              className="flex items-center gap-2 break-all font-semibold text-white transition hover:text-brand-300"
            >
              <Icon name="mail" className="h-4 w-4 shrink-0 text-brand-300" />
              {contact.email}
            </a>
          </div>
        </div>
      </PageHero>

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Where your gift goes"
              title="Support that reaches the person, not just the program."
              description="Gifts support the practical, connected needs that help a child learn, a woman move freely and a family build a livelihood."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {givingAreas.map((area, index) => (
              <Reveal key={area.title} delay={index * 60} className="h-full">
                <article className="group flex h-full flex-col border border-ink/10 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors duration-500 group-hover:bg-brand-500 group-hover:text-white">
                    <Icon name={area.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-semibold leading-snug text-ink">
                    {area.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-ink/60">
                    {area.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-ink/10 bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="How to give today"
                title="Talk to us directly."
                description="Until verified payment details are published, HWR-RW will share the correct, official giving information with you directly."
              />
              <div className="mt-8 space-y-3">
                <a
                  href={contact.phoneHref}
                  className="group flex items-center justify-between gap-4 border border-ink/10 bg-cream p-5 transition hover:border-brand-300 hover:shadow-card"
                >
                  <span className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-600">
                      <Icon name="phone" className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">
                        Call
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
                  className="group flex items-center justify-between gap-4 border border-ink/10 bg-cream p-5 transition hover:border-brand-300 hover:shadow-card"
                >
                  <span className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-600">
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
              </div>
              <div className="mt-8">
                <Button to="/contact" icon="arrowRight">
                  Contact HWR-RW About Giving
                </Button>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative h-full overflow-hidden bg-ink p-7 text-white sm:p-9">
                <div className="absolute inset-0 pattern-dots opacity-10" />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 border border-brand-400/30 bg-brand-500/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-brand-200">
                    <Icon name="shield" className="h-3.5 w-3.5" />
                    Give safely
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold leading-snug">
                    Only use official HWR-RW giving details.
                  </h3>
                  <ul className="mt-6 space-y-4">
                    {[
                      "Verified bank, mobile money and online giving details will be published on this page.",
                      "If you are unsure, contact HWR-RW directly before sending money.",
                      "This development version does not invent account numbers or payment links.",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-300">
                          <Icon name="check" className="h-3 w-3" />
                        </span>
                        <p className="text-sm leading-6 text-white/60">{item}</p>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 border-t border-white/10 pt-5">
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-brand-300">
                      Payments API
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/55">
                      An online giving provider and payment API will be connected
                      later. The donation page is structured to receive those
                      details when they are ready.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-16">
            <Reveal>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <SectionHeading
                  eyebrow="Donation methods"
                  title="Bank transfer, mobile money or online giving."
                  description="Verified details will replace the editable placeholders below before launch. The structure is ready for the organization's official information and payment API."
                />
                <span className="inline-flex w-fit items-center gap-2 border border-dashed border-brand-300 bg-brand-50 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.14em] text-brand-600">
                  <Icon name="info" className="h-3.5 w-3.5" />
                  Editable placeholders
                </span>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {donationMethods.map((method, index) => (
                <Reveal key={method.title} delay={index * 70} className="h-full">
                  <article className="flex h-full flex-col border border-ink/10 bg-cream p-7">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm">
                        <Icon name={method.icon} className="h-5 w-5" />
                      </span>
                      <span className="border border-brand-200 bg-brand-50 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-brand-600">
                        Details pending
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                      {method.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-ink/50">
                      {method.description}
                    </p>
                    <dl className="mt-5 flex-1 divide-y divide-dashed divide-ink/15">
                      {method.fields.map((field) => (
                        <div
                          key={field.label}
                          className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0"
                        >
                          <dt className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink/35">
                            {field.label}
                          </dt>
                          <dd className="text-right text-xs font-semibold italic text-brand-600/60">
                            {field.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-5 border-t border-ink/10 pt-3 text-[10px] leading-5 text-ink/40">
                      {method.note}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <div className="mt-8 flex items-start gap-4 border border-dashed border-brand-300 bg-brand-50 p-6">
                <Icon name="info" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-700">
                    Payment integration note
                  </p>
                  <p className="mt-2 text-sm leading-6 text-brand-900/65">
                    The online giving card is ready for a verified payment
                    provider and API. Until the integration is connected and
                    tested, please use the contact details above to give. No bank
                    account, mobile money number or payment link has been
                    invented on this page.
                  </p>
                  <p className="mt-3 text-[11px] leading-5 text-brand-900/50">
                    For the organization: replace every “To be added”, “To be
                    integrated” and “To be confirmed” value with verified
                    information, then remove this development note.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Record your donation"
              title="Let admin know you gave."
              description="After making a donation using official details, you can record it here so the admin team can track and confirm it."
            />
          </Reveal>
          <div className="mt-10 max-w-2xl border border-ink/10 bg-white p-7 shadow-card sm:p-9">
            <DonationIntentForm />
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Questions about giving?"
        title="We would be glad to hear from you."
        description={`Contact ${organization.name} at ${organization.phone} or ${organization.email}.`}
        primary={{ label: "Contact HWR-RW", to: "/contact" }}
        secondary={{ label: "Explore Programs", to: "/programs" }}
        tone="dark"
      />
    </>
  );
}
