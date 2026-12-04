import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, ClipboardCheck, FileText, MessageSquareWarning, ShieldCheck } from "lucide-react";
import closeup from "@/assets/machine-closeup.jpg.asset.json";
import { certificates } from "@/lib/content";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { QuoteCta } from "@/components/site/QuoteCta";

export const Route = createFileRoute("/quality-assurance")({
  head: () => seo("Quality Assurance", "CPL is a UKAS FSSC 22000 certified organisation and SMETA 4 Pillar Audit certified."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Quality" title="Quality Assurance" image={closeup.url} intro="Certified to global standards in food safety, labour, health & safety, environment and business practices." />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="text-3xl font-extrabold font-wide">Certifications</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl bg-brand p-8 text-primary-foreground shadow-soft">
            <ShieldCheck className="size-9 text-yellow" />
            <p className="mt-6 leading-relaxed">Vortigen Investments (PVT) Limited trading as CPL is a UKAS <a href={certificates.fssc} target="_blank" rel="noreferrer" className="font-semibold underline">FSSC 22000</a> Certified Organization.</p>
          </div>
          <div className="rounded-3xl border bg-card p-8 shadow-soft">
            <BadgeCheck className="size-9 text-primary-glow" />
            <p className="mt-6 leading-relaxed text-muted-foreground">We are also proud to become the first Packaging Company in Zimbabwe to become FSSC 22000 (<a href={certificates.fssc2} target="_blank" rel="noreferrer" className="font-semibold text-primary underline">Food Safety Scheme Certification 22 000</a>) certified.</p>
          </div>
          <div className="rounded-3xl border bg-card p-8 shadow-soft">
            <ClipboardCheck className="size-9 text-primary-glow" />
            <p className="mt-6 leading-relaxed text-muted-foreground">We are an ethical organization. We are proud to be SMETA (Sedex Members Ethical Trade Audit) 4 Pillar Audit Certified with effect from January 2015. Bureau VERITAS of South Africa came and satisfactorily approved our facility and operations for meeting global standards in Labour, Health & Safety, Environment & Business Practices.</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={certificates.fssc} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold hover:bg-secondary"><FileText className="size-4" /> Download FSSC 22000 certificate (PDF)</a>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            { icon: ClipboardCheck, t: "Test Methods", d: "Since the production is batch process, each batch is sampled and tested, and test methods are current and documented." },
            { icon: MessageSquareWarning, t: "Customer Complaints and Corrective Action", d: "We have a customer complaints and enquiry database that has a comprehensive sign off procedure to ensure that suitable actions are implemented and timeously. The information is communicated to the workforce via technical service reports." },
            { icon: FileText, t: "Certificate of Analysis", d: "Certificates of analysis for each batch are issued upon customer’s request." },
          ].map((x) => (
            <div key={x.t} className="rounded-3xl border p-8">
              <x.icon className="size-7 text-primary" />
              <h3 className="mt-5 text-xl font-bold">{x.t}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{x.d}</p>
            </div>
          ))}
        </div>
      </section>
      <QuoteCta />
    </>
  );
}
