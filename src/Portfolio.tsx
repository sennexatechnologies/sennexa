import { ArrowDown, ArrowUpRight, ChevronRight, Grid2X2 } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import {
  categories,
  categoryLabel,
  classificationLabel,
  filterProjects,
  projectPath,
  publishedProjects,
  selectedCategories,
  type Category,
  type Project,
} from "./projects";
import { Action, Eyebrow, SectionIntro } from "./ui";
import {
  AssetImage,
  BrowserWindow,
  DeliverableMedia,
  ExternalAction,
  MediaCollection,
} from "./PortfolioMedia";
import "./portfolio.css";

const plural = (count: number) => (count === 1 ? "project" : "projects");
const pad = (count: number) => String(count).padStart(2, "0");

function PortfolioHero() {
  const featured = publishedProjects.filter((project) => project.featured);
  const website = featured.find((project) => project.presentation === "editorial") ?? featured[0];
  const secondary = featured.find((project) => project !== website);
  const paper = featured
    .flatMap((project) => project.deliverables)
    .find((item) => item.type === "stationery" && item.thumbnail)?.thumbnail;
  const heroSizes = "(max-width: 840px) 85vw, (max-width: 1150px) 48vw, 610px";

  return (
    <section className="portfolio-hero">
      <div className="wrap">
        <div className="portfolio-hero-index mono">
          <span>
            <span className="portfolio-signal" /> SENNEXA / PORTFOLIO
          </span>
          <span>
            NAIROBI, KE <span className="portfolio-index-divider">/</span> STUDIO ARCHIVE
          </span>
        </div>
        <div className="portfolio-hero-layout">
          <div className="portfolio-hero-copy">
            <Eyebrow>OUR WORK / SELECTED PROJECTS</Eyebrow>
            <h1>
              Engineered work.
              <br />
              <em>Visible impact.</em>
            </h1>
            <p className="portfolio-lede">
              A collection of digital experiences, creative solutions and business transformations
              developed to help organisations communicate better, operate smarter and grow.
            </p>
            <p className="portfolio-hero-note">
              From digital platforms and corporate identities to business documentation and
              connected technology solutions.
            </p>
          </div>
          {website && (
            <div className="portfolio-collage" aria-hidden="true">
              <span className="portfolio-collage-label mono">
                <span>+</span> WEB / PRINT / DIGITAL
              </span>
              <div className="portfolio-collage-primary">
                <BrowserWindow
                  image={website.coverImage}
                  url={website.liveUrl}
                  sizes={heroSizes}
                  priority
                  decorative
                />
              </div>
              {secondary && (
                <div className="portfolio-collage-secondary">
                  <BrowserWindow
                    image={secondary.coverImage}
                    url={secondary.liveUrl}
                    sizes="(max-width: 680px) 43vw, 305px"
                    decorative
                  />
                </div>
              )}
              {paper && (
                <div className="portfolio-collage-paper">
                  <AssetImage image={paper} sizes="(max-width: 680px) 26vw, 182px" decorative />
                </div>
              )}
              <span className="portfolio-collage-figure mono">
                FIG. 01 <span>—</span> SELECTED DELIVERABLES
              </span>
            </div>
          )}
        </div>
        <div className="portfolio-hero-bottom mono">
          <a className="portfolio-scroll" href="#explore-work">
            <ArrowDown size={15} aria-hidden /> SCROLL TO EXPLORE
          </a>
          <span>
            {pad(publishedProjects.length)} PUBLISHED{" "}
            {publishedProjects.length === 1 ? "PROJECT" : "PROJECTS"}
          </span>
        </div>
      </div>
    </section>
  );
}

function ProjectCover({ project }: { project: Project }) {
  const supporting = project.deliverables
    .filter((item) => item.thumbnail && item.thumbnail.src !== project.coverImage.src)
    .find((item) => item.type === "stationery" || item.type === "corporate-document");
  return (
    <figure className={`portfolio-cover portfolio-cover-${project.presentation ?? "standard"}`}>
      <div className="portfolio-cover-top mono" aria-hidden>
        <span>
          {project.projectNumber} / {categoryLabel(project.primaryCategory)}
        </span>
        <span>+</span>
      </div>
      <div className="portfolio-cover-images">
        {project.coverImage.type === "website-screenshot" ? (
          <BrowserWindow image={project.coverImage} url={project.liveUrl} />
        ) : (
          <AssetImage image={project.coverImage} />
        )}
        {supporting?.thumbnail && (
          <div className="portfolio-cover-paper">
            <AssetImage image={supporting.thumbnail} sizes="(max-width: 680px) 30vw, 210px" />
          </div>
        )}
      </div>
      <figcaption className="mono">
        <span>{project.client}</span>
        <span>{supporting ? `Website + ${supporting.title}` : "Project preview"}</span>
      </figcaption>
    </figure>
  );
}

function ProjectFeature({ project, returnSearch }: { project: Project; returnSearch: string }) {
  const transformation = project.primaryCategory === "website-redesign";
  return (
    <article
      className={`portfolio-project portfolio-project-${project.presentation ?? "standard"}`}
    >
      <ProjectCover project={project} />
      <div className="portfolio-project-copy">
        <div className="portfolio-project-id mono">
          <span>/ {project.projectNumber}</span>
          <span>{classificationLabel(project)}</span>
        </div>
        {project.client !== project.title && <p className="portfolio-client">{project.client}</p>}
        <h3>{project.title}</h3>
        <p className="portfolio-industry mono">{project.industry}</p>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Deliverables">
          {project.deliverables.map((item) => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>
        <Link
          className="action action-secondary"
          to={projectPath(project)}
          state={{ returnSearch }}
          aria-label={`${transformation ? "Explore transformation" : "Explore project"}: ${project.client}`}
        >
          {transformation ? "Explore transformation" : "Explore project"}{" "}
          <ArrowUpRight size={17} aria-hidden />
        </Link>
      </div>
    </article>
  );
}

function PortfolioClosing({ detail = false }: { detail?: boolean }) {
  return (
    <section className="wrap portfolio-closing">
      <div className="portfolio-closing-copy">
        <Eyebrow>THE NEXT MOVE</Eyebrow>
        <h2>{detail ? "Have a similar project in mind?" : "Have a project in mind?"}</h2>
        <p>
          {detail
            ? "Let’s discuss how we can bring your next idea to life."
            : "Let’s turn your next idea into something exceptional."}
        </p>
      </div>
      <Action to="/contact#project-brief" icon="up">
        Start a Project
      </Action>
    </section>
  );
}

export function WorkPage() {
  const { search, hash } = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(search);
  const selected = selectedCategories(params);
  const results = filterProjects(publishedProjects, selected);

  function updateFilter(category?: Category) {
    const next = new URLSearchParams(params);
    next.delete("category");
    const updated = category
      ? selected.includes(category)
        ? selected.filter((id) => id !== category)
        : [...selected, category]
      : [];
    for (const id of updated) next.append("category", id);
    navigate({ search: next.toString(), hash }, { preventScrollReset: true });
  }

  return (
    <div className="portfolio">
      <PortfolioHero />
      <section id="explore-work" className="wrap portfolio-discovery">
        <SectionIntro
          label="01 / PROJECT INDEX"
          title={
            <>
              Explore the <em>work.</em>
            </>
          }
          text="Different disciplines. Connected thinking. One standard of execution."
        />
        <div className="portfolio-filter" role="group" aria-label="Filter projects by discipline">
          <button type="button" aria-pressed={selected.length === 0} onClick={() => updateFilter()}>
            <Grid2X2 size={13} aria-hidden /> All Work
          </button>
          {categories.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={selected.includes(id)}
              onClick={() => updateFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="portfolio-results" id="selected-work">
          <div className="portfolio-results-bar">
            <h2 className="mono">02 / SELECTED WORK</h2>
            <p className="mono" role="status">
              {pad(results.length)} {plural(results.length)}
              {selected.length > 0 ? " found" : ""}
            </p>
          </div>
          {results.length > 0 ? (
            <div className="portfolio-list" key={selected.join("/")}>
              {results.map((project) => (
                <ProjectFeature key={project.id} project={project} returnSearch={search} />
              ))}
            </div>
          ) : (
            <div className="portfolio-empty">
              <p>No published projects in these categories yet.</p>
              <button
                type="button"
                className="action action-secondary"
                onClick={(event) => {
                  const allWork = event.currentTarget
                    .closest(".portfolio-discovery")
                    ?.querySelector<HTMLButtonElement>(".portfolio-filter button");
                  updateFilter();
                  allWork?.focus();
                }}
              >
                Show all work
              </button>
            </div>
          )}
        </div>
      </section>
      <PortfolioClosing />
    </div>
  );
}

const servicePrompts: Partial<Record<Category, { title: string; label: string; href: string }>> = {
  "website-development": {
    title: "Looking for a website that represents your business?",
    label: "Explore website services",
    href: "/services#digital-experiences",
  },
  "website-redesign": {
    title: "Your existing website can do better.",
    label: "Discuss a redesign",
    href: "/contact?service=digital-experiences#project-brief",
  },
  "corporate-documents": {
    title: "Give your business a more professional presentation.",
    label: "Explore corporate design",
    href: "/services#brand-systems",
  },
};

export function ProjectPage({ project }: { project: Project }) {
  const { state } = useLocation();
  const { caseStudy, deliverables, gallery, media, video } = project;
  const returnSearch = typeof state?.returnSearch === "string" ? state.returnSearch : "";
  const related = publishedProjects.filter(
    (item) => item.id !== project.id && project.relatedProjects.includes(item.id),
  );
  const sections = [
    { label: "Project overview", body: caseStudy.overview },
    { label: "The challenge", body: caseStudy.challenge },
    { label: "Our approach", body: caseStudy.approach },
  ].filter((section) => section.body);
  const extras = [...(gallery ?? []), ...(media ?? []), ...(video ? [video] : [])];
  const prompts = project.categories.flatMap((id) => servicePrompts[id] ?? []);
  const deliverablesInOrder = [...deliverables].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <div className="portfolio portfolio-case">
      <section className="portfolio-case-hero">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={13} aria-hidden />
            <Link to={{ pathname: "/work", search: returnSearch, hash: "#explore-work" }}>
              Our Work
            </Link>
            <ChevronRight size={13} aria-hidden />
            <span aria-current="page">{project.client}</span>
          </nav>
          <div className="portfolio-case-lead">
            <div>
              <Eyebrow>
                PROJECT {project.projectNumber} / {classificationLabel(project)}
              </Eyebrow>
              <h1>{project.title}</h1>
              <p className="portfolio-lede">{project.description}</p>
            </div>
            <dl className="portfolio-facts">
              <div>
                <dt className="mono">CLIENT</dt>
                <dd>{project.client}</dd>
              </div>
              <div>
                <dt className="mono">INDUSTRY</dt>
                <dd>{project.industry}</dd>
              </div>
              <div>
                <dt className="mono">DISCIPLINES</dt>
                <dd>{project.categories.map(categoryLabel).join(" / ")}</dd>
              </div>
            </dl>
          </div>
          <ProjectCover project={project} />
        </div>
      </section>
      <section className="wrap portfolio-story" aria-label="Project story">
        {sections.map(({ label, body }, index) => (
          <article key={label}>
            <span className="mono portfolio-story-number">/ {pad(index + 1)}</span>
            <h2>{label}</h2>
            <p>{body}</p>
          </article>
        ))}
      </section>
      <section className="wrap portfolio-deliverables">
        <SectionIntro
          label="THE OUTPUT"
          title={
            <>
              Project <em>deliverables.</em>
            </>
          }
        />
        <div className="portfolio-deliverable-list">
          {deliverablesInOrder.map((deliverable, index) => (
            <article key={deliverable.id} className="portfolio-deliverable">
              <div className="portfolio-deliverable-info">
                <span className="portfolio-story-number mono">/ {pad(index + 1)}</span>
                <h3>{deliverable.title}</h3>
                <p>{deliverable.description}</p>
              </div>
              {(deliverable.thumbnail ||
                deliverable.mediaAssets.length > 0 ||
                deliverable.identity ||
                deliverable.externalUrl) && <DeliverableMedia deliverable={deliverable} />}
            </article>
          ))}
        </div>
      </section>
      {extras.length > 0 && (
        <section className="wrap portfolio-extras">
          <SectionIntro
            label="THE DETAILS"
            title={
              <>
                Visual <em>showcase.</em>
              </>
            }
          />
          <MediaCollection media={extras} />
        </section>
      )}
      {project.liveUrl && (
        <section className="wrap portfolio-live">
          <div>
            <Eyebrow>LIVE PROJECT</Eyebrow>
            <h2>See it in use.</h2>
          </div>
          <ExternalAction href={project.liveUrl} variant="secondary">
            Visit {new URL(project.liveUrl).hostname.replace(/^www\./, "")}
          </ExternalAction>
        </section>
      )}
      {prompts.length > 0 && (
        <aside className="wrap portfolio-prompts" aria-label="Explore work like this">
          {prompts.map((prompt) => (
            <div key={prompt.href}>
              <p>{prompt.title}</p>
              <Action to={prompt.href} variant="text" icon="up">
                {prompt.label}
              </Action>
            </div>
          ))}
        </aside>
      )}
      {related.length > 0 && (
        <section className="wrap portfolio-related">
          <SectionIntro
            label="KEEP EXPLORING"
            title={
              <>
                Related <em>work.</em>
              </>
            }
          />
          {related.map((item) => (
            <Link
              className="portfolio-related-link"
              key={item.id}
              to={projectPath(item)}
              state={{ returnSearch }}
            >
              <span className="mono">/ {item.projectNumber}</span>
              <span>
                <strong>{item.client}</strong>
                <small>{categoryLabel(item.primaryCategory)}</small>
              </span>
              <ArrowUpRight size={21} aria-hidden />
            </Link>
          ))}
        </section>
      )}
      <PortfolioClosing detail />
    </div>
  );
}
