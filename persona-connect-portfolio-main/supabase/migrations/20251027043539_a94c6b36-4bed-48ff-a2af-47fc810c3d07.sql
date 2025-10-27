-- Create enquiries table for contact form submissions
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert enquiries (public contact form)
CREATE POLICY "Allow public to submit enquiries" 
ON public.enquiries 
FOR INSERT 
WITH CHECK (true);

-- Create index for faster queries
CREATE INDEX idx_enquiries_created_at ON public.enquiries(created_at DESC);