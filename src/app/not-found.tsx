import type { Metadata } from "next";
import { Cta } from "@/components/Cta";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { PAGES } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Not found — Go7 Workhorse",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="page">
      <SiteNav />
      <main className="wrap lost" id="main">
        <p className="eyebrow">404</p>
        <h1 className="title-xl">Nothing at this address.</h1>
        <p className="lead">The desk is one page, plus features, docs and download.</p>
        <Cta linkHref={PAGES.home.path} linkLabel="Back to the door" />
      </main>
      <SiteFooter />
    </div>
  );
}
