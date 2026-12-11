import { ArrowDown, ArrowRight, ArrowUpRight, Handshake, LockKeyhole, Plus } from "lucide-react";
import { Link } from "react-router";
import { asset, business, commission, emailLink, whatsappLink } from "./business";
import { industries, principles, services } from "./content";
import { Engine } from "./Engine";
import { BriefForm, ContactDetails } from "./Forms";
import { Calculator, Method } from "./Interactive";
import { Action, Closing, Eyebrow, PageHero, SectionIntro, TrustStrip } from "./ui";

function ServicesOverview() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <SectionIntro
          label="01 / WHAT WE ENGINEER"
          title={
            <>
              Technology built <em>for business.</em>
            </>
          }
          text="From the first customer interaction to the systems that keep your team moving, we build where technology can make a practical difference."
        />
        <div className="services-grid">
          {services.map(({ id, icon: Icon, title, summary }, index) => (
            <Link to={`/services#${id}`} key={id} className="service-card">
              <div className="card-meta">
                <span className="card-icon">
                  <Icon size={21} strokeWidth={1.65} aria-hidden />
                </span>
                <span className="mono">/ 0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{summary}</p>
              <ArrowUpRight className="card-arrow" size={18} aria-hidden />
            </Link>
          ))}
        </div>
        <div className="section-actions">
          <Action to="/services" variant="secondary">
            Explore all services
          </Action>
        </div>
      </div>
    </section>
  );
}

function IndustryOverview() {
  return (
    <section className="section industry-section">
      <div className="wrap">
        <SectionIntro
          label="02 / INDUSTRIES & SOLUTIONS"
          title={
            <>
              Built around <em>your business.</em>
            </>
          }
          text="A law firm, a restaurant and an events company don’t need the same tools. We design around what customers and teams need in each sector."
        />
        <div className="industry-list">
          {industries.map(({ icon: Icon, title, summary }) => (
            <article key={title}>
              <Icon size={22} strokeWidth={1.55} aria-hidden />
              <div>
                <h3>{title}</h3>
                <p>{summary}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="section-actions">
          <Action to="/solutions" variant="secondary">
            Explore industry solutions
          </Action>
        </div>
      </div>
    </section>
  );
}

const projects = [
  {
    name: "G.A. Okumu & Co. Advocates",
    url: business.project,
    domain: "golaw.co.ke",
    preview: "golaw-live.webp",
    alt: "Live G.A. Okumu & Co. Advocates homepage with its practice area links and Lady Justice imagery",
    description:
      "A public-facing website that introduces the firm, explains its legal practice areas, and makes it easy for prospective clients to get in touch.",
    tags: ["Website", "Professional Services"],
  },


  {
    name: "Baduz Ltd",
    url: business.project,
    domain: "baduz.co.ke",
    preview: "baduz-live.png",
    alt: "Live Baduz Ltd homepage with its services and contact information",
    description:
      "A public-facing website that introduces the company, explains its services, and makes it easy for prospective clients to get in touch.",
    tags: ["Website", "Redesign", "Professional Services"],
  },
];

function ProjectShowcase({ detailed = false }: { detailed?: boolean }) {
  const ProjectHeading = detailed ? "h2" : "h3";
  return (
    <section
      className={`section work-section ${detailed ? "work-detailed" : ""}`}
      id="selected-work"
    >
      <div className="wrap">
        {!detailed && (
          <SectionIntro
            label="04 / SELECTED WORK"
            title={
              <>
                Real work. <em>Real evidence.</em>
              </>
            }
            text="See what we’ve delivered for a real business, from its public-facing website to the printed materials it uses with clients."
          />
        )}
        {projects.map((project) => (
          <article className="project" key={project.name}>
            <a
              className="browser-preview"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Explore the live ${project.name} website (opens in a new tab)`}
            >
              <div className="browser-bar">
                <span className="browser-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>
                  <LockKeyhole size={12} />
                  {project.domain}
                </span>
                <ArrowUpRight size={15} />
              </div>
              <div className="browser-content">
                <img
                  src={asset(project.preview)}
                  alt={project.alt}
                  width="1280"
                  height="889"
                  loading="lazy"
                />
                <div className="browser-overlay">
                  <span>
                    Explore live website <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
            </a>
            <div className="project-info">
              <Eyebrow>FEATURED PROJECT / 01</Eyebrow>
              <ProjectHeading>{project.name}</ProjectHeading>
              <p>{project.description}</p>
              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a
                className="action action-text"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore live website <ArrowUpRight size={17} aria-hidden />
              </a>
              {!detailed && (
                <Action to="/work" variant="text">
                  See the project
                </Action>
              )}
            </div>
          </article>
        ))}
        {detailed && (
          <article className="receipt">
            <div>
              <Eyebrow>SUPPORTING DELIVERABLE</Eyebrow>
              <h2>A branded receipt for everyday use.</h2>
              <p>
                The print-ready receipt carries the firm’s identity into everyday transactions, with
                fields for payment details, reference numbers and signatures.
              </p>
              <a
                href={asset("golaw-receipt.webp")}
                className="action action-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open full-size receipt <ArrowUpRight size={17} aria-hidden />
              </a>
            </div>
            <a
              href={asset("golaw-receipt.webp")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open full-size branded receipt (new tab)"
            >
              <img
                src={asset("golaw-receipt.webp")}
                alt="Blank branded receipt for G.A. Okumu & Co. Advocates in navy and gold"
                width="884"
                height="1250"
                loading="lazy"
              />
            </a>
          </article>
        )}
      </div>
    </section>
  );
}

function WhySennexa({ label = "06 / WHY SENNEXA" }: { label?: string }) {
  return (
    <section className="section why">
      <div className="wrap">
        <SectionIntro
          label={label}
          title={
            <>
              We start with <em>the business.</em>
            </>
          }
          text="Better technology should make something easier: getting found, earning trust, serving customers or running the business."
        />
        <div className="principles">
          {principles.map(({ title, text }, index) => (
            <article key={title}>
              <span className="mono accent">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const partnerIntro =
  "Know a business that needs better technology, stronger digital visibility or smarter business systems? Introduce them to Sennexa and earn when an eligible project is completed.";
const partnerEligibility =
  "Commission is calculated on eligible net service revenue and becomes payable only after the referred client has paid Sennexa in full, subject to programme terms.";

function PartnerBanner() {
  return (
    <section className="section partner-section">
      <div className="wrap partner-banner">
        <div>
          <Eyebrow>07 / GROWTH PARTNERS</Eyebrow>
          <h2>
            Your network has value. <em>Earn from it.</em>
          </h2>
          <p>{partnerIntro}</p>
          <Action to="/growth-partners" icon="up">
            Become a Growth Partner
          </Action>
        </div>
        <div className="partner-rate">
          <Handshake size={26} strokeWidth={1.45} aria-hidden />
          <strong>{commission}</strong>
          <span className="mono">FIXED REFERRAL COMMISSION</span>
          <p>{partnerEligibility}</p>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-wrap">
          <div className="hero-copy">
            <div className="hero-badge">
              <span />
              {business.slogan}
            </div>
            <h1 id="hero-title">
              Your business
              <br className="desktop-break" /> deserves more <br />
              <em>
                than digital
                <br className="desktop-break" /> presence.
              </em>
            </h1>
            <p>
              We engineer digital experiences, intelligent systems and growth solutions that help
              businesses operate smarter, connect with customers and move forward.
            </p>
            <div className="action-row">
              <Action to="/contact" icon="up">
                Start a Project
              </Action>
              <Action to="/work" variant="secondary">
                Explore Our Work
              </Action>
            </div>
            <div className="hero-note">
              <span />
              Strategy. Technology. Execution.
            </div>
          </div>
          <Engine />
        </div>
        <a className="scroll-cue" href="#services" aria-label="Scroll to What We Engineer">
          <ArrowDown size={15} />
        </a>
      </section>
      <TrustStrip />
      <ServicesOverview />
      <IndustryOverview />
      <Method />
      <ProjectShowcase />
      <Calculator />
      <WhySennexa />
      <PartnerBanner />
      <Closing />
    </>
  );
}

export function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title={
          <>
            Technology built <em>for business.</em>
          </>
        }
        description="Whether you need to reach more customers or make your operations easier to run, start with the business problem. We’ll help you choose what to build."
      >
        <div className="tags page-tags">
          {services.map(({ id, title }) => (
            <a href={`#${id}`} key={id}>
              {title}
            </a>
          ))}
        </div>
      </PageHero>
      <section className="section">
        <div className="wrap service-details">
          {services.map(({ id, icon: Icon, title, problem, solution, deliverables }, index) => (
            <article id={id} key={id}>
              <div className="detail-title">
                <span className="card-icon">
                  <Icon size={24} aria-hidden />
                </span>
                <span className="mono accent">SERVICE / 0{index + 1}</span>
                <h2>{title}</h2>
              </div>
              <div>
                <dl>
                  <div>
                    <dt>The challenge</dt>
                    <dd>{problem}</dd>
                  </div>
                  <div>
                    <dt>What we do</dt>
                    <dd>{solution}</dd>
                  </div>
                  <div>
                    <dt>Typical deliverables</dt>
                    <dd>{deliverables}</dd>
                  </div>
                </dl>
                <Action variant="text" to={`/contact?service=${id}`}>
                  Discuss this service
                </Action>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Closing />
    </>
  );
}

export function SolutionsPage() {
  const serviceIds = [
    ["digital-experiences", "search-visibility"],
    ["digital-experiences", "brand-systems"],
    ["digital-experiences", "digital-growth"],
    ["search-visibility", "digital-experiences"],
    ["business-automation", "technology-consulting"],
    ["custom-software", "it-infrastructure"],
    ["digital-experiences", "it-infrastructure"],
    ["digital-experiences", "brand-systems"],
  ];
  return (
    <>
      <PageHero
        label="Solutions"
        title={
          <>
            Different sectors. <em>Different needs.</em>
          </>
        }
        description="Find the right starting point for your organisation, whether the priority is being found, serving customers better or making everyday work easier."
      />
      <section className="section">
        <div className="wrap solutions-grid">
          {industries.map(({ icon: Icon, title, summary }, index) => (
            <article key={title} className="solution">
              <span className="card-icon">
                <Icon size={23} aria-hidden />
              </span>
              <h2>{title}</h2>
              <p>{summary}</p>
              <div className="tags">
                {serviceIds[index].map((id) => (
                  <Link key={id} to={`/services#${id}`}>
                    {services.find((service) => service.id === id)?.title}{" "}
                    <ArrowUpRight size={13} aria-hidden />
                  </Link>
                ))}
              </div>
              {index === 1 && (
                <Action to="/work" variant="text">
                  See our work with a law firm
                </Action>
              )}
            </article>
          ))}
        </div>
      </section>
      <Closing />
    </>
  );
}

export function WorkPage() {
  return (
    <>
      <PageHero
        label="Our Work"
        title={
          <>
            Real work. <em>Real evidence.</em>
          </>
        }
        description="See the actual work, how it fits into a client’s business, and where you can explore it for yourself."
      />
      <ProjectShowcase detailed />
      <Closing />
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        title={
          <>
            A technology partner <em>for growing businesses.</em>
          </>
        }
        description={`Sennexa Technologies was established in ${business.founded} in ${business.location}. We’re here to help organisations reach customers and build better ways of working.`}
      />
      <TrustStrip />
      <section className="section">
        <div className="wrap about-layout">
          <div>
            <Eyebrow>OUR MISSION</Eyebrow>
            <h2>Revenue engineering, in practice.</h2>
            <p>
              Growth depends on more than being online. People need to find you, trust what they see
              and know what to do next. Behind the scenes, your team needs the systems to follow
              through.
            </p>
            <p>
              We work across strategy, design and engineering so the website, workflows and brand
              all support the same business goal.
            </p>
            <Action to="/services" variant="secondary">
              Explore our services
            </Action>
          </div>
          <img
            src={asset("sennexa-lockup.webp")}
            alt="Official Sennexa Technologies logo"
            width="480"
            height="552"
            loading="lazy"
          />
        </div>
      </section>
      <WhySennexa label="OUR APPROACH" />
      <Method />
      <Closing />
    </>
  );
}

const referralSteps = [
  ["Register your interest", "Tell us who you are and that you’d like to become a Growth Partner."],
  [
    "Introduce a potential client",
    "With their permission, share their contact details and what they need help with.",
  ],
  ["Sennexa engages the prospect", "We discuss the opportunity directly with the business."],
  [
    "The client signs up and completes payment",
    "The referred client agrees to the project and pays Sennexa in full.",
  ],
  [
    "Eligible commission is paid",
    `We calculate the fixed ${commission} commission on eligible net service revenue, subject to programme terms.`,
  ],
];

const partnerQuestions = [
  [
    "Who can become a Growth Partner?",
    "Anyone who knows a business that could use Sennexa’s services can register interest. Participation is subject to the programme’s eligibility terms.",
  ],
  [
    "How does the programme work?",
    "Register interest and introduce a business with its permission. Sennexa speaks directly with the prospect and assesses whether there is a fit.",
  ],
  [
    "What is the commission rate?",
    `The fixed rate is ${commission} of eligible net service revenue. There are no higher tiers.`,
  ],
  [
    "When does commission become payable?",
    "Only after the referred client has paid Sennexa in full, subject to official eligibility and payment terms.",
  ],
  [
    "Which services qualify?",
    "Website development, software, automation, SEO, digital marketing, branding, IT infrastructure and other Sennexa services may qualify. Confirm eligibility with Sennexa under the official terms.",
  ],
  [
    "What if the referred client does not proceed?",
    "No commission is payable when the business does not proceed with an eligible project and pay in full.",
  ],
  [
    "Can I refer more than one client?",
    "You can introduce more than one business. Each introduction is considered separately under the programme terms.",
  ],
];

function RegisterAction() {
  return (
    <a
      className="action action-primary"
      href={emailLink(
        "Growth Partner registration interest",
        "Hello Sennexa,\n\nI’m interested in becoming a Growth Partner.\n\nFull name:\nPhone number:\n\nPlease share the official eligibility and payment terms.\n",
      )}
    >
      Register your interest <ArrowUpRight size={17} aria-hidden />
    </a>
  );
}

export function PartnersPage() {
  return (
    <>
      <PageHero
        label="Growth Partners"
        title={
          <>
            Your network has value. <em>Earn from it.</em>
          </>
        }
        description={partnerIntro}
      >
        <div className="action-row">
          <RegisterAction />
          <a className="action action-secondary" href="#referral">
            Make an introduction <ArrowRight size={17} aria-hidden />
          </a>
        </div>
      </PageHero>
      <section className="section">
        <div className="wrap partner-banner">
          <div>
            <Eyebrow>WHY BECOME A GROWTH PARTNER?</Eyebrow>
            <h2>
              Make an introduction. <em>We’ll take it from there.</em>
            </h2>
            <p>
              Connect a business you know with a team that can help. You don’t need to scope the
              work or manage the project.
            </p>
            <p>
              Business owners, consultants and other people with a professional network can register
              interest and ask about eligibility.
            </p>
          </div>
          <div className="partner-rate">
            <Handshake size={26} aria-hidden />
            <strong>{commission}</strong>
            <span className="mono">FIXED REFERRAL COMMISSION</span>
            <p>{partnerEligibility}</p>
          </div>
        </div>
      </section>
      <section className="section industry-section">
        <div className="wrap">
          <SectionIntro
            label="THE REFERRAL PROCESS"
            title={
              <>
                From introduction <em>to commission.</em>
              </>
            }
          />
          <ol className="referral-steps">
            {referralSteps.map(([title, text], index) => (
              <li key={title}>
                <span className="mono accent">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="eligibility">
            <Eyebrow>ELIGIBLE SERVICES</Eyebrow>
            <h3>What can you refer?</h3>
            <p>
              Website development, software, automation, SEO, digital marketing, branding, IT
              infrastructure and other services may qualify under the official terms.
            </p>
            <Action to="/services" variant="text">
              View our services
            </Action>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap form-layout">
          <BriefForm kind="referral" />
          <aside className="contact-details">
            <span className="mono accent">BEFORE YOU REFER</span>
            <h2>Ask first.</h2>
            <p>
              Please make sure the potential client is happy for Sennexa to contact them. This form
              prepares a message; it does not register or track your referral automatically.
            </p>
            <a
              href={emailLink(
                "Growth Partner programme terms",
                "Hello Sennexa,\n\nPlease share the official Growth Partner programme terms.\n",
              )}
            >
              Request the official terms <ArrowUpRight size={16} aria-hidden />
            </a>
          </aside>
        </div>
      </section>
      <section className="section">
        <div className="wrap faq">
          <SectionIntro label="COMMON QUESTIONS" title="Growth Partner FAQs." />
          {partnerQuestions.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Plus size={18} aria-hidden />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="section closing">
        <div className="wrap closing-frame">
          <Eyebrow>GROWTH PARTNERS</Eyebrow>
          <h2>Know someone we can help?</h2>
          <p>Ask for the programme terms and tell us you’d like to take part.</p>
          <RegisterAction />
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title={
          <>
            Let’s engineer <em>what’s next.</em>
          </>
        }
        description="Tell us about the opportunity or challenge you’re working on. You can review your brief before sending it by email or WhatsApp."
      />
      <section className="section">
        <div className="wrap form-layout">
          <BriefForm kind="project" />
          <ContactDetails />
        </div>
      </section>
    </>
  );
}

export function PrivacyPage() {
  return (
    <>
      <PageHero
        label="Privacy"
        title={
          <>
            Your enquiry <em>and privacy.</em>
          </>
        }
        description="You control what you share when you contact Sennexa Technologies."
      />
      <section className="section">
        <div className="wrap prose">
          <h2>What happens to your form details?</h2>
          <p>
            Project and referral forms prepare a message in your browser. The site does not save or
            submit these details. If you open email or WhatsApp, the details are passed to that app
            so you can review and send them.
          </p>
          <h2>What should you share?</h2>
          <p>
            Only include details needed for us to understand your enquiry. Do not send sensitive or
            confidential information through these forms. Get permission before sharing someone
            else’s contact details for a referral.
          </p>
          <h2>How can you reach us?</h2>
          <p>
            For questions about information you’ve shared, email{" "}
            <a href={`mailto:${business.email}`}>{business.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <PageHero
      label="Page not found"
      title={
        <>
          That page <em>isn’t here.</em>
        </>
      }
      description="The address may have changed. Go back to the homepage or contact us if you’re looking for something specific."
    >
      <Action to="/" icon="left">
        Back to Home
      </Action>
    </PageHero>
  );
}
