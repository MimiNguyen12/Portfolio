create table if not exists public.site_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio_entries (
  id uuid primary key default gen_random_uuid(),
  section text not null check (section in ('architecture', 'personal', 'social')),
  entry_type text not null check (
    entry_type in ('project', 'post', 'update', 'photo', 'concept', 'sketch', 'model', 'progress')
  ),
  title text not null check (char_length(trim(title)) between 1 and 140),
  summary text not null default '' check (char_length(summary) <= 400),
  body text not null default '' check (char_length(body) <= 12000),
  image_url text check (image_url is null or image_url ~ '^https?://'),
  display_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.guestbook_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  display_name text not null check (char_length(trim(display_name)) between 1 and 80),
  message text not null check (char_length(trim(message)) between 1 and 1000),
  is_visible boolean not null default true,
  admin_reply text check (admin_reply is null or char_length(admin_reply) <= 1000),
  replied_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_user_id uuid not null references auth.users (id) on delete cascade,
  sender_id uuid not null references auth.users (id) on delete cascade,
  sender_role text not null check (sender_role in ('visitor', 'admin')),
  display_name text not null check (char_length(trim(display_name)) between 1 and 80),
  message text not null check (char_length(trim(message)) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index if not exists portfolio_entries_public_order_idx
  on public.portfolio_entries (section, is_published, display_order, created_at desc);
create index if not exists guestbook_notes_visible_order_idx
  on public.guestbook_notes (is_visible, created_at desc);
create index if not exists guestbook_notes_user_idx
  on public.guestbook_notes (user_id, created_at desc);
create index if not exists chat_messages_conversation_order_idx
  on public.chat_messages (conversation_user_id, created_at);

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.site_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_site_admin() from public;
grant execute on function public.is_site_admin() to anon, authenticated;

alter table public.site_admins enable row level security;
alter table public.portfolio_entries enable row level security;
alter table public.guestbook_notes enable row level security;
alter table public.chat_messages enable row level security;

drop policy if exists "Users can read their own admin membership" on public.site_admins;
create policy "Users can read their own admin membership"
  on public.site_admins for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Published portfolio entries are public" on public.portfolio_entries;
create policy "Published portfolio entries are public"
  on public.portfolio_entries for select to anon, authenticated
  using (is_published or (select public.is_site_admin()));

drop policy if exists "Admins can insert portfolio entries" on public.portfolio_entries;
create policy "Admins can insert portfolio entries"
  on public.portfolio_entries for insert to authenticated
  with check ((select public.is_site_admin()));

drop policy if exists "Admins can update portfolio entries" on public.portfolio_entries;
create policy "Admins can update portfolio entries"
  on public.portfolio_entries for update to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

drop policy if exists "Admins can delete portfolio entries" on public.portfolio_entries;
create policy "Admins can delete portfolio entries"
  on public.portfolio_entries for delete to authenticated
  using ((select public.is_site_admin()));

drop policy if exists "Visible notes and owned notes are readable" on public.guestbook_notes;
create policy "Visible notes and owned notes are readable"
  on public.guestbook_notes for select to anon, authenticated
  using (
    is_visible
    or user_id = (select auth.uid())
    or (select public.is_site_admin())
  );

drop policy if exists "Authenticated users can add their own notes" on public.guestbook_notes;
create policy "Authenticated users can add their own notes"
  on public.guestbook_notes for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists "Admins can moderate guestbook notes" on public.guestbook_notes;
create policy "Admins can moderate guestbook notes"
  on public.guestbook_notes for update to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

drop policy if exists "Authors and admins can remove guestbook notes" on public.guestbook_notes;
create policy "Authors and admins can remove guestbook notes"
  on public.guestbook_notes for delete to authenticated
  using (
    user_id = (select auth.uid())
    or (select public.is_site_admin())
  );

drop policy if exists "Conversation participants can read chat" on public.chat_messages;
create policy "Conversation participants can read chat"
  on public.chat_messages for select to authenticated
  using (
    conversation_user_id = (select auth.uid())
    or (select public.is_site_admin())
  );

drop policy if exists "Visitors and admins can send chat messages" on public.chat_messages;
create policy "Visitors and admins can send chat messages"
  on public.chat_messages for insert to authenticated
  with check (
    sender_id = (select auth.uid())
    and (
      (
        sender_role = 'visitor'
        and conversation_user_id = (select auth.uid())
      )
      or (
        sender_role = 'admin'
        and (select public.is_site_admin())
      )
    )
  );

drop policy if exists "Admins can moderate chat messages" on public.chat_messages;
create policy "Admins can moderate chat messages"
  on public.chat_messages for delete to authenticated
  using ((select public.is_site_admin()));

revoke all on public.site_admins from anon, authenticated;
revoke all on public.portfolio_entries from anon, authenticated;
revoke all on public.guestbook_notes from anon, authenticated;
revoke all on public.chat_messages from anon, authenticated;

grant select on public.site_admins to authenticated;
grant select on public.portfolio_entries to anon, authenticated;
grant insert, update, delete on public.portfolio_entries to authenticated;
grant select (
  id,
  display_name,
  message,
  is_visible,
  admin_reply,
  replied_at,
  created_at
) on public.guestbook_notes to anon, authenticated;
grant insert (user_id, display_name, message) on public.guestbook_notes to authenticated;
grant update (is_visible, admin_reply, replied_at) on public.guestbook_notes to authenticated;
grant delete on public.guestbook_notes to authenticated;
grant select, insert, delete on public.chat_messages to authenticated;

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Portfolio images are publicly readable" on storage.objects;
create policy "Portfolio images are publicly readable"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'portfolio-media');

drop policy if exists "Admins can upload portfolio images" on storage.objects;
create policy "Admins can upload portfolio images"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'portfolio-media'
    and (select public.is_site_admin())
  );

drop policy if exists "Admins can update portfolio images" on storage.objects;
create policy "Admins can update portfolio images"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'portfolio-media'
    and (select public.is_site_admin())
  )
  with check (
    bucket_id = 'portfolio-media'
    and (select public.is_site_admin())
  );

drop policy if exists "Admins can delete portfolio images" on storage.objects;
create policy "Admins can delete portfolio images"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'portfolio-media'
    and (select public.is_site_admin())
  );

do $$
begin
  if exists (
    select 1 from pg_publication where pubname = 'supabase_realtime'
  ) and not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'chat_messages'
  ) then
    alter publication supabase_realtime add table public.chat_messages;
  end if;
end;
$$;
