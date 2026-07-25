import { useSEO } from "@/hooks/useSEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useMemo } from "react";

const WA = "31631379689";

export default function FAQ() {
  const { t } = useLanguage();
  const f = t.faq;

  const faqJsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: f.categories.flatMap((cat) =>
        cat.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        }))
      ),
    }),
    [f]
  );

  useSEO({
    title: "FAQ | AL Razzaq Enterprises",
    description: "Frequently asked questions about ordering industrial machinery, payment terms, shipping, CE certification, installation, and becoming a distributor with AL Razzaq Enterprises.",
    path: "/faq",
    jsonLd: faqJsonLd,
  });

  return (
    <main className="flex-1 w-full bg-white">

      {/* HERO */}
      <section className="bg-zinc-950 pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="text-[10px] font-black tracking-[0.25em] text-primary uppercase mb-4 block">{f.tag}</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-4">
              {f.h1}
            </h1>
            <p className="text-zinc-400 text-sm max-w-lg leading-relaxed">{f.subtitle}</p>
          </motion.div>
        </div>
      </section>

      {/* FAQ CONTENT */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-1">
              <p className="text-[10px] font-black tracking-[0.2em] text-zinc-400 uppercase mb-3">{f.categoriesLabel}</p>
              {f.categories.map((cat, ci) => (
                <a
                  key={ci}
                  href={`#cat-${ci}`}
                  className="block text-sm text-zinc-500 hover:text-primary font-medium py-1.5 px-3 rounded-lg hover:bg-zinc-50 transition-colors"
                >
                  {cat.label}
                </a>
              ))}
            </div>
          </aside>

          {/* FAQ accordion */}
          <div className="lg:col-span-3 space-y-10">
            {f.categories.map((cat, ci) => (
              <motion.section
                key={ci}
                id={`cat-${ci}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.05 }}
              >
                <h2 className="text-xs font-black tracking-[0.2em] text-primary uppercase mb-4">{cat.label}</h2>
                <Accordion type="single" collapsible className="space-y-2">
                  {cat.faqs.map((faq, fi) => (
                    <AccordionItem
                      key={fi}
                      value={`cat-${ci}-${fi}`}
                      className="border border-zinc-100 rounded-xl px-5 bg-zinc-50 hover:border-primary/20 transition-colors"
                    >
                      <AccordionTrigger className="text-sm font-semibold text-zinc-950 text-left py-4 hover:no-underline hover:text-primary transition-colors">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm text-zinc-600 leading-relaxed pb-4">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </motion.section>
            ))}

            {/* Still have questions */}
            <div className="bg-zinc-950 rounded-2xl px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="min-w-0">
                <h3 className="font-bold text-white text-base mb-1">{f.stillTitle}</h3>
                <p className="text-zinc-400 text-xs leading-relaxed">{f.stillSub}</p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0 w-full md:w-auto">
                <a
                  href={`https://wa.me/${WA}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-[#25D366] text-white px-5 py-2.5 font-bold text-sm tracking-wide uppercase transition-all hover:bg-[#1ebe5d] hover:scale-105 shadow-md group"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {f.waBtn}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-white/20 text-white px-5 py-2.5 font-bold text-sm tracking-wide uppercase transition-all hover:bg-white/10 group"
                >
                  {f.contactBtn}
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
