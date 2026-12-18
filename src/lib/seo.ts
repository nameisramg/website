// Head metadata helpers: canonical paths, share image paths and JSON-LD objects.

/** "/writing/x.html", "/writing/x/" and "/writing/x" all become "/writing/x"; the root stays "/". */
export function canonicalPath(pathname: string): string {
  const path = pathname
    .replace(/\.html$/, "")
    .replace(/(^|\/)index$/, "$1")
    .replace(/\/+$/, "");
  return path || "/";
}

/** Path of the generated share image for a page: "/og/index.png", "/og/software/<id>.png", ... */
export function ogImagePath(
  page: "index" | `software/${string}` | `writing/${string}`,
): string {
  return `/og/${page}.png`;
}

type Person = { name: string; role: string; url: string; sameAs: string[] };

export function personLd({ name, role, url, sameAs }: Person) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle: role,
    url,
    sameAs,
  };
}

export function softwareLd(p: {
  name: string;
  description: string;
  url: string;
  repo?: string;
  stack: string[];
  license?: string;
  author: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: p.name,
    description: p.description,
    url: p.url,
    codeRepository: p.repo,
    programmingLanguage: p.stack.length ? p.stack : undefined,
    license: p.license,
    author: { "@type": "Person", name: p.author },
  };
}

export function postLd(p: {
  title: string;
  description: string;
  date: Date;
  url: string;
  image: string;
  author: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    datePublished: p.date.toISOString().slice(0, 10),
    url: p.url,
    image: p.image,
    author: { "@type": "Person", name: p.author },
  };
}

/** JSON for a <script type="application/ld+json">, with "<" escaped so text can't close the tag. */
export function jsonLdScript(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
