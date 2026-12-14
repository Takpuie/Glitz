import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { currentIssue as localCurrentIssue, backIssues as localBackIssues } from "@/data/issues";
import { getMagazineIssues, type BackendMagazineIssue } from "@/lib/backend";
import { editorialImage } from "@/lib/img";
import { getArticles, CATEGORIES } from "@/data/articles";
import ArticleCard from "@/components/ArticleCard";
import MagazineCheckout from "./MagazineCheckout";

export const metadata: Metadata = {
  title: "Magazine",
  description: "Explore and purchase Glitz Africa magazine issues in print and digital editions.",
  alternates: { canonical: "/magazine" },
};

export default async function MagazinePage() {
  const articles = await getArticles();
  let cmsAvailable = true;
  let issues: BackendMagazineIssue[];
  try {
    issues = await getMagazineIssues();
  } catch {
    cmsAvailable = false;
    issues = [localCurrentIssue, ...localBackIssues].map((issue, index) => ({
      id: -(index + 1), slug: issue.slug, title: issue.title,
      issue_number: issue.issueNumber, season: issue.season,
      description: "A collectible edition of Glitz Africa celebrating fashion, culture and leadership.",
      cover_image: { url: issue.image, full_url: issue.image, width: 1000, height: 1300 },
      price: issue.price.replace(/^GHS\s*/, ""), is_digital_available: false,
      is_print_available: false, print_sold_out: Boolean(issue.soldOut), publish_date: "", is_current_issue: index === 0,
    }));
  }
  const currentIssue = issues.find((i) => i.is_current_issue) ?? issues[0];
  const backIssues = issues.filter((i) => i.slug !== currentIssue?.slug);

  return (
    <div>
      <header className="container-editorial border-b border-ink/15 py-12 md:py-16">
        <p className="eyebrow mb-3">Glitz Africa Magazine</p>
        <h1 className="font-display text-5xl sm:text-6xl">Glitz Africa Magazine</h1>
        <p className="mt-4 max-w-xl text-sm text-gray-600 md:text-base">
          Single issues and subscriptions, print and digital — shipped across
          Ghana, the continent and internationally.
        </p>
      </header>

      <section className="container-editorial py-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-4xl">Latest Stories</h2>
          <Link href="/articles" className="btn-outline">All Stories</Link>
        </div>
        <nav aria-label="Magazine categories" className="mb-10 flex flex-wrap gap-3">
          {CATEGORIES.map((category) => (
            <Link key={category} href={`/articles?category=${encodeURIComponent(category)}`} className="rounded-full border border-ink/20 px-4 py-2 text-sm hover:bg-smoke">{category}</Link>
          ))}
        </nav>
        {articles.length ? <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 6).map((article) => <ArticleCard key={article.slug} article={article} />)}
        </div> : <p className="text-sm text-gray-600">New stories will appear here as they are published.</p>}
      </section>

      {/* Current issue */}
      {currentIssue && (
        <section className="container-editorial grid grid-cols-1 gap-10 py-16 md:grid-cols-2 md:py-20">
          <div className="photo-card relative mx-auto aspect-[4/5] w-full max-w-sm bg-gray-100 md:mx-0">
            <Image
              unoptimized
              src={currentIssue.cover_image?.full_url ?? editorialImage(currentIssue.slug, 1000, 1300)}
              alt={currentIssue.title}
              fill
              sizes="(max-width: 768px) 80vw, 40vw"
              className="object-contain"
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="eyebrow mb-3">{currentIssue.issue_number} &middot; On Sale Now</p>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">{currentIssue.title}</h2>
            <p className="mt-2 text-sm text-gray-500">{currentIssue.season}</p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-gray-600 md:text-base">
              {currentIssue.description}
            </p>
            {cmsAvailable ? <MagazineCheckout issue={currentIssue} /> : <p className="mt-8 border-t border-ink/15 pt-5 text-sm text-gray-600">Purchasing is temporarily unavailable while the store reconnects.</p>}
          </div>
        </section>
      )}

      {/* Back issues */}
      <section className="container-editorial py-16 md:py-20">
        <div className="mb-10 flex items-end justify-between border-b border-ink/15 pb-5">
          <div>
            <p className="eyebrow mb-2">Archive</p>
            <h2 className="font-display text-4xl sm:text-5xl">Back Issues</h2>
          </div>
          <Link href="#" className="link-underline hidden font-nav text-[11px] uppercase tracking-widest2 sm:block">
            View Full Archive
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-6">
          {backIssues.map((issue) => (
            <div key={issue.slug}>
              <div className="photo-card relative aspect-[4/5] w-full bg-gray-100">
                <Image
                  unoptimized
                  src={issue.cover_image?.full_url ?? editorialImage(issue.slug, 1000, 1300)}
                  alt={issue.title}
                  fill
                  sizes="(max-width: 768px) 45vw, 16vw"
                  className="object-contain"
                />
                {issue.print_sold_out && (
                  <div className="absolute inset-x-0 bottom-0 bg-ink py-1.5 text-center font-nav text-[9.5px] uppercase tracking-widest2 text-paper">
                    Print Sold Out &middot; Digital Only
                  </div>
                )}
              </div>
              <p className="mt-3 font-nav text-[10px] uppercase tracking-widest2 text-gray-500">{issue.issue_number}</p>
              <p className="font-display text-lg leading-snug">{issue.title}</p>
              <p className="mt-1 text-xs text-gray-500">{issue.season}</p>
              <p className="mt-1 font-nav text-xs tracking-wide">GHS {Math.round(parseFloat(issue.price)).toLocaleString()}</p>
              <MagazineCheckout issue={issue} compact />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
