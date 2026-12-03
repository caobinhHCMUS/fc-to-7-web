# Football Club Showcase

A responsive, editorial-style football club website built with Next.js, TypeScript, Tailwind CSS, and Supabase. It includes a public club site, player profiles, a photo gallery, and an authenticated content-management area.

> **Demo content:** The sample squad, biographies, and gallery are illustrative placeholders. They are not real club records. No player statistics are seeded; only verified statistics should be added by an administrator.

## Features

- Homepage with club introduction, featured player, squad preview, and photo highlights.
- Squad search, position filters, shirt-number sort, and linked player profiles.
- Player profiles with shareable metadata, optional personal details, achievements, and verified statistics.
- A public Achievements page aggregating published player milestones.
- Gallery albums, position/category filtering, keyboard-accessible full-screen viewer, lazy-loaded responsive images, and paginated loading.
- Admin sign-in backed by Supabase Auth, profile-role authorization, server-side CRUD for players, albums, photos, and club settings.
- Image uploads to public Supabase Storage buckets with server-side MIME and 4 MB size checks.
- PostgreSQL schema, development seed data, row-level security, and storage policies.
- Dynamic sitemap, robots rules, Open Graph metadata, loading/error/not-found states.
- Supabase-free local demo mode using included illustrative content.

## Technology

- Next.js App Router, React, TypeScript
- Tailwind CSS v4, a local shadcn/ui-style Button primitive, and a small custom editorial design system
- Lucide React icons
- Supabase PostgreSQL, Auth, and Storage (`@supabase/ssr`, `@supabase/supabase-js`)
- Zod validation for server actions
- Vercel deployment

The shadcn/ui Button is a local component built from Radix Slot and class-variance-authority; club-specific layouts use the custom editorial design system.

## Folder structure

```text
.
├── public/
│   └── images/branding/club-mark.svg      # Temporary club crest
├── src/
│   ├── app/
│   │   ├── (public)/                      # Public site route group
│   │   │   ├── page.tsx                   # Homepage
│   │   │   ├── about/page.tsx
│   │   │   ├── achievements/page.tsx       # Published player milestones
│   │   │   ├── squad/page.tsx
│   │   │   ├── players/[slug]/page.tsx    # Dynamic, SEO-friendly profile
│   │   │   ├── gallery/page.tsx
│   │   │   └── layout.tsx                 # Shared public header/footer
│   │   ├── admin/
│   │   │   ├── login/page.tsx             # Public sign-in page
│   │   │   └── (protected)/               # Authenticated admin routes
│   │   │       ├── layout.tsx             # Server-side role check and nav
│   │   │       ├── page.tsx               # Dashboard
│   │   │       ├── players/                # Player list and CRUD forms
│   │   │       ├── gallery/page.tsx        # Album/photo management
│   │   │       └── settings/page.tsx       # Club identity and social links
│   │   ├── api/gallery/route.ts            # Cached, paginated gallery endpoint
│   │   ├── globals.css                     # Shared visual system and responsive rules
│   │   ├── layout.tsx                      # Root metadata/layout
│   │   ├── loading.tsx
│   │   ├── error.tsx
│   │   ├── not-found.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── gallery/                        # Gallery filtering and lightbox
│   │   ├── layout/                         # Public header, footer, shell
│   │   ├── players/                        # Player cards and squad browser
│   │   └── ui/button.tsx                   # shadcn/ui-style shared button
│   ├── features/
│   │   ├── admin/actions.ts                # Validated server actions
│   │   ├── gallery/mock-data.ts
│   │   └── players/mock-data.ts
│   ├── lib/
│   │   ├── auth/admin.ts                   # Shared server authorization
│   │   ├── data.ts                         # Cached public data access/fallbacks
│   │   ├── supabase/public.ts
│   │   ├── supabase/server.ts              # Cookie-aware server client
│   │   └── utils.ts
│   └── types/database.ts                  # Supabase/domain types
├── supabase/
│   ├── migrations/                         # PostgreSQL schema, indexes, RLS, storage
│   ├── seed.sql                            # Illustrative demo records
│   └── config.toml
├── .env.example
├── next.config.ts
├── package.json
└── README.md
```

### Responsibilities and architecture

Public routes are Next.js Server Components by default and require no login. There is no public registration or account creation flow. `lib/data.ts` reads public content with the anon key and caches it for five minutes; when public Supabase configuration is absent it returns the included local demonstration data. Existing player achievement entries are shown on the public Achievements page. The current schema treats stored showcase content as published (there is no draft status). The gallery endpoint returns fixed-size pages. Small client components provide squad filtering, mobile navigation, and the gallery viewer.

Admin pages live in the `(protected)` route group, so the URL remains `/admin/...`. Its server layout verifies the authenticated user and checks their `admin_profiles` role before rendering admin content. Server actions repeat that authorization before every write. PostgreSQL RLS is the independent database-level boundary. No Supabase service-role key is used by the app.

## Database schema

- `players`: UUID primary key, unique URL slug, non-unique shirt number, position enum, player details, optional portrait, featured flag, achievements, and timestamps.
- `player_statistics`: one-to-one with players (`player_id` unique, `ON DELETE CASCADE`); nullable count fields remain empty unless verified values are supplied.
- `gallery_albums`: album metadata and optional cover.
- `gallery_photos`: many-to-one album relationship (`ON DELETE CASCADE`).
- `club_settings`: club name, logo, description, brand color, and social links.
- `admin_profiles`: one profile per Supabase Auth user with `admin` or `editor` role.

Indexes support player position/number, featured players, album chronology, and photos within an album. The migration enables RLS on every table, allows public reads only for showcase content, and limits writes to authorized profiles. Public Storage read access is limited to the three showcase buckets; uploads, updates, and deletes require an authorized profile. The latest migration caps all three image buckets at 4 MB.

## Requirements and installation

- Node.js 20.9 or later and npm
- Supabase account/project for admin and persistent content
- Supabase CLI only if you want to run the local Supabase stack or apply migrations from the CLI

```powershell
npm install
Copy-Item .env.example .env.local
```

The site can run immediately with no credentials and uses its illustrative local data. Admin pages require a configured Supabase project.

## Supabase configuration

1. Create a Supabase project and copy its project URL and publishable/anon key into `.env.local`.
2. Apply the migration and seed using the Supabase CLI:

   ```powershell
   npx supabase login
   npx supabase link --project-ref YOUR_PROJECT_REF
   npx supabase db push
   ```

   For a local Supabase stack, run `npx supabase start` followed by `npx supabase db reset`. The reset command applies migrations and `supabase/seed.sql`. To load the illustrative seed into a linked project, run the contents of `supabase/seed.sql` in the Supabase SQL editor after `db push`.
3. Configure Auth email/password sign-in in the Supabase dashboard and disable public sign-ups. Create administrator accounts manually using **Authentication → Users**; the website has no public registration flow.
4. Grant that user access by running this query in the Supabase SQL editor, substituting their Auth user UUID:

   ```sql
   insert into public.admin_profiles (user_id, role)
   values ('AUTH_USER_UUID', 'admin');
   ```

   Use `editor` for a content editor. Never expose the Supabase service-role key in the browser or add it to a public environment variable.
5. Storage buckets are created by the initial migration. Their public-read and admin-write policies are included there.

## Environment variables

| Variable | Required | Purpose |
|---|---:|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for metadata, sitemap, and robots |
| `NEXT_PUBLIC_SUPABASE_URL` | For Supabase | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For Supabase | Public anon/publishable key; RLS protects writes |
| `SUPABASE_SERVICE_ROLE_KEY` | No | Reserved for trusted operational scripts; not used by the web app |

Cloudinary is not configured; images are uploaded to Supabase Storage. `.env.local` is ignored by git.

## Local development and checks

```powershell
npm run dev       # http://localhost:3000
npm run lint      # ESLint
npm run typecheck # TypeScript without emit
npm run build     # Production build
npm start         # Run the production build
```

## Admin content workflow

- Add/edit players, optional details, achievements, featured status, and portrait.
- Add only real, verified statistics. Blank statistics are omitted from public player profiles.
- Add/edit/delete albums, upload photos to albums, and delete photos.
- Update the club name, identity, primary accent color, and social URLs.
- Images are limited to JPEG, PNG, WebP, or AVIF and 4 MB to stay within Vercel's Server Action request limit. Supabase Storage bucket limits are kept in sync by the latest migration.

## Deployment to Vercel

1. Push the project to GitHub and import it into Vercel.
2. Set `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel's environment settings for each deployment environment.
3. Apply the Supabase migration and create an authorized profile as described above.
4. Deploy. The Next.js image allowlist permits Unsplash demo images and Supabase Storage images.
5. Replace illustrative content and external image placeholders with club-approved assets before launch.

## Performance and scalability

The application uses server-rendered public pages, five-minute cached public data, paginated gallery reads (30 photos per request), responsive Next Image sizing/optimization, lazy-loaded gallery images, indexed database queries, and CDN-delivered Supabase Storage media. This is a simple monolithic Next.js application; Supabase and Vercel can scale independently without introducing microservices. These design choices are not a guarantee of 100 concurrent users; validate the production project with representative load testing and monitor database, image, and function limits.

## Security

- RLS is enabled for every application table and storage object write.
- Admin authorization uses Supabase `auth.getUser()` and a role lookup on the server in both protected layouts and mutation actions.
- Inputs are validated server-side with Zod; the database also applies constraints.
- Public content uses only the anon key. The optional service-role variable is not read by app code.
- Image MIME types, size, and storage buckets are constrained in application code and Supabase.
- `.env.local`, build output, and dependencies are excluded from git.
- Configure strong Auth policies, secure admin accounts, HTTPS, and production secrets in the hosting provider.

## Future improvements

- Add integration/E2E coverage and accessibility audits.
- Add richer admin feedback, audit logging, and role-management UX.
- Generate responsive WebP/AVIF variants and clean up replaced/deleted Storage objects.
- Add pagination for admin photo tables and bulk media upload.
- Replace demo copy and assets with approved club branding and verified player records.
- Run load tests against the configured Vercel and Supabase plans before peak traffic.
