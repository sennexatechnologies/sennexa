import { useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { asset } from "./business";
import type { Deliverable, ImageMedia, Media, VideoMedia } from "./projects";

export const projectSizes = "(max-width: 680px) 92vw, (max-width: 1100px) 60vw, 760px";

export function AssetImage({
  image,
  sizes = projectSizes,
  priority = false,
  decorative = false,
}: {
  image: ImageMedia;
  sizes?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  return (
    <img
      src={asset(image.src)}
      srcSet={
        image.smaller
          ? `${asset(image.smaller.src)} ${image.smaller.width}w, ${asset(image.src)} ${image.width}w`
          : undefined
      }
      sizes={image.smaller ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={decorative ? "" : image.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

export function ExternalAction({
  href,
  children,
  variant = "text",
}: {
  href: string;
  children: ReactNode;
  variant?: "text" | "secondary";
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`action action-${variant}`}>
      {children}
      <ArrowUpRight size={17} aria-hidden />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function BrowserWindow({
  image,
  url,
  sizes,
  priority,
  decorative,
}: {
  image: ImageMedia;
  url?: string;
  sizes?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  return (
    <div className="portfolio-browser">
      <div className="browser-bar" aria-hidden>
        <span className="browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span>
          {url && <LockKeyhole size={10} />}
          {url ? new URL(url).hostname.replace(/^www\./, "") : "Website preview"}
        </span>
        <span className="portfolio-browser-mark">/</span>
      </div>
      <div className="browser-content">
        <AssetImage image={image} sizes={sizes} priority={priority} decorative={decorative} />
      </div>
    </div>
  );
}

const isImage = (item: Media): item is ImageMedia =>
  item.type === "image" || item.type === "website-screenshot";
const isVideo = (item: Media): item is VideoMedia =>
  item.type === "video" || item.type === "website-recording";

export function ProjectVideo({ video }: { video: VideoMedia }) {
  return (
    <figure className="portfolio-video">
      <video
        src={asset(video.src)}
        poster={video.poster ? asset(video.poster) : undefined}
        aria-label={video.title}
        controls
        playsInline
        preload="none"
      >
        {video.captions && (
          <track kind="captions" src={asset(video.captions)} srcLang="en" label="English" />
        )}
        <a href={asset(video.src)}>Open video</a>
      </video>
      <figcaption className="mono">{video.title}</figcaption>
    </figure>
  );
}

function WebsiteComparison({ before, after }: { before: ImageMedia; after: ImageMedia }) {
  const [position, setPosition] = useState(50);
  const aligned = Math.abs(before.width / before.height - after.width / after.height) < 0.06;
  return (
    <figure className="portfolio-comparison">
      <figcaption className="mono">
        <span>Original website</span>
        <span>Redesigned website</span>
      </figcaption>
      {aligned ? (
        <>
          <div
            className="portfolio-compare-overlay"
            style={{ "--split": `${position}%` } as CSSProperties}
          >
            <AssetImage image={before} />
            <AssetImage image={after} />
            <span aria-hidden />
          </div>
          <label>
            <span className="mono">Reveal redesigned website</span>
            <input
              type="range"
              min={0}
              max={100}
              value={position}
              onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
              aria-valuetext={`${position}% redesigned website visible`}
            />
          </label>
        </>
      ) : (
        <div className="portfolio-compare-pair">
          <AssetImage image={before} />
          <AssetImage image={after} />
        </div>
      )}
    </figure>
  );
}

function WebsiteShowcase({
  deliverable,
  images,
}: {
  deliverable: Deliverable;
  images: ImageMedia[];
}) {
  const desktop = images.find((image) => image.view === "desktop") ?? deliverable.thumbnail;
  const mobile = images.find((image) => image.view === "mobile");
  const before = images.find((image) => image.view === "before");
  const details = images.filter(
    (image) => image !== desktop && image !== mobile && image !== before,
  );
  return (
    <>
      {desktop && (
        <div className={`portfolio-website-stage ${mobile ? "portfolio-website-has-mobile" : ""}`}>
          <BrowserWindow image={desktop} url={deliverable.externalUrl} />
          {mobile && (
            <figure className="portfolio-mobile-frame">
              <AssetImage image={mobile} sizes="(max-width: 680px) 24vw, 190px" />
            </figure>
          )}
        </div>
      )}
      {desktop && before && deliverable.type === "transformation" && (
        <WebsiteComparison before={before} after={desktop} />
      )}
      {details.length > 0 && <MediaGallery images={details} />}
    </>
  );
}

function DocumentShowcase({ images, stationery }: { images: ImageMedia[]; stationery: boolean }) {
  const grouped = images.some((image) => image.comparisonGroup);
  const groups = grouped
    ? ([
        { id: "before", label: "BEFORE / ORIGINAL EDITION", items: images.filter((image) => image.comparisonGroup === "before") },
        { id: "after", label: "AFTER / REDESIGNED EDITION", items: images.filter((image) => image.comparisonGroup === "after") },
      ].filter((group) => group.items.length > 0))
    : [{ id: "all", label: "DOCUMENT PREVIEW", items: images }];

  return (
    <div className={`portfolio-document-stage ${stationery ? "portfolio-stationery" : ""} ${grouped ? "portfolio-document-comparison" : ""}`}>
      {groups.map((group) => (
        <section className={`portfolio-document-group portfolio-document-group-${group.id}`} key={group.id}>
          {grouped && <h4 className="mono">{group.label}</h4>}
          <div className="portfolio-document-group-grid">
            {group.items.map((image, index) => (
              <figure key={image.src}>
                <a
                  href={asset(image.src)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open full-size ${stationery ? "stationery" : "document"} preview${group.items.length > 1 ? `, item ${index + 1}` : ""} (opens in a new tab)`}
                >
                  <AssetImage image={image} sizes="(max-width: 680px) 68vw, 390px" />
                </a>
                <figcaption className="mono">
                  {image.caption ?? `PAGE ${String(index + 1).padStart(2, "0")}`}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function MediaGallery({ images }: { images: readonly ImageMedia[] }) {
  return (
    <div className="portfolio-gallery">
      {images.map((image) => (
        <figure key={image.src}>
          <AssetImage image={image} />
          {image.caption && <figcaption className="mono">{image.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

export function MediaCollection({ media }: { media: readonly Media[] }) {
  const images = media.filter(isImage);
  return (
    <>
      {images.length > 0 && <MediaGallery images={images} />}
      {media.filter(isVideo).map((video) => (
        <ProjectVideo key={video.src} video={video} />
      ))}
      {media.map((item) => {
        if (item.type === "pdf") {
          return (
            <ExternalAction key={item.src} href={asset(item.src)}>
              {item.title} (PDF)
            </ExternalAction>
          );
        }
        if (item.type === "external-website") {
          return (
            <ExternalAction key={item.url} href={item.url}>
              {item.title}
            </ExternalAction>
          );
        }
        return null;
      })}
    </>
  );
}

export function DeliverableMedia({ deliverable }: { deliverable: Deliverable }) {
  const { type, identity, thumbnail, mediaAssets, externalUrl } = deliverable;
  const images = mediaAssets.filter(isImage);
  const visuals = images.length ? images : thumbnail ? [thumbnail] : [];
  const isWebsite = type === "website" || type === "transformation";
  const isDocument = type === "corporate-document" || type === "stationery";
  return (
    <div className="portfolio-deliverable-media">
      {isWebsite && visuals.length > 0 && (
        <WebsiteShowcase deliverable={deliverable} images={visuals} />
      )}
      {isDocument && visuals.length > 0 && (
        <DocumentShowcase images={visuals} stationery={type === "stationery"} />
      )}
      {type === "identity" && identity && (
        <div className="portfolio-identity">
          {identity.colours?.map((colour) => (
            <div key={colour.value}>
              <span style={{ backgroundColor: colour.value }} aria-hidden />
              <b>{colour.name}</b> <span className="mono">{colour.value}</span>
            </div>
          ))}
          {identity.typography && <p>Typography: {identity.typography}</p>}
        </div>
      )}
      <MediaCollection
        media={
          isWebsite || isDocument
            ? mediaAssets.filter((item) => !isImage(item))
            : [...visuals, ...mediaAssets.filter((item) => !isImage(item))]
        }
      />
      {type === "stationery" && visuals.length === 1 && (
        <ExternalAction href={asset(visuals[0].src)} variant="secondary">
          Open full-size {deliverable.title.toLowerCase()}
        </ExternalAction>
      )}
      {externalUrl && <ExternalAction href={externalUrl}>Visit live website</ExternalAction>}
    </div>
  );
}
