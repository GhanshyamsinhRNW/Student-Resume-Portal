-- Run once in Supabase → SQL Editor
create table applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  name text not null, email text not null, phone text,
  college text, degree text, grad_year int, cgpa text,
  roles text[], locations text[], job_types text[], work_modes text[],
  skills text, experience text, expected_ctc text, linkedin text,
  resume_path text not null
);
alter table applications enable row level security;
create policy "students can submit" on applications for insert to anon with check (true);
create policy "admin can read"   on applications for select to authenticated using (true);
create policy "admin can delete" on applications for delete to authenticated using (true);

-- private bucket, PDF/Word only, 5 MB max
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('resumes','resumes',false,5242880,
 array['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document']);
create policy "students can upload" on storage.objects for insert to anon with check (bucket_id='resumes');
create policy "admin can view files" on storage.objects for select to authenticated using (bucket_id='resumes');
create policy "admin can delete files" on storage.objects for delete to authenticated using (bucket_id='resumes');
