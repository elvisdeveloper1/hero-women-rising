import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import Container from "../components/common/Container";
import Icon from "../components/common/Icon";
import PageHero from "../components/layout/PageHero";
import usePageMeta from "../hooks/usePageMeta";

const suggestions = [
  { label: "Home", to: "/", icon: "home" },
  { label: "Programs", to: "/programs", icon: "book" },
  { label: "Get Involved", to: "/get-involved", icon: "hands" },
  { label: "Contact", to: "/contact", icon: "mail" },
];

export default function NotFound() {
  usePageMeta({
    title: "Page not found",
    description: "The page you are looking for could not be found.",
    path: "/404",
  });

  return (
    <>
      <PageHero
        eyebrow="404"
        title="This page could not be found."
        description="The page may have moved, or the link may be incorrect. Here are a few places to continue."
        breadcrumbs={[{ label: "Page not found" }]}
      />

      <section className="py-20 sm:py-24">
        <Container className="mx-auto max-w-3xl text-center">
          <p
            aria-hidden="true"
            className="font-display text-[6rem] font-extrabold leading-none tracking-tighter text-brand-500/15 sm:text-[9rem]"
          >
            404
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {suggestions.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex items-center justify-between gap-4 border border-ink/10 bg-white p-5 text-left transition hover:border-brand-300 hover:shadow-card"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                    <Icon name={item.icon} className="h-4 w-4" />
                  </span>
                  <span className="font-display text-sm font-semibold text-ink">
                    {item.label}
                  </span>
                </span>
                <Icon name="arrowRight" className="h-4 w-4 text-ink/25 transition-transform group-hover:translate-x-1 group-hover:text-brand-500" />
              </Link>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Button to="/" size="lg" icon="arrowRight">
              Back to Home
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
