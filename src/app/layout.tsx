import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "next-themes";
import { site } from "@/site";
import { name, role, socials } from "@/content";
import "./globals.css";

const title = name + " — " + role;
const description =
  "Full-stack software developer in Hyderabad building React interfaces, Node.js services and developer tools at WaveMaker.";
export const metadata: Metadata = {
  metadataBase: site,
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  jobTitle: role,
  url: site.href,
  sameAs: Object.values(socials),
  worksFor: { "@type": "Organization", name: "WaveMaker Inc." },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={GeistSans.variable + " " + GeistMono.variable}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
