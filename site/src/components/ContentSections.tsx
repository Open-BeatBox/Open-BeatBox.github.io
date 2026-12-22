"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import { FeatureCard, LinkItem, Section, Step } from "@/types/content";
import "./ContentSections.css";
import ContactForm from "./ContactForm";

type Props = {
  sections?: Section[];
};

const isVideoSrc = (src: string) => /\.(mp4|webm|mov)$/i.test(src);

// Media that used to be animated GIFs are now MP4. Both render into the same
// fixed-size .media-image box, so callers do not care which one a src is.
const MediaFill = ({
  src,
  alt,
  sizes,
}: {
  src: string;
  alt: string;
  sizes: string;
}) =>
  isVideoSrc(src) ? (
    <video
      src={src}
      poster={src.replace(/\.(mp4|webm|mov)$/i, ".jpg")}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      aria-label={alt}
      className="media-video"
    />
  ) : (
    <Image src={src} alt={alt} fill sizes={sizes} className="media-img" />
  );

const markdownPlugins = [remarkGfm];
const rehypePlugins = [rehypeRaw, rehypeSanitize];

const isExternalHref = (href?: string) => Boolean(href && /^https?:\/\//i.test(href));

const MarkdownLink = (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a
    {...props}
    className="link"
    target={isExternalHref(props.href) ? "_blank" : undefined}
    rel={isExternalHref(props.href) ? "noopener noreferrer" : undefined}
  />
);

const InlineMarkdown = ({ text, className }: { text: string; className?: string }) => (
  <ReactMarkdown
    remarkPlugins={markdownPlugins}
    rehypePlugins={rehypePlugins}
    components={{
      a: MarkdownLink,
      p: ({ children }) => <span className={className}>{children}</span>,
    }}
  >
    {text}
  </ReactMarkdown>
);

const SectionIntro = ({
  title,
  subtitle,
}: {
  title?: string;
  subtitle?: string;
}) => (
  <>
    {title && <h2 className="section-title">{title}</h2>}
    {subtitle && <p className="section-subtitle">{subtitle}</p>}
  </>
);

const isRichStep = (step: Step): step is Exclude<Step, string> =>
  typeof step === "object";

const ResourceLink = ({ link }: { link: LinkItem }) => {
  const external = isExternalHref(link.href);
  return (
    <a
      href={link.href}
      className="resource-card"
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      <span className="resource-card-label">{link.label}</span>
      {link.note && (
        <span className="resource-card-note">
          <InlineMarkdown text={link.note} />
        </span>
      )}
      <span className="resource-card-arrow" aria-hidden>
        {external ? "\u2197" : "\u2192"}
      </span>
    </a>
  );
};

const FeatureCardView = ({
  card,
  variant = "default",
}: {
  card: FeatureCard;
  variant?: "default" | "audience" | "resources" | "accent";
}) => {
  const content = (
    <>
      <div className="card-heading-row">
        {card.icon && (
          <span className="card-icon" aria-hidden>
            {card.icon}
          </span>
        )}
        <div>
          {card.eyebrow && <p className="card-eyebrow">{card.eyebrow}</p>}
          <h3 className="card-title">{card.title}</h3>
        </div>
      </div>
      <p className="card-body">
        <InlineMarkdown text={card.body} />
      </p>
      {card.links && card.links.length > 0 && (
        <div className="card-link-list">
          {card.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="link"
              target={isExternalHref(link.href) ? "_blank" : undefined}
              rel={isExternalHref(link.href) ? "noopener noreferrer" : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
      {card.href && (
        <span className="card-cta">
          {card.ctaLabel || "Open"}
          <span aria-hidden>&#8594;</span>
        </span>
      )}
    </>
  );

  const className = `glass-card impact-card impact-card-${variant}`;
  const style = card.color ? { background: card.color } : undefined;

  if (card.href) {
    const external = isExternalHref(card.href);
    return (
      <a
        href={card.href}
        className={className}
        style={style}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return <div className={className} style={style}>{content}</div>;
};

const ContentSections: React.FC<Props> = ({ sections }) => {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(
    null
  );
  const [siteOrigin, setSiteOrigin] = useState<string>("");
  const galleryRefs = useRef(new Map<string, HTMLDivElement | null>());

  useEffect(() => {
    setSiteOrigin(window.location.origin);
  }, []);

  const openLightbox = useCallback((src: string, alt: string) => {
    setLightbox({ src, alt });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const scrollGallery = useCallback((key: string, direction: "left" | "right") => {
    const node = galleryRefs.current.get(key);
    if (!node) return;
    const delta = direction === "left" ? -node.clientWidth : node.clientWidth;
    node.scrollBy({ left: delta, behavior: "smooth" });
  }, []);

  if (!sections?.length) return null;

  return (
    <div className="content-sections space-y-10">
      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true">
          <button className="lightbox-close" onClick={closeLightbox} type="button">
            Close
          </button>
          <div className="lightbox-backdrop" onClick={closeLightbox} />
          <div className="lightbox-content">
            {isVideoSrc(lightbox.src) ? (
              <video
                src={lightbox.src}
                poster={lightbox.src.replace(/\.(mp4|webm|mov)$/i, ".jpg")}
                autoPlay
                loop
                muted
                playsInline
                controls
                aria-label={lightbox.alt}
                className="lightbox-video"
              />
            ) : (
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                sizes="100vw"
                className="lightbox-image"
                priority
              />
            )}
          </div>
        </div>
      )}
      {sections.map((section, index) => {
        const key = `${section.type}-${index}`;
        switch (section.type) {
          case "brandShowcase": {
            const isImageShowcase = /\.(gif|png|jpe?g|webp|avif|svg)$/i.test(
              section.video
            );
            return (
              <section key={key} className="brand-showcase">
                <div className="brand-showcase-copy">
                  {section.logo && (
                    <>
                      <Image
                        src={section.logo}
                        alt="Open-BEATBox logo"
                        width={112}
                        height={112}
                        className="brand-showcase-logo logo-light"
                        priority={index === 0}
                      />
                      <Image
                        src="/images/beatbox-logo-dark.png"
                        alt="Open-BEATBox logo"
                        width={112}
                        height={112}
                        className="brand-showcase-logo logo-dark"
                        priority={index === 0}
                      />
                    </>
                  )}
                  <div>
                    <h1 className="brand-showcase-title">{section.title}</h1>
                    {section.subtitle && (
                      <p className="brand-showcase-subtitle">{section.subtitle}</p>
                    )}
                    {section.kicker && (
                      <p className="brand-showcase-kicker">{section.kicker}</p>
                    )}
                  </div>
                </div>
                <div className="brand-showcase-video-frame">
                  {isImageShowcase ? (
                    <img
                      src={section.video}
                      alt=""
                      className="brand-showcase-video"
                    />
                  ) : (
                    <video
                      src={section.video}
                      poster={section.poster}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className="brand-showcase-video"
                    />
                  )}
                </div>
              </section>
            );
          }
          case "quickLinks":
            return (
              <section key={key} className="quick-links-section" aria-label="Primary links">
                <SectionIntro title={section.title} />
                <div className={`quick-link-grid quick-link-grid-${section.variant || "default"}`}>
                  {section.items.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className={`quick-link-button quick-link-button-${section.variant || "default"}`}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    >
                      {section.variant === "emoji" ? (
                        <span className="quick-link-emoji" aria-hidden>
                          <Image
                            src={item.image}
                            alt=""
                            width={64}
                            height={64}
                            className="quick-link-emoji-img"
                          />
                        </span>
                      ) : (
                        <span className="quick-link-image-wrap">
                          <Image
                            src={item.image}
                            alt={item.alt}
                            fill
                            sizes="(max-width: 640px) 45vw, 220px"
                            className="quick-link-image"
                          />
                        </span>
                      )}
                      <span className="quick-link-label">{item.label}</span>
                    </a>
                  ))}
                </div>
              </section>
            );
          case "mediaSplit":
            return (
              <section key={key} className="section section-split">
                <SectionIntro title={section.title} />
                <div className="split-grid">
                  <div className="split-content">
                    {section.eyebrow && (
                      <p className="section-eyebrow">{section.eyebrow}</p>
                    )}
                    {section.body && (
                      <p className="text-slate-200">{section.body}</p>
                    )}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="bullet-list">
                        {section.bullets.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div
                    className={`media-grid${
                      section.media.length === 1 ? " media-grid-single" : ""
                    }`}
                  >
                    {section.media.map((item) => (
                      <figure key={item.src} className="media-card group">
                        <div className="media-image">
                          <MediaFill
                            src={item.src}
                            alt={item.alt}
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                          <button
                            className="media-zoom"
                            type="button"
                            onClick={() => openLightbox(item.src, item.alt)}
                            aria-label={`Zoom ${item.alt}`}
                          />
                        </div>
                        {item.caption && (
                          <figcaption className="media-caption">
                            {item.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </div>
              </section>
            );
          case "iconGrid":
            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} subtitle={section.subtitle} />
                <div className="icon-grid">
                    {section.items.map((item) => (
                      <div key={item.title} className="icon-card">
                        <span className="icon-badge" aria-hidden>
                          {item.icon}
                        </span>
                      <h3 className="card-title">{item.title}</h3>
                      <p className="card-body">{item.body}</p>
                    </div>
                  ))}
                </div>
                {section.media && section.media.length > 0 && (
                  <div className="media-strip">
                    {section.media.map((item) => (
                      <figure key={item.src} className="media-card group">
                        <div className="media-image">
                          <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="media-img"
                          />
                          <button
                            className="media-zoom"
                            type="button"
                            onClick={() => openLightbox(item.src, item.alt)}
                            aria-label={`Zoom ${item.alt}`}
                          />
                        </div>
                        {item.caption && (
                          <figcaption className="media-caption">
                            {item.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                )}
              </section>
            );
          case "mediaGrid":
            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} subtitle={section.subtitle} />
                <div className="media-grid tech-grid">
                  {section.items.map((item) => (
                    <figure key={item.image} className="media-card tech-card group">
                      <div className="media-image">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 33vw"
                          className="media-img"
                        />
                        <button
                          className="media-zoom"
                          type="button"
                          onClick={() => openLightbox(item.image, item.title)}
                          aria-label={`Zoom ${item.title}`}
                        />
                      </div>
                      <figcaption className="media-caption">
                        <span className="font-semibold text-white">
                          {item.title}
                        </span>
                        {item.body && (
                          <span className="mt-1 block text-sm text-slate-300">
                            <InlineMarkdown text={item.body} />
                          </span>
                        )}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            );
          case "featureCards":
            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} subtitle={section.subtitle} />
                <div className="card-grid">
                  {section.cards.map((card) => (
                    <FeatureCardView key={card.title} card={card} />
                  ))}
                </div>
              </section>
            );
          case "stats":
            return (
              <section key={key} className="section section-tight">
                <SectionIntro title={section.title} subtitle={section.subtitle} />
                <div className="stats-strip">
                  {section.items.map((item) => (
                    <div key={`${item.value}-${item.label}`} className="stat-card">
                      <p className="stat-value">{item.value}</p>
                      <p className="stat-label">{item.label}</p>
                      {item.body && (
                        <ReactMarkdown
                          remarkPlugins={markdownPlugins}
                          rehypePlugins={rehypePlugins}
                          components={{ a: MarkdownLink }}
                          className="stat-body"
                        >
                          {item.body}
                        </ReactMarkdown>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          case "updates":
            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} />
                <ul className="space-y-3">
                  {section.items.map((item) => (
                    <li key={item.label} className="glass-row">
                      {item.href ? (
                        <a href={item.href} className="link" target="_blank" rel="noreferrer">
                          {item.label}
                        </a>
                      ) : (
                        <span>{item.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            );
          case "text":
            return (
              <section key={key} className="section prose prose-invert max-w-none">
                <SectionIntro title={section.title} />
                {section.body && (
                  <ReactMarkdown
                    remarkPlugins={markdownPlugins}
                    rehypePlugins={rehypePlugins}
                    components={{ a: MarkdownLink }}
                  >
                    {section.body}
                  </ReactMarkdown>
                )}
              </section>
            );
          case "list":
            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} />
                <ul className="list-disc space-y-2 pl-5 text-slate-200">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            );
          case "pipeline":
            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} />
                <div className="pipeline">
                  {section.steps.map((step, idx) => (
                    <div key={`${step}-${idx}`} className="pipeline-step">
                      <span className="pipeline-index">{idx + 1}</span>
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
              </section>
            );
          case "viewer": {
            const resolvedEmbedUrl = (() => {
              if (section.embedUrl) return section.embedUrl;
              if (section.sourcePath && siteOrigin) {
                const absoluteSrc = new URL(section.sourcePath, siteOrigin).toString();
                return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
                  absoluteSrc
                )}`;
              }
              return "";
            })();

            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} subtitle={section.subtitle} />
                {(section.downloadHref || section.downloadLabel) && (
                  <div className="viewer-toolbar">
                    {section.downloadHref ? (
                      <a
                        href={section.downloadHref}
                        className="link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {section.downloadLabel || "Download presentation"}
                      </a>
                    ) : (
                      <span className="text-slate-300">
                        {section.downloadLabel || "Download presentation"}
                      </span>
                    )}
                  </div>
                )}
                {resolvedEmbedUrl ? (
                  <div className="viewer-frame">
                    <iframe
                      src={resolvedEmbedUrl}
                      title={section.title || "Embedded presentation"}
                      className="viewer-iframe"
                      loading="lazy"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="viewer-frame flex items-center justify-center p-6 text-sm text-slate-300">
                    Loading presentation preview…
                  </div>
                )}
                {section.note && (
                  <p className="viewer-note">{section.note}</p>
                )}
              </section>
            );
          }
          case "video":
            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} />
                {section.ctaHref && (
                  <div className="section-cta section-cta-prominent">
                    <a
                      href={section.ctaHref}
                      className="section-button"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {section.ctaLabel || "Open related document"}
                      <span aria-hidden>&#8594;</span>
                    </a>
                  </div>
                )}
                {section.subtitle && (
                  <p className="section-subtitle">{section.subtitle}</p>
                )}
                <div className="video-frame">
                  <video
                    src={section.src}
                    poster={section.poster}
                    controls
                    preload="metadata"
                    className="video-element"
                  />
                </div>
                {section.caption && (
                  <p className="mt-3 text-sm text-slate-300">{section.caption}</p>
                )}
              </section>
            );
          case "gallery":
            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} subtitle={section.subtitle} />
                <div className="gallery-shell">
                  <button
                    className="gallery-control"
                    type="button"
                    onClick={() => scrollGallery(key, "left")}
                    aria-label="Scroll gallery left"
                  >
                    &#8592;
                  </button>
                  <div
                    className="gallery-track"
                    ref={(node) => {
                      galleryRefs.current.set(key, node);
                    }}
                  >
                    {section.items.map((item) => (
                      <figure key={item.src} className="gallery-card group">
                        <div className="media-image">
                          <MediaFill
                            src={item.src}
                            alt={item.alt}
                            sizes="(max-width: 768px) 80vw, 320px"
                          />
                          <button
                            className="media-zoom"
                            type="button"
                            onClick={() => openLightbox(item.src, item.alt)}
                            aria-label={`Zoom ${item.alt}`}
                          />
                        </div>
                        {item.caption && (
                          <figcaption className="media-caption">
                            {item.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                  <button
                    className="gallery-control"
                    type="button"
                    onClick={() => scrollGallery(key, "right")}
                    aria-label="Scroll gallery right"
                  >
                    &#8594;
                  </button>
                </div>
                {section.ctaHref && (
                  <div className="section-cta">
                    <a
                      href={section.ctaHref}
                      className="section-button"
                      target={section.ctaHref.startsWith("http") ? "_blank" : undefined}
                      rel={section.ctaHref.startsWith("http") ? "noreferrer" : undefined}
                    >
                      {section.ctaLabel || "Open gallery"}
                      <span aria-hidden>&#8594;</span>
                    </a>
                  </div>
                )}
              </section>
            );
          case "columns":
            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} />
                <div className={`grid gap-6 md:grid-cols-2 ${section.columns.length >= 3 ? "lg:grid-cols-3" : ""}`}>
                  {section.columns.map((col) => (
                    <div key={col.heading} className="glass-card">
                      <h3 className="card-title">{col.heading}</h3>
                      <ReactMarkdown
                        remarkPlugins={markdownPlugins}
                        rehypePlugins={rehypePlugins}
                        className="prose prose-invert max-w-none"
                      >
                        {col.body}
                      </ReactMarkdown>
                    </div>
                  ))}
                </div>
              </section>
            );
          case "roadmap":
            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} />
                <div className="timeline">
                  {section.items.map((item) => (
                    <div key={item.label} className="timeline-item">
                      <div className="timeline-dot" />
                      <div>
                        <p className="font-semibold text-white">{item.label}</p>
                        {item.description && (
                          <p className="text-sm text-slate-300">
                            <InlineMarkdown text={item.description} />
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          case "cards":
            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} subtitle={section.subtitle} />
                <div className={`card-grid card-grid-${section.variant || "default"}`}>
                  {section.cards.map((card) => (
                    <FeatureCardView
                      key={card.title}
                      card={card}
                      variant={section.variant || "default"}
                    />
                  ))}
                </div>
                {section.note && (
                  <p className="mt-4 text-sm text-slate-300">{section.note}</p>
                )}
              </section>
            );
          case "warning":
            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} />
                <div className="warning-box">
                  <ReactMarkdown
                    remarkPlugins={markdownPlugins}
                    rehypePlugins={rehypePlugins}
                    className="prose prose-invert max-w-none"
                  >
                    {section.body}
                  </ReactMarkdown>
                </div>
              </section>
            );
          case "steps":
            return (
              <section key={key} className="section section-tight">
                <SectionIntro title={section.title} subtitle={section.subtitle} />
                <ol className="ordered-steps workflow-steps">
                  {section.steps.map((step, idx) => (
                    <li
                      key={`${isRichStep(step) ? step.title : step}-${idx}`}
                      className="glass-card workflow-step"
                    >
                      <span className="badge">{idx + 1}</span>
                      <div className="workflow-step-copy">
                        {isRichStep(step) ? (
                          <>
                            <h3 className="workflow-step-title">
                              {step.icon && <span aria-hidden>{step.icon}</span>}
                              {step.title}
                            </h3>
                            {step.body && (
                              <p>
                                <InlineMarkdown text={step.body} />
                              </p>
                            )}
                            {step.href && (
                              <a
                                href={step.href}
                                className="link"
                                target={step.href.startsWith("http") ? "_blank" : undefined}
                                rel={step.href.startsWith("http") ? "noreferrer" : undefined}
                              >
                                {step.ctaLabel || "Open"}
                              </a>
                            )}
                          </>
                        ) : (
                          <span>{step}</span>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            );
          case "links":
            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} subtitle={section.subtitle} />
                <div className="resource-grid">
                  {section.links.map((link) => (
                    <ResourceLink key={link.label} link={link} />
                  ))}
                </div>
              </section>
            );
          case "faq":
            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} />
                <div className="space-y-3">
                  {section.items.map((item) => (
                    <details key={item.question} className="glass-card">
                      <summary className="cursor-pointer text-lg font-semibold text-white">
                        {item.question}
                      </summary>
                      <ReactMarkdown
                        remarkPlugins={markdownPlugins}
                        rehypePlugins={rehypePlugins}
                        components={{ a: MarkdownLink }}
                        className="mt-2 text-slate-200"
                      >
                        {item.answer}
                      </ReactMarkdown>
                    </details>
                  ))}
                </div>
              </section>
            );
          case "contactForm":
            return (
              <section key={key} className="section">
                <SectionIntro title={section.title} />
                <div className="glass-card">
                  <p className="mb-4 text-sm text-slate-200">
                    Send a message and we will follow up shortly.
                  </p>
                  <ContactForm fields={section.fields} />
                </div>
              </section>
            );
          default:
            return null;
        }
      })}
    </div>
  );
};

export default ContentSections;
