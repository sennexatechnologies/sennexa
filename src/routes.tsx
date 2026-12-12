import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MapPin, Menu, MessageCircle, ShieldCheck, X } from "lucide-react";
import { Link, NavLink, Outlet, redirect, useLocation, type RouteObject } from "react-router";
import {
  AboutPage,
  ContactPage,
  Home,
  NotFound,
  PartnersPage,
  PrivacyPage,
  ServicesPage,
  SolutionsPage,
} from "./Pages";
import { business, pages, whatsappLink } from "./business";
import { ProjectPage, WorkPage } from "./Portfolio";
import { projectPages, projectPath, publishedProjects } from "./projects";
import { Action, Logo } from "./ui";

const navigation = pages.filter((page) => page.path !== "/privacy");
const metadata = [...pages, ...projectPages];

function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    if (open) nav.current?.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });
  }, [open]);
  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap header-inner">
        <Logo />
        <nav
          className={`site-nav ${open ? "nav-open" : ""}`}
          ref={nav}
          id="site-nav"
          aria-label="Main navigation"
        >
          {navigation.map((page) => (
            <NavLink to={page.path} end key={page.path} onClick={() => setOpen(false)}>
              {page.nav}
            </NavLink>
          ))}
          <Action to="/contact" icon="up" className="mobile-nav-cta" onClick={() => setOpen(false)}>
            Start a Project
          </Action>
        </nav>
        <Action to="/contact" icon="up" className="header-cta" onClick={() => setOpen(false)}>
          Start a Project
        </Action>
        <button
          className="nav-toggle"
          type="button"
          ref={toggle}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              Nairobi-based technology studio building digital experiences and systems that help
              businesses grow.
            </p>
            <span className="mono">{business.slogan}</span>
          </div>
          <div>
            <h2>Explore</h2>
            {navigation
              .filter((page) => !["/", "/contact"].includes(page.path))
              .map((page) => (
                <Link to={page.path} key={page.path}>
                  {page.nav}
                </Link>
              ))}
          </div>
          <div>
            <h2>Services</h2>
            <Link to="/services#digital-experiences">Digital Experiences</Link>
            <Link to="/services#custom-software">Custom Software</Link>
            <Link to="/services#business-automation">Business Automation</Link>
            <Link to="/services#search-visibility">Search Visibility</Link>
            <Link to="/services">
              View all services <ArrowUpRight size={13} aria-hidden />
            </Link>
          </div>
          <div>
            <h2>Get in touch</h2>
            <a href={`mailto:${business.email}`}>{business.email}</a>
            <span>
              <MapPin size={15} aria-hidden />
              {business.location}
            </span>
            <span>
              <ShieldCheck size={15} aria-hidden />
              {business.certification}
            </span>
            <Link to="/contact">
              Start a Project <ArrowUpRight size={13} aria-hidden />
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <small>
            © {new Date().getFullYear()} {business.name}.
          </small>
          <Link to="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}

function SiteEffects() {
  const { pathname, search, hash } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  const navigationSearch = path === "/work" ? "" : search;
  const first = useRef(true);
  useEffect(() => {
    const page = metadata.find((item) => item.path === path);
    const title = page?.title ?? `Page not found | ${business.name}`;
    const url = `${business.origin}${page?.path ?? path}`;
    document.title = title;
    const setMeta = (selector: string, attribute: string, key: string, value: string) => {
      const node =
        document.querySelector<HTMLMetaElement>(selector) ?? document.createElement("meta");
      node.setAttribute(attribute, key);
      node.content = value;
      if (!node.isConnected) document.head.append(node);
    };
    setMeta(
      'meta[name="description"]',
      "name",
      "description",
      page?.description ?? "Find the right page on the Sennexa Technologies website.",
    );
    setMeta('meta[name="robots"]', "name", "robots", page ? "index, follow" : "noindex, follow");
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta(
      'meta[property="og:description"]',
      "property",
      "og:description",
      page?.description ?? "Sennexa Technologies",
    );
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    const canonical =
      document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ??
      document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = url;
    if (!canonical.isConnected) document.head.append(canonical);
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      target?.scrollIntoView();
    } else if (!first.current) {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
    first.current = false;
  }, [path, navigationSearch, hash]);
  return null;
}

function Shell() {
  const { pathname } = useLocation();
  const whatsapp = whatsappLink("Hello Sennexa, I’d like to talk about a project.");
  return (
    <>
      <SiteEffects />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header key={pathname} />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      {whatsapp && (
        <a
          className="floating-contact"
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Sennexa on WhatsApp (opens in a new tab)"
          title="Chat on WhatsApp"
        >
          <MessageCircle size={23} strokeWidth={1.7} aria-hidden />
        </a>
      )}
    </>
  );
}

const legacyServices = new Map([
  ["web-development", "digital-experiences"],
  ["digital-marketing-seo", "search-visibility"],
  ["design-branding", "brand-systems"],
  ["digital-systems", "business-automation"],
]);

export const routes: RouteObject[] = [
  {
    path: "/",
    Component: Shell,
    children: [
      { index: true, Component: Home },
      { path: "services", Component: ServicesPage },
      {
        path: "services/:slug",
        loader: ({ params }) => {
          const id = legacyServices.get(params.slug ?? "");
          return redirect(`${import.meta.env.BASE_URL}services${id ? `#${id}` : ""}`);
        },
      },
      { path: "solutions", Component: SolutionsPage },
      { path: "work", Component: WorkPage },
      ...publishedProjects.map((project) => ({
        path: projectPath(project).slice(1),
        element: <ProjectPage key={project.id} project={project} />,
      })),
      { path: "about", Component: AboutPage },
      { path: "growth-partners", Component: PartnersPage },
      { path: "contact", Component: ContactPage },
      { path: "privacy", Component: PrivacyPage },
      { path: "*", Component: NotFound },
    ],
  },
];
