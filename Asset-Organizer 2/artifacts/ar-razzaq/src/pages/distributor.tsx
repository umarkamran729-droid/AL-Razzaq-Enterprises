import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/useSEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { CheckCircle2, Loader2, Globe, TrendingUp, ShieldCheck, Users, PackageCheck, Handshake, Send, Mail, MessageCircle } from "lucide-react";

const WA = "31631379689";
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_DISTRIBUTOR_ID as string | undefined;
const CONTACT_EMAIL = "info@alrazzaqenterprises.com";

const BENEFIT_ICONS = [Globe, TrendingUp, ShieldCheck, PackageCheck, Users, Handshake];

const REGIONS = [
  "West Africa", "East Africa", "North Africa", "Southern Africa",
  "Middle East (GCC)", "Middle East (Levant)", "South Asia",
  "Southeast Asia", "Central Asia", "Other",
];

const schema = z.object({
  name: z.string().min(2),
  company: z.string().min(2),
  country: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(5),
  region: z.string().min(1),
  experience: z.string().min(1),
  message: z.string().min(10),
});

type FormValues = z.infer<typeof schema>;

export default function Distributor() {
  const { t } = useLanguage();
  const d = t.distributors;

  useSEO({
    title: "Become a Distributor | AL Razzaq Enterprises",
    description: "Partner with AL Razzaq Enterprises as an authorised distributor of European industrial machinery in your region. Apply now for Africa, the Middle East, and Asia.",
    path: "/distributors",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", company: "", country: "", email: "", phone: "", region: "", experience: "", message: "" },
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    setSubmitError("");
    try {
      const endpoint = FORMSPREE_ID
        ? `https://formspree.io/f/${FORMSPREE_ID}`
        : `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Distributor Application: ${data.company} (${data.country})`,
          name: data.name, company: data.company, country: data.country,
          email: data.email, _replyto: data.email, phone: data.phone, region: data.region,
          experience: data.experience, message: data.message,
          _template: "table", _captcha: "false",
        }),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSubmitted(true);
      form.reset();
    } catch {
      setSubmitError(d.errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex-1 w-full bg-white">

      {/* HERO */}
      <section className="bg-zinc-950 pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-2xl" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="text-[10px] font-black tracking-[0.25em] text-primary uppercase mb-4 block">{d.tag}</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-4">
              {d.h1a}<br />
              <span className="text-primary">{d.h1b}</span>
            </h1>
            <p className="text-zinc-400 text-sm max-w-lg leading-relaxed">{d.subtitle}</p>
          </motion.div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-zinc-50 py-16 border-b border-zinc-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="mb-10">
            <span className="text-[10px] font-black tracking-[0.25em] text-primary uppercase mb-2 block">{d.whyTag}</span>
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-950 tracking-tight">{d.whyTitle}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {d.benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i] ?? Globe;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-white rounded-2xl border border-zinc-100 p-6 hover:border-primary/30 hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-bold text-zinc-950 text-sm mb-2">{b.title}</h3>
                  <p className="text-zinc-500 text-xs leading-relaxed">{b.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* REQUIREMENTS + FORM */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* LEFT */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-zinc-50 border border-zinc-100 rounded-2xl p-6">
              <h3 className="text-xs font-black tracking-[0.2em] text-primary uppercase mb-4">{d.requirementsTag}</h3>
              <ul className="space-y-3">
                {d.requirements.map((r, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-xs text-zinc-600 leading-relaxed">{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-zinc-50 border border-zinc-100 rounded-2xl p-6 space-y-4">
              <h3 className="text-xs font-black tracking-[0.2em] text-primary uppercase">{d.talkTag}</h3>
              <a href={`https://wa.me/${WA}?text=Hi, I'm interested in becoming a distributor for AL Razzaq Enterprises.`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                <div className="w-9 h-9 rounded-xl bg-[#25D366]/10 group-hover:bg-[#25D366]/20 flex items-center justify-center transition-colors shrink-0">
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">WhatsApp</p>
                  <p className="text-xs text-zinc-700 font-semibold">+31 631 379 689</p>
                </div>
              </a>
              <a href="mailto:info@alrazzaqenterprises.com?subject=Distributor Enquiry" className="flex items-center gap-3 group">
                <div className="w-9 h-9 rounded-xl bg-zinc-200 group-hover:bg-primary/10 flex items-center justify-center transition-colors shrink-0">
                  <Mail className="w-4 h-4 text-zinc-600 group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Email</p>
                  <p className="text-xs text-zinc-700 font-semibold">info@alrazzaqenterprises.com</p>
                </div>
              </a>
            </div>
          </div>

          {/* RIGHT — Form */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-zinc-100 rounded-2xl shadow-sm p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12 gap-4"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                    <CheckCircle2 className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-950">{d.successTitle}</h3>
                  <p className="text-zinc-500 text-sm max-w-xs leading-relaxed">{d.successBody}</p>
                  <Button variant="outline" className="mt-4 rounded-full" onClick={() => setSubmitted(false)}>
                    {d.submitAnother}
                  </Button>
                </motion.div>
              ) : (
                <>
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-zinc-950 mb-1">{d.formTitle}</h2>
                    <p className="text-zinc-500 text-xs leading-relaxed">{d.formSub}</p>
                  </div>

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField control={form.control} name="name" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-bold text-zinc-700 uppercase tracking-wider">{d.nameLabel}</FormLabel>
                            <FormControl><Input placeholder="Yusuf Al-Amin" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="company" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-bold text-zinc-700 uppercase tracking-wider">{d.companyLabel}</FormLabel>
                            <FormControl><Input placeholder="Your Trading LLC" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField control={form.control} name="country" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-bold text-zinc-700 uppercase tracking-wider">{d.countryLabel}</FormLabel>
                            <FormControl><Input placeholder="Nigeria" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="region" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-bold text-zinc-700 uppercase tracking-wider">{d.regionLabel}</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger><SelectValue placeholder={d.regionPlaceholder} /></SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {REGIONS.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )} />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField control={form.control} name="email" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-bold text-zinc-700 uppercase tracking-wider">{d.emailLabel}</FormLabel>
                            <FormControl><Input type="email" placeholder="you@company.com" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="phone" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-bold text-zinc-700 uppercase tracking-wider">{d.phoneLabel}</FormLabel>
                            <FormControl><Input placeholder="+31 6 12 34 56 78" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      </div>

                      <FormField control={form.control} name="experience" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-bold text-zinc-700 uppercase tracking-wider">{d.experienceLabel}</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger><SelectValue placeholder={d.experiencePlaceholder} /></SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {d.experienceOptions.map((opt) => (
                                <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />

                      <FormField control={form.control} name="message" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-bold text-zinc-700 uppercase tracking-wider">{d.messageLabel}</FormLabel>
                          <FormControl>
                            <Textarea placeholder={d.messagePlaceholder} rows={4} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />

                      {submitError && (
                        <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{submitError}</p>
                      )}

                      <Button
                        type="submit"
                        disabled={submitting}
                        className="w-full rounded-full bg-primary text-primary-foreground font-bold uppercase tracking-wider py-3 hover:bg-primary/90 transition-all hover:scale-[1.02] shadow-lg shadow-primary/20"
                      >
                        {submitting ? (
                          <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> {d.submittingBtn}</>
                        ) : (
                          <><Send className="w-4 h-4 mr-2" /> {d.submitBtn}</>
                        )}
                      </Button>
                    </form>
                  </Form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
