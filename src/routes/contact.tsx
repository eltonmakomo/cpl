import { createFileRoute } from "@tanstack/react-router";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import sign from "@/assets/sign.jpg.asset.json";
import { contact } from "@/lib/content";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { EnquiryForm } from "@/components/site/EnquiryForm";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact Us & Request a Quote", "Contact CPL Packaging at 1 Tilbury Road, Willowvale, Harare, or request a packaging quote online."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Get In Touch" title="Contact Details" image={sign.url} intro="Request a quote or send us a message — our sales team will help you find the best packaging solution." />
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <div className="space-y-5 rounded-3xl bg-ink p-8 text-ink-foreground">
            <p className="flex gap-3"><MapPin className="size-5 shrink-0 text-accent" /><span><strong className="block">Physical Address</strong>{contact.address.join(", ")}<br />GPS: {contact.gps}</span></p>
            <p className="flex gap-3"><Mail className="size-5 shrink-0 text-accent" /><span><strong className="block">Postal Address</strong>{contact.postal}</span></p>
            <p className="flex gap-3"><Phone className="size-5 shrink-0 text-accent" /><span><strong className="block">Contact Numbers</strong>{contact.phones.map((p) => <span key={p} className="block">{p}</span>)}</span></p>
            <p className="flex gap-3"><Mail className="size-5 shrink-0 text-accent" /><span><strong className="block">Email</strong><a href={`mailto:${contact.email}`} className="underline">{contact.email}</a></span></p>
            <p className="flex gap-3"><Globe className="size-5 shrink-0 text-accent" /><span><strong className="block">Website</strong>{contact.website}</span></p>
          </div>
          <div className="rounded-3xl border bg-card p-8">
            <h2 className="text-xl font-bold">Sales Team</h2>
            <div className="mt-5 space-y-5">
              {contact.sales.map((s) => (
                <div key={s.email} className="text-sm text-muted-foreground">
                  <p className="text-base font-semibold text-foreground">{s.name}</p>
                  <p>Telephone: {s.tel}</p>
                  <p>Cell: <a href={`tel:${s.cell.replace(/\s/g, "")}`} className="hover:text-primary">{s.cell}</a></p>
                  <p>Email: <a href={`mailto:${s.email}`} className="text-primary underline">{s.email}</a></p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div id="quote" className="scroll-mt-28 rounded-3xl border bg-card p-8 shadow-soft sm:p-10">
          <h2 className="mb-6 text-3xl font-extrabold font-wide">Email Us</h2>
          <EnquiryForm />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <iframe title="CPL location map" className="h-96 w-full rounded-3xl border" loading="lazy" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10739.625099896057!2d30.96726822685436!3d-17.88401015067023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1931a17734f6dac3%3A0xfef2747dbaef6192!2sCPL!5e0!3m2!1sen!2szw!4v1637653964318!5m2!1sen!2szw" />
      </section>
    </>
  );
}
