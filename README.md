# Tamim Hossain — Graphic Design & UI/UX Designer Portfolio

Full-stack, fully dynamic portfolio website with an admin CMS.
Design: dark artistic brushy theme (charcoal + vivid orange, paint splatters,
brush strokes, custom cursor) with a structure built for a working designer —
showreel, filterable work, brand marquee, experience, training, services,
process, tools, testimonials and a contact panel with a working form.

**Stack:** Next.js (App Router) + TypeScript · Supabase (Postgres, Auth,
Storage) · GSAP + ScrollTrigger · Lenis smooth scroll · Lucide icons ·
custom CSS design system (no Tailwind).

---

## Run it locally (works immediately, no backend needed)

```bash
npm install
npm run dev
```

Open http://localhost:3000

Without Supabase credentials the site runs on rich built-in seed content
(`src/lib/seed.ts`) with Tamim's real supplied facts, so the design is fully
visible. The admin panel at `/admin` shows setup instructions instead of
pretending to save. Nothing is faked: editing and the contact inbox unlock
only after Supabase is connected.

---

## Connect Supabase (one-time setup)

1. Create a free project at [supabase.com](https://supabase.com).
2. In the Supabase dashboard, open **SQL Editor**, paste the entire contents
   of [`supabase/schema.sql`](supabase/schema.sql) and click **Run**.
   This creates all tables, security policies (public can read published
   content only; only the admin email can write), the `media` storage bucket
   for uploads, and seed content matching the design.
3. Go to **Authentication → Users → Add user** and create the admin account:
   - Email: `tamimhossain908@gmail.com`
   - Password: choose a strong password (this is the `/admin` login).
4. Go to **Project Settings → API** and copy the **Project URL** and the
   **anon public key**.
5. Copy `.env.example` to `.env.local` and fill it in:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-PUBLIC-KEY
   NEXT_PUBLIC_ADMIN_EMAIL=tamimhossain908@gmail.com
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

6. Restart the dev server (`npm run dev`), open http://localhost:3000/admin
   and log in. You can now edit **everything** without touching code:
   site settings (name, hero, about, portrait, CV, showreel, contact, SEO),
   projects + categories, brands, services, experience, training,
   testimonials, tools, process, stats, metrics, ticker — with
   **Choose File** image upload + preview (no image-URL fields anywhere),
   reordering, draft/publish and featured toggles. Contact form messages
   arrive in the **Contact Inbox**.

> Changing the admin email later: update `NEXT_PUBLIC_ADMIN_EMAIL` **and**
> the email inside `supabase/schema.sql` policies, then re-run the policy
> section in the SQL editor.

---

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), **Add New → Project** and import the repo.
   Framework preset: **Next.js** (auto-detected). No build settings to change.
3. In **Settings → Environment Variables**, add the same four variables as
   `.env.local`, with `NEXT_PUBLIC_SITE_URL` set to your real domain
   (e.g. `https://tamimhossain.com`).
4. Deploy. Then in Supabase **Authentication → URL Configuration**, set the
   Site URL to your domain.
5. Log in at `https://your-domain/admin` and replace the placeholder
   projects, brands, training, testimonials, CV and showreel with real content.

---

## Folder structure

```
project/
├── public/
│   └── images/
│       ├── portrait.png          Client portrait (hero + about)
│       ├── work/                 Placeholder project artwork (SVG)
│       └── brands/               (brand logos are uploaded via admin)
├── supabase/
│   └── schema.sql                Tables, RLS policies, storage bucket, seed data
├── src/
│   ├── app/
│   │   ├── layout.tsx            Fonts (Poppins + Caveat), SEO metadata
│   │   ├── page.tsx              Homepage (server: loads content)
│   │   ├── admin/page.tsx        Admin route (/admin)
│   │   ├── api/contact/route.ts  Contact form API (validates, saves to DB)
│   │   ├── sitemap.ts            SEO sitemap
│   │   └── robots.ts             SEO robots (admin disallowed)
│   ├── components/
│   │   ├── Site.tsx              Page composition + GSAP/Lenis animation engine
│   │   ├── sections/             Header, Hero (+ticker/showreel), Work (+brands),
│   │   │                         About (+experience/training/testimonials),
│   │   │                         Services (+process/tools), Contact (+footer)
│   │   ├── ui/                   Cursor, paint motifs (splatter/squiggle/brush)
│   │   └── admin/                AdminApp (login, CRUD, inbox) + collections config
│   ├── lib/
│   │   ├── types.ts              Content types
│   │   ├── seed.ts               Built-in seed/placeholder content (fallback)
│   │   ├── supabase.ts           Supabase clients + configured check
│   │   └── data.ts               Data layer: Supabase if configured, else seed
│   └── styles/
│       ├── design-system.css     Colours, type scale, buttons, cursor, marquee
│       ├── site.css              Public site sections + responsive rules
│       └── admin.css             Admin dashboard styles
├── .env.example                  Environment variables template (no secrets)
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Content notes

- Real supplied facts are used as-is: Tamim Hossain, Graphic Design &
  UI/UX Designer, 8 years, Dhaka / worldwide, freelance available,
  1500+ projects, 200+ clients, tools (Illustrator, Photoshop, XD,
  Premiere Pro, Figma), Vejal Nai (Assistant Manager, 1 year),
  Shunno International Limited (Managing Director, 4 years),
  freelance (3 years), email / WhatsApp / LinkedIn / Facebook.
- Projects, brands, training, testimonials, CV and showreel are
  placeholders, clearly labelled, to be replaced from the admin panel.
- No Behance link (client has none). Services have no prices.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
