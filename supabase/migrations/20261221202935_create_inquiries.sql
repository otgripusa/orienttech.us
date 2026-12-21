begin;

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  form text not null check (form in ('partner', 'contact')),
  status text not null default 'new' check (status in ('new', 'in_progress', 'responded', 'closed')),
  response_notes text,
  notification_status text not null default 'pending'
    check (notification_status in ('pending', 'sent', 'failed', 'unconfigured')),
  category text not null,
  product text,
  name text not null,
  email text not null,
  company text,
  phone text,
  country text,
  region text,
  message text,
  consent boolean,
  attachment_path text unique,
  constraint contact_required_fields check (
    form <> 'contact' or (
      company is not null and country is not null and product is not null
      and message is not null and consent is true
    )
  )
);

-- The inquiry function writes via the Data API. Staff use the Supabase dashboard.
alter table public.inquiries enable row level security;
revoke all on public.inquiries from public, anon, authenticated, service_role;
grant select (id), insert, update (notification_status) on public.inquiries to service_role;

-- No public URLs or client-side storage policies. Each submission has its own folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'inquiry-documents', 'inquiry-documents', false, 3145728,
  array['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
);

commit;
