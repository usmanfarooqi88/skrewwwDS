import type { Metadata } from "next";
import Link from "next/link";
import { getComponentHref } from "@/lib/routes";
import { absoluteUrl, siteConfig } from "@/lib/site-config";
import { pageSocialMetadata } from "@/lib/social-metadata";

const freeCount = siteConfig.figmaFreeComponentCount;
const proCount = siteConfig.figmaProComponentCount;

const title = `Free Figma Design System (${freeCount} Components) — ${siteConfig.shortName}`;
const description = `A free Figma design system file with ${freeCount} components, plus color, typography, spacing and accessibility pages. Matching React components, and ${proCount} components in Pro.`;
const url = absoluteUrl("/figma");

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  ...pageSocialMetadata({ title, description, url }),
};

/**
 * Component sections of the Free Figma file, under their Figma names (read
 * 2026-12-27; total must match siteConfig.figmaFreeComponentCount). `slug`
 * is the React docs page, omitted where there is none.
 */
const freeFigmaComponents: { group: string; items: { name: string; slug?: string }[] }[] = [
  {
    group: "Actions",
    items: [
      { name: "Button", slug: "button" },
      { name: "Icon Button" },
      { name: "Link", slug: "link" },
    ],
  },
  {
    group: "Forms",
    items: [
      { name: "Text Input", slug: "text-input" },
      { name: "Checkbox", slug: "checkbox" },
      { name: "Switch", slug: "switch" },
      { name: "Select", slug: "select" },
    ],
  },
  {
    group: "Navigation",
    items: [
      { name: "Tabs", slug: "tabs" },
      { name: "Breadcrumbs", slug: "breadcrumb" },
      { name: "Pagination", slug: "pagination" },
      { name: "Menu", slug: "menu" },
    ],
  },
  {
    group: "Feedback",
    items: [
      { name: "Badge", slug: "badge" },
      { name: "Alert", slug: "alert" },
      { name: "Toast", slug: "toast" },
      { name: "Spinner", slug: "spinner" },
    ],
  },
  {
    group: "Containers & Overlays",
    items: [
      { name: "Card", slug: "card" },
      { name: "Accordion", slug: "accordion" },
      { name: "Dialog", slug: "dialog" },
      { name: "Popover", slug: "popover" },
    ],
  },
  {
    group: "Content & Data",
    items: [
      { name: "Avatar", slug: "avatar" },
      { name: "Tag", slug: "tag" },
      { name: "List Item", slug: "list-item" },
      { name: "Calendar", slug: "calendar-grid" },
    ],
  },
];

const foundations = [
  "Colors",
  "Typography",
  "Spacing & Grid",
  "Shape",
  "Surface",
  "Elevation",
  "Motion",
  "Iconography (Phosphor)",
  "Accessibility",
];

const primaryLink =
  "inline-flex items-center rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white";
const secondaryLink =
  "inline-flex items-center rounded-lg border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700";
const heading = "font-mono text-sm font-semibold uppercase tracking-wide text-ink-500";

export default function FigmaPage() {
  return (
    <div className="mx-auto max-w-3xl px-8 py-10 sm:py-16">
      <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
        Free Figma design system
      </h1>
      <p className="mt-3 text-base text-ink-600">
        The Skrewww free Figma file gives you {freeCount} components and the foundations behind
        them. Linked names open the matching React component docs.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={siteConfig.figmaFreeFileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={primaryLink}
        >
          Get free Figma file
        </a>
        <a
          href={siteConfig.gumroadProUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={secondaryLink}
        >
          Get Skrewww Pro ({proCount} components)
        </a>
      </div>

      <section className="mt-10">
        <h2 className={heading}>Components in the free file</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {freeFigmaComponents.map(({ group, items }) => (
            <div key={group}>
              <h3 className="text-sm font-semibold text-ink-900">{group}</h3>
              <ul className="mt-2 space-y-1 text-sm text-ink-600">
                {items.map(({ name, slug }) => (
                  <li key={name}>
                    {slug ? (
                      <Link
                        href={getComponentHref(slug)}
                        className="text-brand-600 underline underline-offset-2"
                      >
                        {name}
                      </Link>
                    ) : (
                      name
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className={heading}>Foundations in the file</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink-600">
          {foundations.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-ink-600">
          Read how the same decisions work in code on the{" "}
          <Link href="/foundations" className="text-brand-600 underline underline-offset-2">
            Foundations
          </Link>{" "}
          page.
        </p>
      </section>
    </div>
  );
}
