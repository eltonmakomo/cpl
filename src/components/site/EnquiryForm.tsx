import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { categories } from "@/lib/content";
import { enquirySchema } from "@/lib/enquiry";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function EnquiryForm({ defaultKind = "quote", defaultCategory = "" }: { defaultKind?: "quote" | "contact"; defaultCategory?: string }) {
  const [kind, setKind] = useState<"quote" | "contact">(defaultKind);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = enquirySchema.safeParse({ ...Object.fromEntries(fd), kind });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("sending");
    const d = parsed.data;
    const { error } = await supabase.from("enquiries").insert({
      kind: d.kind,
      name: d.name,
      email: d.email,
      message: d.message,
      company: d.company || null,
      phone: d.phone || null,
      product_category: d.product_category || null,
    });
    setStatus(error ? "error" : "sent");
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start gap-4 rounded-2xl border bg-card p-8" role="status">
        <CheckCircle2 className="size-10 text-primary-glow" />
        <h3 className="text-2xl font-bold">Thank you — we’ve received your {kind === "quote" ? "quote request" : "message"}.</h3>
        <p className="text-muted-foreground">Our sales team will be in touch shortly.</p>
        <button type="button" className="text-sm font-semibold text-primary underline" onClick={() => setStatus("idle")}>Send another</button>
      </div>
    );
  }

  const field = "mt-1.5 h-12 rounded-xl bg-background";
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div role="radiogroup" aria-label="Enquiry type" className="inline-flex rounded-full border bg-secondary p-1">
        {(["quote", "contact"] as const).map((k) => (
          <button
            key={k}
            type="button"
            role="radio"
            aria-checked={kind === k}
            onClick={() => setKind(k)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${kind === k ? "bg-primary text-primary-foreground" : "text-secondary-foreground"}`}
          >
            {k === "quote" ? "Request a Quote" : "General Enquiry"}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" autoComplete="name" className={field} aria-invalid={!!errors["name"]} />
          {errors["name"] && <p className="mt-1 text-sm text-destructive">{errors["name"]}</p>}
        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" autoComplete="organization" className={field} />
        </div>
        <div>
          <Label htmlFor="phone">Phone Number</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors["email"]} />
          {errors["email"] && <p className="mt-1 text-sm text-destructive">{errors["email"]}</p>}
        </div>
      </div>
      {kind === "quote" && (
        <div>
          <Label htmlFor="product_category">Product category</Label>
          <select id="product_category" name="product_category" defaultValue={defaultCategory} className={`${field} block w-full border px-3 text-sm`}>
            <option value="">Select a category</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
      )}
      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" rows={5} className="mt-1.5 rounded-xl bg-background" aria-invalid={!!errors["message"]} />
        {errors["message"] && <p className="mt-1 text-sm text-destructive">{errors["message"]}</p>}
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        The data you submit here will only be used in relation to your enquiry. By submitting any enquiries via this part of our website you are granting us permission to store and process your data. Your information will never be sold to any third parties.
      </p>
      {status === "error" && <p className="text-sm text-destructive">Something went wrong sending your message. Please try again or email sales@cpl.co.zw.</p>}
      <button type="submit" disabled={status === "sending"} className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5 disabled:opacity-60">
        {status === "sending" && <Loader2 className="size-4 animate-spin" />}
        {kind === "quote" ? "Send Quote Request" : "Send Message"}
      </button>
    </form>
  );
}
