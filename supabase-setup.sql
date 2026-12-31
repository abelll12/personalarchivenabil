-- Run once in Supabase > SQL Editor
create table public.guestbook (
  id bigint generated always as identity primary key,
  display_name text not null check (char_length(btrim(display_name)) between 1 and 40),
  message text not null check (char_length(btrim(message)) between 1 and 300),
  reaction text check (reaction in ('👋','❤️','🎮','✨')),
  created_at timestamptz not null default now()
);
alter table public.guestbook enable row level security;
revoke all on public.guestbook from anon, authenticated;
grant select on public.guestbook to anon;
grant insert (display_name, message, reaction) on public.guestbook to anon;
create policy "read" on public.guestbook for select to anon using (true);
create policy "sign" on public.guestbook for insert to anon with check (true);

-- Basic spam limit: 5 messages a minute site-wide, no duplicates within 10 minutes
create function public.guestbook_limit() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(8);
  if (select count(*) from public.guestbook where created_at > now() - interval '1 minute') >= 5
     or exists (select 1 from public.guestbook where message = new.message and created_at > now() - interval '10 minutes')
  then raise exception 'rate_limited'; end if;
  return new;
end $$;
create trigger guestbook_limit before insert on public.guestbook for each row execute function public.guestbook_limit();

-- Visit counter: no personal data stored
create table public.visits (id int primary key check (id = 1), total bigint not null);
insert into public.visits values (1, 0);
alter table public.visits enable row level security;
revoke all on public.visits from anon, authenticated;
create function public.count_visit(add_visit boolean) returns bigint language sql security definer set search_path = '' as $$
  update public.visits set total = total + case when add_visit then 1 else 0 end where id = 1 returning total
$$;
revoke execute on function public.count_visit(boolean) from public;
grant execute on function public.count_visit(boolean) to anon;