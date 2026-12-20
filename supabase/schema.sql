-- ============================================================
-- Tamim Hossain Portfolio — Supabase schema
-- Run this whole file once in Supabase Dashboard -> SQL Editor.
-- Admin (only writer): tamimhossain908@gmail.com
-- ============================================================

create extension if not exists pgcrypto;

-- ---------- tables ----------
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  name text not null default '',
  title text not null default '',
  tagline text not null default '',
  hero_intro text not null default '',
  about_heading text not null default '',
  about_text text not null default '',
  email text not null default '',
  phone text not null default '',
  whatsapp text not null default '',
  linkedin text not null default '',
  facebook text not null default '',
  location text not null default '',
  availability text not null default '',
  portrait_url text not null default '',
  cv_url text not null default '',
  showreel_url text not null default '',
  seo_title text not null default '',
  seo_description text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.stats (
  id uuid primary key default gen_random_uuid(),
  value int not null default 0, suffix text not null default '+',
  label text not null default '',
  sort_order int not null default 0, published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.ticker_items (
  id uuid primary key default gen_random_uuid(),
  label text not null default '',
  sort_order int not null default 0, published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.project_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null default '',
  sort_order int not null default 0, published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null default '', category text not null default '',
  client text not null default '', year text not null default '',
  description text not null default '', image_url text not null default '',
  link_url text not null default '', featured boolean not null default false,
  sort_order int not null default 0, published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.brands (
  id uuid primary key default gen_random_uuid(),
  name text not null default '', logo_url text not null default '',
  sort_order int not null default 0, published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.experience (
  id uuid primary key default gen_random_uuid(),
  role text not null default '', company text not null default '',
  period text not null default '', location text not null default '',
  description text not null default '', is_current boolean not null default false,
  sort_order int not null default 0, published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.metrics (
  id uuid primary key default gen_random_uuid(),
  value int not null default 0, suffix text not null default '+',
  label text not null default '',
  sort_order int not null default 0, published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.training (
  id uuid primary key default gen_random_uuid(),
  title text not null default '', institution text not null default '',
  year text not null default '', description text not null default '',
  certificate_url text not null default '',
  sort_order int not null default 0, published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null default '', description text not null default '',
  deliverables text not null default '',
  sort_order int not null default 0, published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.process_steps (
  id uuid primary key default gen_random_uuid(),
  title text not null default '', description text not null default '',
  sort_order int not null default 0, published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.tools (
  id uuid primary key default gen_random_uuid(),
  name text not null default '', short_label text not null default '',
  note text not null default '', color text not null default '#FF5A1F',
  sort_order int not null default 0, published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null default '', role text not null default '',
  quote text not null default '', avatar_url text not null default '',
  sort_order int not null default 0, published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null,
  subject text not null default '', message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------- row level security ----------
-- Public: read published content only.
-- Admin (tamimhossain908@gmail.com): full write access.
-- Contact messages: public may INSERT only; only admin can read/manage.

do $$
declare t text;
begin
  foreach t in array array[
    'stats','ticker_items','project_categories','projects','brands',
    'experience','metrics','training','services','process_steps','tools','testimonials'
  ]
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "public read published" on public.%I', t);
    execute format('drop policy if exists "admin all" on public.%I', t);
    execute format(
      'create policy "public read published" on public.%I for select using (published = true)', t);
    execute format(
      'create policy "admin all" on public.%I for all to authenticated
         using ((auth.jwt() ->> ''email'') = ''tamimhossain908@gmail.com'')
         with check ((auth.jwt() ->> ''email'') = ''tamimhossain908@gmail.com'')', t);
  end loop;
end $$;

alter table public.site_settings enable row level security;
drop policy if exists "public read settings" on public.site_settings;
drop policy if exists "admin write settings" on public.site_settings;
create policy "public read settings" on public.site_settings
  for select using (true);
create policy "admin write settings" on public.site_settings
  for all to authenticated
  using ((auth.jwt() ->> 'email') = 'tamimhossain908@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'tamimhossain908@gmail.com');

alter table public.contact_messages enable row level security;
drop policy if exists "public insert messages" on public.contact_messages;
drop policy if exists "admin manage messages" on public.contact_messages;
create policy "public insert messages" on public.contact_messages
  for insert with check (true);
create policy "admin manage messages" on public.contact_messages
  for all to authenticated
  using ((auth.jwt() ->> 'email') = 'tamimhossain908@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'tamimhossain908@gmail.com');

-- ---------- storage bucket for uploads ----------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "public read media" on storage.objects;
drop policy if exists "admin write media" on storage.objects;
create policy "public read media" on storage.objects
  for select using (bucket_id = 'media');
create policy "admin write media" on storage.objects
  for all to authenticated
  using (bucket_id = 'media' and (auth.jwt() ->> 'email') = 'tamimhossain908@gmail.com')
  with check (bucket_id = 'media' and (auth.jwt() ->> 'email') = 'tamimhossain908@gmail.com');

-- ---------- seed content (only fills empty tables) ----------
insert into public.site_settings (
  id, name, title, tagline, hero_intro, about_heading, about_text,
  email, phone, whatsapp, linkedin, facebook, location, availability,
  portrait_url, seo_title, seo_description
) values (
  1, 'Tamim Hossain', 'Graphic Design & UI/UX Designer',
  'I design brands, campaigns and interfaces people remember.',
  'Eight years of turning briefs into bold visuals — brand identities, social media campaigns, posters and app & website interfaces for clients in Bangladesh and around the world.',
  'Design is not decoration. It is how a brand speaks.',
  'I am Tamim Hossain, a Graphic Design & UI/UX Designer based in Dhaka, working with clients everywhere. Over the last 8 years I have delivered 1500+ design projects for 200+ clients — from logo and brand identity to Facebook campaign creatives, posters, packaging, and complete app and website interfaces.',
  'tamimhossain908@gmail.com', '01955-129718', '01955-129718',
  'https://www.linkedin.com/in/tamimhossain908/',
  'https://www.facebook.com/tamimhossain23',
  'Dhaka, Bangladesh — working worldwide',
  'Available for freelance work',
  '/images/portrait.png',
  'Tamim Hossain — Graphic Design & UI/UX Designer',
  'Portfolio of Tamim Hossain, Graphic Design & UI/UX Designer based in Dhaka with 8 years of experience, 1500+ projects and 200+ clients.'
) on conflict (id) do nothing;

insert into public.stats (value, suffix, label, sort_order)
select * from (values
  (8, '+', 'Years of Experience', 1),
  (1500, '+', 'Projects Completed', 2),
  (200, '+', 'Happy Clients', 3)
) as v where not exists (select 1 from public.stats);

insert into public.metrics (value, suffix, label, sort_order)
select * from (values
  (8, '+', 'Years of experience', 1),
  (1500, '+', 'Projects delivered', 2),
  (200, '+', 'Clients served', 3)
) as v where not exists (select 1 from public.metrics);

insert into public.ticker_items (label, sort_order)
select * from (values
  ('Branding',1),('Social Media Design',2),('Campaign Design',3),
  ('Poster Design',4),('UI/UX Design',5),('App UI',6),
  ('Website UI',7),('Logo Design',8),('Print Design',9)
) as v where not exists (select 1 from public.ticker_items);

insert into public.project_categories (name, sort_order)
select * from (values
  ('Branding',1),('Social Media',2),('Campaign',3),('Print & Poster',4),('UI/UX',5)
) as v where not exists (select 1 from public.project_categories);

insert into public.projects (title, category, client, year, description, image_url, featured, sort_order)
select * from (values
  ('Nova Studio — Brand Identity','Branding','Placeholder client','2026','Logo, colour system and brand guidelines for a creative studio. Placeholder project — replace with real work in admin.','/images/work/brand-identity.svg',true,1),
  ('Season Sale — Social Campaign','Social Media','Placeholder client','2026','A full set of Facebook campaign creatives built around one bold offer message. Placeholder project.','/images/work/social-campaign.svg',true,2),
  ('FitTrack — Fitness App UI','UI/UX','Placeholder client','2025','End-to-end app interface: onboarding, dashboard, activity tracking and progress screens. Placeholder project.','/images/work/app-ui.svg',true,3),
  ('Music Fest — Event Poster','Print & Poster','Placeholder client','2025','Large-format festival poster with a loud typographic system. Placeholder project.','/images/work/poster-festival.svg',false,4),
  ('Aroma Coffee — Packaging','Branding','Placeholder client','2025','Shelf-ready coffee packaging with a warm, premium label system. Placeholder project.','/images/work/packaging.svg',false,5),
  ('E-commerce Website UI','UI/UX','Placeholder client','2025','Responsive online store interface designed to convert. Placeholder project.','/images/work/website-ui.svg',false,6),
  ('Burger Night — Food Campaign','Campaign','Placeholder client','2024','Key visual and social cut-downs for a restaurant weekend campaign. Placeholder project.','/images/work/social-food.svg',false,7),
  ('Saffron Kitchen — Restaurant Branding','Branding','Placeholder client','2024','Identity, menu and signage design for a family restaurant. Placeholder project.','/images/work/brand-restaurant.svg',false,8),
  ('Analytics Dashboard UI','UI/UX','Placeholder client','2024','Clean data dashboard interface with a component system. Placeholder project.','/images/work/ui-dashboard.svg',false,9)
) as v where not exists (select 1 from public.projects);

insert into public.brands (name, sort_order)
select * from (values
  ('Vejal Nai',1),('Shunno International',2),('Brand Placeholder',3),
  ('Your Brand Here',4),('Client Logo',5),('Studio Name',6),
  ('Company Ltd.',7),('Agency Partner',8)
) as v where not exists (select 1 from public.brands);

insert into public.experience (role, company, period, location, description, is_current, sort_order)
select * from (values
  ('Assistant Manager','Vejal Nai','1 year — Present','Dhaka, Bangladesh','Leading design output across branding, social media campaigns and marketing creatives, while keeping quality and deadlines consistent across every channel.',true,1),
  ('Managing Director','Shunno International Limited','4 years','Dhaka, Bangladesh','Directed the creative side of the company — brand direction, campaign planning and design delivery for a wide range of clients and industries.',false,2),
  ('Freelance Graphic & UI/UX Designer','Freelance','3 years','Worldwide (remote)','Built the foundation: logos, social media design, posters and interfaces for local and international clients, project after project.',false,3)
) as v where not exists (select 1 from public.experience);

insert into public.training (title, institution, year, description, sort_order)
select * from (values
  ('Graphic Design Training','Add institute name in admin','Year','Placeholder — replace with real training or certificate details from the admin panel.',1),
  ('UI/UX Design Course','Add institute name in admin','Year','Placeholder — replace with real training or certificate details from the admin panel.',2),
  ('Education','Add institution name in admin','Year','Placeholder — replace with real education details from the admin panel.',3)
) as v where not exists (select 1 from public.training);

insert into public.services (title, description, deliverables, sort_order)
select * from (values
  ('Logo & Brand Identity','A logo is only the start. I build complete identities — logo, colours, typography and guidelines — so your brand looks consistent everywhere it appears.','Logo suite · Colour & type system · Brand guidelines · Stationery',1),
  ('Social Media Design','Scroll-stopping Facebook and social creatives designed around one clear message, in complete campaign sets that keep your page looking alive.','Post design · Campaign sets · Cover & profile design · Ad creatives',2),
  ('Campaign & Key Visual','One strong key visual that carries the whole campaign — then adapted cleanly for social, print, outdoor and every size in between.','Key visual · Campaign adaptation · Banner design · Offer creatives',3),
  ('Poster & Print Design','Posters, flyers, brochures and packaging that read clearly from a distance and hold up close — print-ready, every time.','Poster · Flyer & brochure · Packaging · Print-ready files',4),
  ('App UI Design','Mobile app interfaces that feel effortless — clear flows, consistent components and screens your developer can build without guessing.','App screens · Design system · Prototype · Developer handoff',5),
  ('Website UI Design','Website interfaces designed to convert — strong hierarchy, honest spacing and a layout that works on phone, tablet and desktop.','Landing page · Full website UI · Responsive layouts · Design system',6)
) as v where not exists (select 1 from public.services);

insert into public.process_steps (title, description, sort_order)
select * from (values
  ('Brief','We talk through your goal, audience and deadline. I ask the questions that save revisions later.',1),
  ('Design','I explore directions and present the strongest concept, designed properly — not a rough sketch.',2),
  ('Revise','Your feedback, applied carefully. We refine colour, type and layout until it feels right.',3),
  ('Deliver','Final files in every format you need — print-ready, web-ready and organised for your team.',4)
) as v where not exists (select 1 from public.process_steps);

insert into public.tools (name, short_label, note, color, sort_order)
select * from (values
  ('Adobe Illustrator','Ai','Logo, branding & vector artwork','#FF9A00',1),
  ('Adobe Photoshop','Ps','Social creatives, posters & photo work','#31A8FF',2),
  ('Figma','Fg','App & website UI, prototypes','#A259FF',3),
  ('Adobe XD','Xd','Interface design & wireframes','#FF61F6',4),
  ('Adobe Premiere Pro','Pr','Video editing & motion cut-downs','#9999FF',5)
) as v where not exists (select 1 from public.tools);

insert into public.testimonials (name, role, quote, sort_order)
select * from (values
  ('Client Name','Role, Company — placeholder','Replace this with a real client testimonial from the admin panel. A short, specific quote about the work and the result works best.',1),
  ('Client Name','Role, Company — placeholder','Replace this with a real client testimonial from the admin panel. Mention communication, deadlines and design quality.',2),
  ('Client Name','Role, Company — placeholder','Replace this with a real client testimonial from the admin panel. Real words from real clients build trust.',3)
) as v where not exists (select 1 from public.testimonials);
