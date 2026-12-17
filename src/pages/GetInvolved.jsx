import Button from "../components/common/Button";
import Container from "../components/common/Container";
import CTASection from "../components/common/CTASection";
import Icon from "../components/common/Icon";
import Reveal from "../components/common/Reveal";
import SectionHeading from "../components/common/SectionHeading";
import PageHero from "../components/layout/PageHero";
import { backgrounds } from "../data/backgrounds";
import { contact, organization } from "../data/organization";
import { flagship } from "../data/programs";
import usePageMeta from "../hooks/usePageMeta";

const actions = [
  {
    title: "Donate",
    icon: "gift",
    description:
      "Give to support inclusive education, vocational training, mentoring, mobility and assistive devices, and community health support.",
    cta: { label: "Visit the Donate Page", to: "/donate" },
    featured: true,
  },
  {
    title: "Volunteer",
    icon: "hands",
    description:
      "Offer your time and skills. Tell us how you would like to help and HWR-RW will follow up with next steps.",
    cta: { label: "Start a Conversation", to: "/contact" },
  },
  {
    title: "Partner with HWR-RW",
    icon: "users",
    description:
      "If your organization shares our values, contact us to explore a partnership around education, disability inclusion or community health.",
    cta: { label: "Discuss a Partnership", to: "/contact" },
  },
  {
    title: "Fundraising",
    icon: "megaphone",
    description:
      "If you would like to organize a fundraising activity for HWR-RW, contact us to discuss how we can support you.",
    cta: { label: "Plan a Fundraiser", to: "/contact" },
  },
  {
    title: "Support inclusive education",
    icon: "book",
    description:
      "Help provide school fees, uniforms, accessible learning materials, teacher training and assistive support for orphans and children with disabilities.",
    cta: { label: "Explore the Flagship", to: `/programs/${flagship.slug}` },
  },
];

const opportunities = [
  {
    title: "Volunteer opportunities",
    icon: "hands",
    description:
      "Share your time and skills with HWR-RW's programs and activities in Kigali.",
    fields: [
      { label: "Open roles", value: "To be confirmed" },
      { label: "Time commitment", value: "To be confirmed" },
      { label: "Location", value: "Kigali, Rwanda" },
    ],
    cta: { label: "Offer to Volunteer", to: "/contact" },
  },
  {
    title: "Internships",
    icon: "graduation",
    description:
      "Gain hands-on experience while contributing to disability inclusion and community programs.",
    fields: [
      { label: "Focus areas", value: "To be confirmed" },
      { label: "Eligibility", value: "To be confirmed" },
      { label: "Duration", value: "To be confirmed" },
    ],
    cta: { label: "Ask About Internships", to: "/contact" },
  },
  {
    title: "Partnership criteria",
    icon: "users",
    description:
      "Explore a values-aligned partnership around education, disability inclusion or community health.",
    fields: [
      { label: "Who can partner", value: "To be confirmed" },
      { label: "Partnership focus", value: "To be confirmed" },
      { label: "How to start", value: "Contact HWR-RW" },
    ],
    cta: { label: "Discuss a Partnership", to: "/contact" },
  },
];

export default function GetInvolved() {
  usePageMeta({
    title: "Get Involved",
    description:
      "Donate, volunteer, partner, fundraise or support inclusive education with HERO WOMEN RISING RWANDA in Kigali.",
    path: "/get-involved",
  });

  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title="There is a place for you in this work."
        description="Whether you give, volunteer, partner, fundraise or simply share our mission, you can help remove a barrier for a woman or child in Rwanda."
        breadcrumbs={[{ label: "Get Involved" }]}
        image={backgrounds.womenEmpowerment}
        imagePosition="center 35%"
      />

      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            {actions.map((action, index) => (
              <Reveal
                key={action.title}
                delay={index * 60}
                className={action.featured ? "lg:col-span-2" : ""}
              >
                <article
                  className={`group relative flex h-full flex-col overflow-hidden border p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-card sm:p-9 ${
                    action.featured
                      ? "border-brand-200 bg-brand-50 lg:flex-row lg:items-center lg:justify-between lg:gap-10"
                      : "border-ink/10 bg-white hover:border-brand-200"
                  }`}
                >
                  {action.featured && (
                    <div className="absolute right-0 top-0 h-40 w-40 translate-x-12 -translate-y-12 rounded-full bg-brand-200/50 blur-2xl" />
                  )}
                  <div className="relative flex items-start gap-5">
                    <span
                      className={`flex shrink-0 items-center justify-center rounded-full ${
                        action.featured
                          ? "h-14 w-14 bg-brand-500 text-white"
                          : "h-11 w-11 bg-brand-50 text-brand-600"
                      }`}
                    >
                      <Icon name={action.icon} className={action.featured ? "h-6 w-6" : "h-5 w-5"} />
                    </span>
                    <div>
                      <h2
                        className={`font-display font-semibold leading-snug text-ink ${
                          action.featured ? "text-2xl sm:text-3xl" : "text-lg"
                        }`}
                      >
                        {action.title}
                      </h2>
                      <p
                        className={`mt-3 leading-7 text-ink/60 ${
                          action.featured ? "max-w-2xl text-[15px]" : "text-sm"
                        }`}
                      >
                        {action.description}
                      </p>
                    </div>
                  </div>
                  <div className="relative mt-6 shrink-0 lg:mt-0">
                    <Button
                      to={action.cta.to}
                      variant={action.featured ? "primary" : "outline"}
                      size={action.featured ? "md" : "sm"}
                      icon="arrowRight"
                    >
                      {action.cta.label}
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-8 flex items-start gap-4 border border-dashed border-brand-300 bg-brand-50 p-6">
              <Icon name="info" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-700">
                  A note on volunteer, internship and partnership details
                </p>
                <p className="mt-2 text-sm leading-6 text-brand-900/65">
                  HWR-RW is finalizing its volunteer roles, internship
                  opportunities and partnership criteria. The cards below show
                  where confirmed information will go; they do not yet represent
                  published requirements or commitments.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-ink/10 bg-sand py-20 sm:py-24">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow="Opportunities"
                title="Volunteer, intern or partner with HWR-RW."
                description="Opportunity details and selection criteria are being finalized. The cards below are editable placeholders for confirmed information."
              />
              <span className="inline-flex w-fit items-center gap-2 border border-dashed border-brand-300 bg-white px-3 py-2 text-[9px] font-bold uppercase tracking-[0.14em] text-brand-600">
                <Icon name="info" className="h-3.5 w-3.5" />
                Editable placeholders
              </span>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {opportunities.map((item, index) => (
              <Reveal key={item.title} delay={index * 70} className="h-full">
                <article className="flex h-full flex-col border border-dashed border-ink/20 bg-white p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <span className="border border-brand-200 bg-brand-50 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-brand-600">
                      Details pending
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink/55">
                    {item.description}
                  </p>
                  <dl className="mt-5 flex-1 divide-y divide-dashed divide-ink/15">
                    {item.fields.map((field) => (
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
                  <div className="mt-6">
                    <Button to={item.cta.to} variant="outline" size="sm" icon="arrowRight">
                      {item.cta.label}
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-8 flex items-start gap-4 border border-ink/10 bg-white p-6">
              <Icon name="info" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
                  For the organization
                </p>
                <p className="mt-2 text-sm leading-6 text-ink/55">
                  Replace each “To be confirmed” value with a confirmed role,
                  eligibility requirement, time commitment or partnership
                  criterion, then remove this development note.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-ink/10 bg-white py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Start with a conversation"
              title="Tell us how you would like to help."
              description="Reach out directly to HWR-RW. We welcome questions, ideas and offers of support."
            />
          </Reveal>

          <Reveal delay={120} className="space-y-3">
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

            <div className="flex items-center gap-4 border border-ink/10 bg-cream p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-600">
                <Icon name="mapPin" className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">
                  Location
                </span>
                <span className="mt-1 block text-sm font-semibold text-ink">
                  {organization.location}
                </span>
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection
        eyebrow="Give today"
        title="Your support becomes someone's next opportunity."
        description="Donation options and contact details are available on the Donate page."
        primary={{ label: "Donate", to: "/donate" }}
        secondary={{ label: "Contact HWR-RW", to: "/contact" }}
        tone="orange"
        image={backgrounds.womenEntrepreneurship}
        imagePosition="center 35%"
      />
    </>
  );
}
