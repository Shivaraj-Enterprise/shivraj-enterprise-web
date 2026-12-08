CREATE TABLE public.customer_reply_claims (
  email_hash text NOT NULL,
  day date NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (email_hash, day)
);
GRANT ALL ON public.customer_reply_claims TO service_role;
ALTER TABLE public.customer_reply_claims ENABLE ROW LEVEL SECURITY;