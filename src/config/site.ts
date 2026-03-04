export const siteConfig = {
  name: "NextJS Starter Kit",
  description:
    "Production-ready Next.js starter kit with TypeScript, App Router, Tailwind CSS, and reusable project structure.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  links: {
    docs: "https://nextjs.org/docs",
    repo: "https://github.com/your-org/nextjs-starter-kit",
  },
};

export type SiteConfig = typeof siteConfig;
