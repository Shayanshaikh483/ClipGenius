-- Create private Storage bucket 'user-videos' for authenticated user uploads
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'user-videos',
  'user-videos',
  false,
  524288000, -- 500MB limit
  array['video/mp4', 'video/quicktime', 'video/x-matroska', 'video/webm']
)
on conflict (id) do nothing;

-- Storage RLS Policies: users can only upload, view, update, and delete their own folder ({user_id}/*)
create policy "Users can upload their own videos"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'user-videos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users can view their own videos"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'user-videos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users can update their own videos"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'user-videos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users can delete their own videos"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'user-videos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
