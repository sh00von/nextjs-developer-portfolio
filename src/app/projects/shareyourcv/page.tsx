import type { Metadata } from "next";
import Image from "next/image";
import { Footer, Navigation } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "ShareYourCV: Share Your CV With One Trackable Link",
  description:
    "ShareYourCV turns your PDF CV into one trackable link. Upload your CV, share the link anywhere, and know the moment HR opens it, with read receipts, open analytics and a GitHub badge.",
  keywords: [
    "ShareYourCV",
    "share your CV",
    "trackable CV link",
    "CV read receipts",
    "CV open tracking",
    "resume link",
    "Minaruzzaman Shovon",
  ],
  alternates: {
    canonical: "https://www.shovon.bd/projects/shareyourcv",
  },
  openGraph: {
    url: "https://www.shovon.bd/projects/shareyourcv",
    title: "ShareYourCV | Minaruzzaman Shovon",
    description:
      "Share your CV with one trackable link and know the moment HR opens it.",
    images: ["https://www.shareyour.cv/opengraph-image"],
  },
  twitter: {
    title: "ShareYourCV | Minaruzzaman Shovon",
    description:
      "Share your CV with one trackable link and know the moment HR opens it.",
    images: ["https://www.shareyour.cv/opengraph-image"],
  },
};

const features = [
  {
    title: "Upload your CV",
    body: "Upload a PDF CV of up to 10 MB once. Replace the PDF anytime from your dashboard without changing your link, QR code or view history.",
  },
  {
    title: "One trackable link",
    body: "Claim a memorable handle like shareyour.cv/your-name and share that one clean link on WhatsApp, LinkedIn or email instead of sending attachments.",
  },
  {
    title: "Know when HR opens it",
    body: "Get a live read receipt the moment a recruiter opens your CV, so you know your application was actually seen instead of guessing.",
  },
  {
    title: "Open tracking and analytics",
    body: "Every open logs the timestamp, device type, referral source and approximate city, with 90-day read receipts, an activity heatmap, breakdowns and CSV export.",
  },
  {
    title: "GitHub badge",
    body: "Add an embeddable GitHub README SVG badge that points recruiters straight to your CV, alongside print-ready QR codes for resumes and business cards.",
  },
  {
    title: "Private by default",
    body: "PDFs stay in a private bucket behind short-lived signed URLs, and public CV pages send noindex, nofollow so your phone and email stay off Google.",
  },
];

export default function ShareYourCvPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ShareYourCV",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    author: {
      "@type": "Person",
      name: "Md Minaruzzaman Shovon",
      url: "https://www.shovon.bd/",
    },
    url: "https://www.shovon.bd/projects/shareyourcv",
    sameAs: "https://www.shareyour.cv/",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description:
      "Share your CV with one trackable link and know the moment HR opens it, with read receipts, open analytics and a GitHub badge.",
  };
  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation active="projects" />
      <main
        id="main-content"
        className="container-wide flex-grow overflow-x-clip pt-6 pb-24"
      >
        <div className="mb-8 pt-6">
          <Image
            src="https://www.shareyour.cv/opengraph-image"
            alt="ShareYourCV — share your PDF CV as a trackable link"
            width={1200}
            height={630}
            className="mb-6 w-full rounded-lg border border-[#e5e5e5] object-cover"
            priority
          />
          <p className="text-sm font-semibold text-[#365314]">
            WEB APP · NEXT.JS · SUPABASE
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
            ShareYourCV
          </h1>
          <p className="mt-3 text-base text-[#3d3d3d]">
            Share your CV with one trackable link, and know the moment HR
            opens it. Upload your PDF once, share one clean link anywhere,
            and get a read receipt every time a recruiter views it — no more
            wondering whether your application was ever seen.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="https://www.shareyour.cv/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-[#111111] px-4 py-2 text-sm font-semibold text-white"
            >
              Visit ShareYourCV
            </a>
            <a
              href="#how-it-works"
              className="rounded-lg border border-[#e5e5e5] px-4 py-2 text-sm font-semibold text-[#111111]"
            >
              How it works
            </a>
          </div>
        </div>

        <section id="how-it-works" className="mb-10">
          <h2 className="text-xl font-bold text-[#111111]">How it works</h2>
          <pre className="mt-3 overflow-x-auto rounded-lg border border-[#e5e5e5] bg-[#f5f5f5] p-4 text-sm text-[#111111]">
            <code>{`1. Upload your PDF CV (up to 10 MB)
2. Claim your link: shareyour.cv/your-name
3. Share it anywhere — WhatsApp, LinkedIn or email
4. See a read receipt the moment HR opens it`}</code>
          </pre>
          <p className="mt-3 text-sm text-[#737373]">
            Free for your first CV, with no credit card required and a link
            that never expires. Built with Next.js and Supabase.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-[#111111]">What it does</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-lg border border-[#e5e5e5] p-4"
              >
                <h3 className="font-semibold text-[#111111]">{feature.title}</h3>
                <p className="mt-1 text-sm text-[#3d3d3d]">{feature.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-[#111111]">
            What a read receipt looks like
          </h2>
          <pre className="mt-3 overflow-x-auto rounded-lg border border-[#e5e5e5] bg-[#f5f5f5] p-4 text-sm text-[#111111]">
            <code>{`Someone in Dhaka opened your CV · 2 min ago
A recruiter in Chattogram viewed it · 18 min ago
Source: LinkedIn · Device: Mobile · City: Dhaka`}</code>
          </pre>
          <p className="mt-3 text-sm text-[#737373]">
            Illustrative receipts. Opens are logged with timestamp, device,
            referral source and approximate city, without storing raw IP
            addresses.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#111111]">Links</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#3d3d3d]">
            <li>
              Website:{" "}
              <a
                href="https://www.shareyour.cv/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#111111] underline"
              >
                shareyour.cv
              </a>
            </li>
            <li>Built with Next.js, Supabase and TypeScript.</li>
          </ul>
        </section>
      </main>
      <Footer backHome />
    </div>
  );
}
