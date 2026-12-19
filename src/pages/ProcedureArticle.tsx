import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Globe } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { articleLabels, getArticle, procedureArticles } from "@/content/procedureArticles";
import Footer from "@/components/Footer";
import NotFound from "./NotFound";

const SITE_URL = "https://rinatetus.github.io/barbash-legacy-site";

function setMeta(name: string, content: string, attr: "name" | "property" = "name") {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export default function ProcedureArticle() {
  const { slug = "" } = useParams();
  const { t, lang, toggleLanguage } = useLanguage();
  const article = getArticle(slug);
  const labels = articleLabels[lang];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (!article) return;
    const text = article[lang];
    const prevTitle = document.title;
    document.title = `${text.title} | ${t.hero.name}`;
    setMeta("description", text.summary);
    setMeta("og:title", text.title, "property");
    setMeta("og:description", text.summary, "property");

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "procedure-jsonld";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: text.title,
      description: text.summary,
      url: `${SITE_URL}/procedures/${article.slug}`,
      inLanguage: lang,
      audience: { "@type": "PeopleAudience", audienceType: "Patient" },
      about: { "@type": "MedicalProcedure", name: text.title, description: text.summary },
      citation: article.sources.map((s) => ({ "@type": "CreativeWork", name: s.label, url: s.url })),
      reviewedBy: { "@type": "Physician", name: "Prof. Israel M. Barbash, MD" },
    });
    document.getElementById("procedure-jsonld")?.remove();
    document.head.appendChild(script);

    return () => {
      document.title = prevTitle;
      script.remove();
    };
  }, [article, lang, t.hero.name]);

  if (!article) return <NotFound />;

  const text = article[lang];
  const BackIcon = lang === "he" ? ArrowRight : ArrowLeft;
  const others = procedureArticles.filter((a) => a.slug !== article.slug);

  const Section = ({ heading, paragraphs }: { heading: string; paragraphs: string[] }) => (
    <section className="mt-8 sm:mt-10">
      <h2 className="font-display text-xl sm:text-2xl text-navy-heading mb-3">{heading}</h2>
      {paragraphs.map((p, i) => (
        <p key={i} className="font-body text-sm sm:text-base text-muted-foreground leading-relaxed mb-3">{p}</p>
      ))}
    </section>
  );

  const [numbersIntro, ...numbersList] = text.numbers;

  return (
    <main className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur border-b border-border">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <Link to="/#procedures" className="flex items-center gap-2 text-xs sm:text-sm font-body text-primary hover:text-navy-heading transition-colors">
            <BackIcon className="w-4 h-4" />
            {labels.back}
          </Link>
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-primary/30 text-xs font-body text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 tracking-wider uppercase"
            aria-label="Switch language"
          >
            <Globe className="w-3.5 h-3.5" />
            {lang === "en" ? "עברית" : "English"}
          </button>
        </div>
      </header>

      <article className="container mx-auto max-w-3xl px-4 sm:px-6 py-10 sm:py-16">
        <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3 font-body">{labels.articlesLabel}</p>
        <h1 className="font-display text-2xl sm:text-3xl md:text-4xl text-navy-heading leading-tight">{text.title}</h1>
        <p className="mt-4 font-display text-base sm:text-lg text-primary italic">{text.summary}</p>
        <div className="mt-6 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

        <Section heading={labels.what} paragraphs={text.what} />
        <Section heading={labels.who} paragraphs={text.who} />
        <Section heading={labels.replaces} paragraphs={text.replaces} />

        <section className="mt-8 sm:mt-10 card-luxury p-5 sm:p-7">
          <h2 className="font-display text-xl sm:text-2xl text-navy-heading mb-3">{labels.numbers}</h2>
          <p className="font-body text-sm sm:text-base text-muted-foreground leading-relaxed mb-3">{numbersIntro}</p>
          <ul className="space-y-2">
            {numbersList.map((n, i) => (
              <li key={i} className="flex items-start gap-2.5 font-body text-sm sm:text-base text-navy-heading/90 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-cardiac flex-shrink-0 mt-2" aria-hidden="true" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
          {text.numbersNote && (
            <p className="mt-4 font-body text-xs sm:text-sm text-muted-foreground italic">{text.numbersNote}</p>
          )}
        </section>

        <Section heading={labels.how} paragraphs={text.how} />

        <section className="mt-10 pt-6 border-t border-border">
          <h2 className="font-display text-lg text-navy-heading mb-3">{labels.sources}</h2>
          <ol className="list-decimal ps-5 space-y-1.5">
            {article.sources.map((s, i) => (
              <li key={i} className="font-body text-xs sm:text-sm text-muted-foreground" dir="ltr">
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-words">
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-6 font-body text-xs text-muted-foreground leading-relaxed">{labels.disclaimer}</p>
        </section>

        <nav className="mt-12" aria-label={labels.articlesHeading}>
          <h2 className="font-display text-lg text-navy-heading mb-4">{labels.articlesHeading}</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {others.map((a) => (
              <li key={a.slug}>
                <Link to={`/procedures/${a.slug}`} className="block font-body text-sm text-primary hover:text-navy-heading hover:underline">
                  {a[lang].title.split(":")[0]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>

      <Footer />
    </main>
  );
}
