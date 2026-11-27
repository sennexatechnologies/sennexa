import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  Globe2,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router";
import { asset, business } from "./business";
import type { ReactNode } from "react";

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Sennexa Technologies home">
      <img src={asset("sennexa-symbol.webp")} width="28" height="34" alt="" />
      <img src={asset("sennexa-wordmark.webp")} width="106" height="25" alt="" />
    </Link>
  );
}

export function Action({
  to,
  children,
  variant = "primary",
  icon = "right",
  className = "",
  onClick,
}: {
  to: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "text";
  icon?: "right" | "up" | "down" | "left";
  className?: string;
  onClick?: () => void;
}) {
  const Icon = { right: ArrowRight, up: ArrowUpRight, down: ArrowDownRight, left: ArrowLeft }[icon];
  return (
    <Link to={to} className={`action action-${variant} ${className}`} onClick={onClick}>
      {children}
      <Icon size={17} aria-hidden />
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <span aria-hidden />
      {children}
    </div>
  );
}

export function SectionIntro({
  label,
  title,
  text,
}: {
  label: string;
  title: ReactNode;
  text?: string;
}) {
  return (
    <div className="section-intro">
      <div>
        <Eyebrow>{label}</Eyebrow>
        <h2>{title}</h2>
      </div>
      {text && <p>{text}</p>}
    </div>
  );
}

export function PageHero({
  label,
  title,
  description,
  children,
}: {
  label: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <ChevronRight size={13} aria-hidden />
          <span>{label}</span>
        </div>
        <Eyebrow>{label}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </div>
    </section>
  );
}

export function TrustStrip() {
  const items = [
    { icon: CalendarDays, text: `Established ${business.founded}`, caption: "COMPANY ESTABLISHED" },
    { icon: MapPin, text: business.location, caption: "BASED IN EAST AFRICA" },
    { icon: ShieldCheck, text: business.certification, caption: "PUBLIC PROCUREMENT" },
    { icon: Globe2, text: "Real Client Work", caption: "DESIGNED & DELIVERED" },
  ];
  return (
    <section className="trust" aria-label="Company credentials">
      <div className="wrap trust-grid">
        {items.map(({ icon: Icon, text, caption }) => (
          <div className="trust-item" key={text}>
            <Icon size={24} strokeWidth={1.5} aria-hidden />
            <div>
              <strong>{text}</strong>
              <small>{caption}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="section closing">
      <div className="wrap closing-frame">
        <Eyebrow>THE NEXT MOVE</Eyebrow>
        <h2>
          Let’s engineer
          <br /> what’s next.
        </h2>
        <p>
          Building your digital presence or improving the way your business runs? Let’s identify
          where technology can make a difference.
        </p>
        <Action to="/contact" icon="up">
          Start a Project
        </Action>
      </div>
    </section>
  );
}
