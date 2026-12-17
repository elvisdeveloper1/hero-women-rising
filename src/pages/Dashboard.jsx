import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import Container from "../components/common/Container";
import Icon from "../components/common/Icon";
import FormField from "../components/auth/FormField";
import ContactForm from "../components/forms/ContactForm";
import { useAuth } from "../context/AuthContext";
import { organization } from "../data/organization";
import usePageMeta from "../hooks/usePageMeta";

const sections = [
  { id: "home", label: "Home", icon: "home" },
  { id: "general", label: "General Information", icon: "user" },
  { id: "recurring", label: "Recurring Payments", icon: "heart" },
  { id: "history", label: "Payment History", icon: "calendar" },
  { id: "reallocation", label: "Donation Reallocation", icon: "send" },
  { id: "fundraising", label: "Fundraising Pages", icon: "megaphone" },
  { id: "help", label: "Help", icon: "info" },
  { id: "support", label: "Support Center", icon: "shield" },
  { id: "contact", label: "Contact Support", icon: "mail" },
];

const programs = [
  {
    title: "Inclusive Education",
    description: "School fees, learning materials and inclusive classroom support.",
    icon: "book",
  },
  {
    title: "Vocational Training",
    description: "Skills training and enterprise support for women and youth.",
    icon: "scissors",
  },
  {
    title: "Health & Rehabilitation",
    description: "Physiotherapy, mobility aids and community health support.",
    icon: "health",
  },
  {
    title: "Disability Inclusion & Rights",
    description: "Awareness, advocacy and community inclusion work.",
    icon: "accessibility",
  },
];

function formatDate(value) {
  if (!value) return "Not available";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function initials(name = "") {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "HM"
  );
}

function mailto(subject, lines = []) {
  const body = lines.filter(Boolean).join("\n");
  return `mailto:${organization.email}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;
}

function SectionHeader({ eyebrow, title, description }) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/55">{description}</p>
      )}
    </div>
  );
}

function Panel({ icon, title, description, children, action }) {
  return (
    <section className="border border-ink/10 bg-white p-6 shadow-card sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          {icon && (
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <Icon name={icon} className="h-5 w-5" />
            </span>
          )}
          <div>
            <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
            {description && (
              <p className="mt-1 text-sm leading-6 text-ink/50">{description}</p>
            )}
          </div>
        </div>
        {action}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function EmptyState({ icon = "info", title, description, action }) {
  return (
    <div className="border border-dashed border-ink/15 bg-cream/60 px-6 py-10 text-center">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <p className="mt-4 font-display text-base font-semibold text-ink">{title}</p>
      {description && (
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink/50">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

function PendingBanner({ children }) {
  return (
    <div className="flex items-start gap-3 border border-brand-200 bg-brand-50 p-4">
      <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
      <p className="text-sm leading-6 text-brand-800">{children}</p>
    </div>
  );
}

function Stat({ label, value, note }) {
  return (
    <div className="border border-ink/10 bg-white p-5">
      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">
        {label}
      </p>
      <p className="mt-2 font-display text-lg font-semibold text-ink">{value}</p>
      {note && <p className="mt-1 text-[11px] leading-5 text-ink/40">{note}</p>}
    </div>
  );
}

export default function Dashboard() {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("home");
  const [navOpen, setNavOpen] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  function selectSection(id) {
    setActiveSection(id);
    setNavOpen(false);
  }

  usePageMeta({
    title: "Donor Dashboard",
    description: "Your HERO WOMEN RISING RWANDA donor dashboard.",
    path: "/dashboard",
    noindex: true,
  });

  if (!user) return null;

  const firstName = user.name?.split(" ")[0] || "friend";
  const activeLabel =
    sections.find((section) => section.id === activeSection)?.label || "Home";

  async function handleProfileSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      setProfileError("Your name must be at least 2 characters.");
      setProfileSuccess("");
      return;
    }

    setSaving(true);
    setProfileError("");
    setProfileSuccess("");

    try {
      const data = await updateProfile({ name: trimmedName });
      setName(data.user.name);
      setProfileSuccess("Your profile has been updated.");
    } catch (error) {
      setProfileError(error.message || "We could not update your profile.");
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    setLoggingOut(true);
    await logout();
    navigate("/", { replace: true });
  }

  function renderHome() {
    return (
      <div className="space-y-6">
        <SectionHeader
          eyebrow="Dashboard home"
          title={`Welcome back, ${firstName}.`}
          description="This is your donor account overview. Payment-powered features will appear here once HWR-RW connects a payment provider."
        />

        <PendingBanner>
          Online payments, recurring gifts, receipts and reallocations are not
          connected yet. This dashboard does not collect or display payment data
          until that integration is in place.
        </PendingBanner>

        <div className="grid gap-4 sm:grid-cols-3">
          <Stat label="Account status" value="Active" note="Signed in securely" />
          <Stat label="Member since" value={formatDate(user.createdAt)} />
          <Stat
            label="Recurring gifts"
            value="Not set up"
            note="Recurring giving is not connected yet"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Panel icon="gift" title="Your giving at a glance">
            <EmptyState
              icon="gift"
              title="No payment history yet"
              description="When online payments are available, your gifts and receipts will be listed here."
              action={
                <Button
                  type="button"
                  variant="soft"
                  size="sm"
                  onClick={() => setActiveSection("recurring")}
                >
                  Explore Recurring Payments
                </Button>
              }
            />
          </Panel>

          <Panel
            icon="sparkles"
            title="Quick actions"
            description="Move directly to the section you need."
          >
            <div className="space-y-2">
              {[
                { id: "general", label: "Update your information", icon: "user" },
                { id: "history", label: "View payment history", icon: "calendar" },
                { id: "reallocation", label: "Request donation reallocation", icon: "send" },
                { id: "fundraising", label: "Ask about fundraising pages", icon: "megaphone" },
                { id: "help", label: "Read the help topics", icon: "info" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className="group flex w-full items-center justify-between gap-4 border border-ink/10 px-4 py-3 text-left transition hover:border-brand-300 hover:bg-brand-50/40"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold text-ink">
                    <Icon name={item.icon} className="h-4 w-4 text-brand-500" />
                    {item.label}
                  </span>
                  <Icon
                    name="arrowRight"
                    className="h-3.5 w-3.5 text-ink/25 transition group-hover:translate-x-0.5 group-hover:text-brand-500"
                  />
                </button>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    );
  }

  function renderGeneral() {
    return (
      <div className="space-y-6">
        <SectionHeader
          eyebrow="General information"
          title="Your account details."
          description="Keep your name and account information up to date. Your email is used for sign-in."
        />

        <Panel icon="user" title="Profile" description="Update the name on your account.">
          <form onSubmit={handleProfileSubmit} className="space-y-5" noValidate>
            {profileError && (
              <div className="flex items-start gap-3 border border-brand-200 bg-brand-50 p-4">
                <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <p className="text-sm leading-6 text-brand-700">{profileError}</p>
              </div>
            )}
            {profileSuccess && (
              <div className="flex items-start gap-3 border border-emerald-200 bg-emerald-50 p-4">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <p className="text-sm leading-6 text-emerald-800">{profileSuccess}</p>
              </div>
            )}

            <FormField
              label="Full name"
              id="profile-name"
              autoComplete="name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setProfileError("");
                setProfileSuccess("");
              }}
            />

            <div>
              <label htmlFor="profile-email" className="field-label">
                Email address
              </label>
              <input
                id="profile-email"
                type="email"
                value={user.email}
                readOnly
                className="field cursor-not-allowed bg-sand/60 text-ink/60"
              />
              <p className="mt-1.5 text-[11px] leading-5 text-ink/40">
                Your email is used for sign-in and cannot be changed here.
              </p>
            </div>

            <Button type="submit" disabled={saving} icon={saving ? undefined : "check"}>
              {saving ? "Saving..." : "Save Profile"}
            </Button>
          </form>
        </Panel>

        <div className="grid gap-6 lg:grid-cols-2">
          <Panel icon="shield" title="Account record">
            <dl className="divide-y divide-ink/10 border-y border-ink/10">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink/35">
                  Account ID
                </dt>
                <dd className="text-sm font-semibold text-ink">#{user.id}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink/35">
                  Created
                </dt>
                <dd className="text-right text-sm font-semibold text-ink">
                  {formatDate(user.createdAt)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink/35">
                  Last update
                </dt>
                <dd className="text-right text-sm font-semibold text-ink">
                  {formatDate(user.updatedAt)}
                </dd>
              </div>
            </dl>
          </Panel>

          <Panel icon="lock" title="Security">
            <ul className="space-y-3 text-sm leading-6 text-ink/60">
              <li className="flex gap-3">
                <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand-500" />
                Your password is stored as a bcrypt hash, never as plain text.
              </li>
              <li className="flex gap-3">
                <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand-500" />
                Your session uses an HTTP-only cookie that frontend scripts cannot read.
              </li>
              <li className="flex gap-3">
                <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand-500" />
                Signing out ends your session on this device.
              </li>
            </ul>
          </Panel>
        </div>
      </div>
    );
  }

  function renderRecurring() {
    return (
      <div className="space-y-6">
        <SectionHeader
          eyebrow="Recurring payments"
          title="Give consistently."
          description="Recurring giving will let you support HWR-RW every month, quarter or year. It is not connected yet."
        />

        <PendingBanner>
          No payment provider is connected, so recurring gifts cannot be created
          or managed here yet. No card or mobile-money details are collected by
          this dashboard.
        </PendingBanner>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { title: "Monthly", note: "Steady, month-by-month support." },
            { title: "Quarterly", note: "Support four times a year." },
            { title: "Annual", note: "One gift each year." },
          ].map((option) => (
            <div key={option.title} className="border border-ink/10 bg-white p-6">
              <span className="inline-flex border border-brand-200 bg-brand-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-brand-700">
                Coming soon
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                {option.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-ink/50">{option.note}</p>
            </div>
          ))}
        </div>

        <Panel
          icon="hands"
          title="Arrange support directly"
          description="Until recurring payments are connected, contact HWR-RW to discuss a recurring gift."
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              href={mailto("Recurring giving enquiry", [
                `Name: ${user.name}`,
                `Email: ${user.email}`,
                "",
                "I would like to discuss setting up a recurring gift.",
              ])}
              icon="mail"
            >
              Email HWR-RW
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setActiveSection("contact")}
            >
              Contact Support
            </Button>
          </div>
        </Panel>
      </div>
    );
  }

  function renderHistory() {
    return (
      <div className="space-y-6">
        <SectionHeader
          eyebrow="Payment history"
          title="Your gifts and receipts."
          description="A record of your online payments will appear here after payment processing is connected."
        />

        <PendingBanner>
          Payment history is empty because no payment provider is connected yet.
          No transactions are being displayed or invented.
        </PendingBanner>

        <Panel icon="calendar" title="Transactions">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink/10 text-[9px] font-bold uppercase tracking-[0.14em] text-ink/35">
                  <th className="px-3 py-3 font-bold">Date</th>
                  <th className="px-3 py-3 font-bold">Amount</th>
                  <th className="px-3 py-3 font-bold">Method</th>
                  <th className="px-3 py-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan="4" className="px-3 py-12 text-center">
                    <Icon name="gift" className="mx-auto h-6 w-6 text-ink/20" />
                    <p className="mt-3 font-display text-sm font-semibold text-ink">
                      No payments yet
                    </p>
                    <p className="mt-1 text-xs leading-5 text-ink/45">
                      Completed gifts will be listed here with receipts.
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    );
  }

  function renderReallocation() {
    return (
      <div className="space-y-6">
        <SectionHeader
          eyebrow="Donation reallocation"
          title="Direct your support."
          description="Once payments are connected, you will be able to request that a gift supports a different HWR-RW program."
        />

        <PendingBanner>
          Reallocations cannot be processed in this dashboard yet. You can still
          send a request to HWR-RW by email, and the team will follow up.
        </PendingBanner>

        <div className="grid gap-4 sm:grid-cols-2">
          {programs.map((program) => (
            <div key={program.title} className="border border-ink/10 bg-white p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <Icon name={program.icon} className="h-4 w-4" />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold text-ink">
                {program.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-ink/50">{program.description}</p>
              <a
                href={mailto(`Donation reallocation request — ${program.title}`, [
                  `Name: ${user.name}`,
                  `Email: ${user.email}`,
                  "",
                  `I would like to request that my donation support ${program.title}.`,
                  "Please contact me to confirm the details.",
                ])}
                className="mt-4 inline-flex items-center gap-2 font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-600 transition hover:text-brand-700"
              >
                Request this program
                <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>

        <p className="text-xs leading-6 text-ink/40">
          A reallocation request does not move money automatically. HWR-RW will
          confirm whether the change is possible before any gift is redirected.
        </p>
      </div>
    );
  }

  function renderFundraising() {
    return (
      <div className="space-y-6">
        <SectionHeader
          eyebrow="Fundraising pages"
          title="Rally your community."
          description="Personal and team fundraising pages are planned, but they are not available yet."
        />

        <Panel icon="megaphone" title="Fundraising pages are not connected">
          <EmptyState
            icon="megaphone"
            title="No fundraising pages yet"
            description="When fundraising pages are available, you will be able to create a page, invite supporters and track progress here."
            action={
              <Button
                href={mailto("Fundraising page enquiry", [
                  `Name: ${user.name}`,
                  `Email: ${user.email}`,
                  "",
                  "I would like to ask about creating a fundraising page for HWR-RW.",
                ])}
                icon="mail"
              >
                Ask About Fundraising
              </Button>
            }
          />
        </Panel>

        <div className="border border-ink/10 bg-cream p-6">
          <h3 className="font-display text-base font-semibold text-ink">
            What a fundraising page will include
          </h3>
          <ul className="mt-4 grid gap-3 text-sm leading-6 text-ink/60 sm:grid-cols-2">
            {[
              "A personal page with your story and goal.",
              "A shareable link for friends and family.",
              "A progress view for gifts and supporters.",
              "Program choices for the funds you raise.",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand-500" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-6 text-ink/40">
            These features are planned and will be enabled with the payment
            integration. They are not live yet.
          </p>
        </div>
      </div>
    );
  }

  function renderHelp() {
    const faqs = [
      {
        q: "How do I update my account details?",
        a: "Open General Information in the dashboard sidebar. You can change your name there. Your email address is used for sign-in and is read-only for now.",
      },
      {
        q: "Can I set up a recurring gift?",
        a: "Recurring payments are not connected yet. Until they are, contact HWR-RW using Contact Support or email the team to discuss a recurring gift.",
      },
      {
        q: "Where are my receipts?",
        a: "Payment history and receipts will appear in Payment History after a payment provider is connected. The dashboard does not show sample or invented transactions.",
      },
      {
        q: "Can I change which program my donation supports?",
        a: "You can send a reallocation request from Donation Reallocation. HWR-RW will confirm whether the change is possible before any gift is redirected.",
      },
      {
        q: "Is my information secure?",
        a: "Passwords are stored as bcrypt hashes and your session uses an HTTP-only cookie. The frontend never stores your password or reads your session cookie.",
      },
    ];

    return (
      <div className="space-y-6">
        <SectionHeader
          eyebrow="Help"
          title="Answers to common questions."
          description="Start here for account, giving and privacy questions."
        />

        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group border border-ink/10 bg-white px-5 py-4 open:border-brand-200"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-sm font-semibold text-ink">
                {faq.q}
                <Icon
                  name="chevronDown"
                  className="h-4 w-4 shrink-0 text-ink/35 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 border-t border-ink/5 pt-3 text-sm leading-7 text-ink/55">
                {faq.a}
              </p>
            </details>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="button" onClick={() => setActiveSection("support")}>
            Visit Support Center
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setActiveSection("contact")}
          >
            Contact Support
          </Button>
        </div>
      </div>
    );
  }

  function renderSupport() {
    const contacts = [
      {
        label: "Phone",
        value: organization.phone,
        href: `tel:${organization.phoneHref}`,
        icon: "phone",
      },
      {
        label: "Email",
        value: organization.email,
        href: `mailto:${organization.email}`,
        icon: "mail",
      },
      {
        label: "Location",
        value: organization.location,
        icon: "mapPin",
      },
    ];

    return (
      <div className="space-y-6">
        <SectionHeader
          eyebrow="Support center"
          title="We are here to help."
          description="Use the contact details below for account, giving or website support."
        />

        <div className="grid gap-4 sm:grid-cols-3">
          {contacts.map((item) => {
            const content = (
              <>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Icon name={item.icon} className="h-4 w-4" />
                </span>
                <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">
                  {item.label}
                </p>
                <p className="mt-1 break-words text-sm font-semibold text-ink">
                  {item.value}
                </p>
              </>
            );

            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                className="border border-ink/10 bg-white p-5 transition hover:border-brand-300"
              >
                {content}
              </a>
            ) : (
              <div key={item.label} className="border border-ink/10 bg-white p-5">
                {content}
              </div>
            );
          })}
        </div>

        <Panel
          icon="shield"
          title="Before you contact us"
          description="Please include the email address on your account so we can find your record."
        >
          <ul className="space-y-3 text-sm leading-6 text-ink/60">
            <li className="flex gap-3">
              <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand-500" />
              For payment questions, do not send card numbers, PINs or passwords by email.
            </li>
            <li className="flex gap-3">
              <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand-500" />
              Include a short description of the issue and the page you were using.
            </li>
            <li className="flex gap-3">
              <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand-500" />
              HWR-RW will reply using the contact details you provide.
            </li>
          </ul>
          <div className="mt-6">
            <Button
              type="button"
              variant="soft"
              onClick={() => setActiveSection("contact")}
            >
              Open Contact Support
            </Button>
          </div>
        </Panel>
      </div>
    );
  }

  function renderContact() {
    return (
      <div className="space-y-6">
        <SectionHeader
          eyebrow="Contact support"
          title="Send a support message."
          description="Tell us what you need help with. This form opens your email app with the message ready to send."
        />

        <Panel icon="mail" title="Support message">
          <ContactForm />
        </Panel>
      </div>
    );
  }

  const content = {
    home: renderHome,
    general: renderGeneral,
    recurring: renderRecurring,
    history: renderHistory,
    reallocation: renderReallocation,
    fundraising: renderFundraising,
    help: renderHelp,
    support: renderSupport,
    contact: renderContact,
  }[activeSection]();

  return (
    <>
      <section className="relative overflow-hidden bg-ink py-12 text-white sm:py-16">
        <div className="absolute inset-0 pattern-dots opacity-15" />
        <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-brand-500/15 blur-3xl" />
        <Container className="relative">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/45 transition hover:text-white"
              >
                <Icon name="arrowLeft" className="h-3 w-3" />
                Back to website
              </Link>
              <span className="eyebrow eyebrow-line mt-6 text-brand-300">
                Donor dashboard
              </span>
              <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">
                {activeLabel}
              </h1>
              <p className="mt-2 text-sm leading-6 text-white/50">
                Signed in as {user.email}
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 sm:items-end">
              <Button
                type="button"
                variant="outlineLight"
                size="sm"
                icon="menu"
                onClick={() => setNavOpen(true)}
                className="lg:hidden"
              >
                Dashboard Sections
              </Button>
              {user.role === "admin" && (
                <Button to="/admin" variant="outlineLight" size="sm" icon="shield">
                  Admin Console
                </Button>
              )}
              <div className="flex items-center gap-4">
                <div className="text-left sm:text-right">
                  <p className="font-display text-sm font-semibold text-white">
                    {user.name}
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-white/40">
                    Account #{user.id}
                  </p>
                </div>
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 font-display text-xl font-semibold text-brand-200">
                  {initials(user.name)}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-10 sm:py-14">
        <Container className="grid gap-6 lg:grid-cols-[16rem_1fr] lg:items-start">
            <aside className="hidden border border-ink/10 bg-white p-4 shadow-card lg:sticky lg:top-24 lg:block">
            <nav aria-label="Dashboard sections">
              <div className="flex flex-col gap-1">
                {sections.map((section) => {
                  const isActive = activeSection === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => selectSection(section.id)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex shrink-0 items-center gap-3 whitespace-nowrap px-3.5 py-3 text-left font-display text-[11px] font-semibold transition lg:w-full lg:whitespace-normal ${
                        isActive
                          ? "bg-ink text-white"
                          : "text-ink/60 hover:bg-brand-50 hover:text-brand-700"
                      }`}
                    >
                      <Icon
                        name={section.icon}
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? "text-brand-300" : "text-brand-500"
                        }`}
                      />
                      {section.label}
                    </button>
                  );
                })}
              </div>
            </nav>

            <div className="mt-4 hidden border-t border-ink/10 pt-4 lg:block">
              <Button
                to="/"
                variant="outline"
                size="sm"
                fullWidth
                className="mb-2"
              >
                Return to Website
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                fullWidth
                icon="logOut"
                onClick={handleLogout}
                disabled={loggingOut}
              >
                {loggingOut ? "Logging Out..." : "Logout"}
              </Button>
            </div>
          </aside>

          <div className="min-w-0">
            {content}

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-ink/10 pt-5 lg:hidden">
              <Link
                to="/"
                className="font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/45"
              >
                Return to website
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-600 disabled:opacity-50"
              >
                {loggingOut ? "Logging Out..." : "Logout"}
              </button>
            </div>
          </div>
        </Container>
      </section>

      {navOpen && (
        <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true" aria-label="Dashboard sections">
          <button
            type="button"
            className="absolute inset-0 h-full w-full cursor-default bg-ink/60 backdrop-blur-sm"
            aria-label="Close dashboard menu"
            onClick={() => setNavOpen(false)}
          />
          <div className="absolute left-0 top-0 flex h-full w-full max-w-[20rem] flex-col bg-cream shadow-2xl">
            <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
              <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-ink">
                Dashboard
              </p>
              <button
                type="button"
                onClick={() => setNavOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink"
                aria-label="Close dashboard menu"
              >
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 px-5 py-6" aria-label="Mobile dashboard navigation">
              <div className="space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => selectSection(section.id)}
                    className={`flex w-full items-center gap-3 border-b border-ink/5 py-3.5 text-left font-display text-base transition ${
                      activeSection === section.id
                        ? "text-brand-600"
                        : "text-ink hover:text-brand-600"
                    }`}
                  >
                    <Icon name={section.icon} className="h-4 w-4 shrink-0" />
                    {section.label}
                  </button>
                ))}
              </div>
              <div className="mt-7 space-y-3 border-t border-ink/10 pt-5">
                <Button to="/" onClick={() => setNavOpen(false)} variant="outline" fullWidth>
                  Return to Website
                </Button>
                {user.role === "admin" && (
                  <Button to="/admin" onClick={() => setNavOpen(false)} variant="soft" fullWidth icon="shield">
                    Admin Console
                  </Button>
                )}
                <Button
                  type="button"
                  onClick={handleLogout}
                  variant="ghost"
                  fullWidth
                  icon="logOut"
                  disabled={loggingOut}
                >
                  {loggingOut ? "Logging Out..." : "Logout"}
                </Button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
