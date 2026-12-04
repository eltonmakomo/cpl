DROP POLICY "Anyone can send an enquiry" ON public.enquiries;
CREATE POLICY "Anyone can send a valid enquiry" ON public.enquiries FOR INSERT TO anon, authenticated
WITH CHECK (
  kind IN ('contact','quote')
  AND char_length(btrim(name)) >= 2
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(btrim(message)) >= 5
  AND created_at >= now() - interval '5 minutes'
);