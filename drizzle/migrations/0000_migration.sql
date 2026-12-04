CREATE TABLE public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL DEFAULT 'contact',
  name text NOT NULL,
  company text,
  phone text,
  email text NOT NULL,
  product_category text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT enquiries_kind_chk CHECK (kind IN ('contact','quote')),
  CONSTRAINT enquiries_len_chk CHECK (char_length(name) <= 120 AND char_length(email) <= 255 AND char_length(message) <= 4000 AND char_length(coalesce(company,'')) <= 160 AND char_length(coalesce(phone,'')) <= 40 AND char_length(coalesce(product_category,'')) <= 80)
);
GRANT INSERT ON public.enquiries TO anon, authenticated;
GRANT ALL ON public.enquiries TO service_role;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send an enquiry" ON public.enquiries FOR INSERT TO anon, authenticated WITH CHECK (true);