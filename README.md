# Apex Coat Solutions: Website

Premium, mobile-first business website for **Apex Coat Solutions**, *Excellence in Every Finish.*
Built with **Next.js 16 (App Router)**, **Tailwind CSS 4** and **Lucide** icons. Ready for Vercel.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repository. Framework is detected as Next.js; no settings needed.
3. (Recommended) add the environment variable `NEXT_PUBLIC_WEB3FORMS_KEY` (see below), then redeploy.
4. In **Settings → Domains**, add `apexcoatsolutions.com` and `www.apexcoatsolutions.com` and follow the DNS instructions.

Any other static host: `npm run export` writes a fully static site to `/out`.

## Contact form setup (2 minutes, free)

1. Go to https://web3forms.com, enter **apexcoat.in@gmail.com**, and copy the Access Key they email you.
2. Add it as `NEXT_PUBLIC_WEB3FORMS_KEY` in Vercel (Settings → Environment Variables) or in a local `.env.local`.
3. Redeploy. Enquiries now arrive in the inbox, and the visitor sees a "Thank you" message.

Until a key is set, the form still works: on submit it opens the visitor's email app with all the details filled in, shows a confirmation, and offers a one-tap "Send on WhatsApp" with the same details.

## Where to edit things

| What | File |
| --- | --- |
| Phone, email, WhatsApp number and message, website, social links, Google Map | `lib/site.ts` |
| Services (titles, text, bullet points, images) | `lib/services.ts` |
| Project gallery images and categories | `lib/projects.ts` |
| Testimonials (currently placeholders) | `components/Testimonials.tsx` |
| Colours and fonts | `app/globals.css` (`@theme` block) |
| SEO title, description, structured data | `app/layout.tsx` |

### Replace illustrative photos with real project photos

The hero, service and gallery images are **illustrative stock photos** (Unsplash) and are labelled as such on the site.
To show real work, copy photos into `public/images/projects/` and in `lib/projects.ts` add entries such as:

```ts
{ src: "/images/projects/villa-exterior.jpg", alt: "Villa exterior repaint", title: "Villa exterior", categories: ["Exterior Painting", "Residential Projects"], illustrative: false },
```

Set `illustrative: false` only for genuine Apex Coat Solutions projects; the "Illustrative" badge is then removed automatically. You can also delete the notice box at the top of the gallery in `components/Projects.tsx` once all images are real.

### Testimonials

Replace the three placeholder entries in `components/Testimonials.tsx` with genuine reviews (with the customer's permission) and set `placeholder: false`. Update the intro sentence in the same file once real reviews are in.

### Social media

Fill in the URLs in `lib/site.ts` → `social`. Icons appear automatically in the footer; empty ones stay hidden so there are no dead links.

### Google Maps

Once the business location is confirmed, open Google Maps → Share → **Embed a map**, copy the `src` URL from the iframe code and paste it into `mapEmbedUrl` in `lib/site.ts`. Also consider adding the address to the structured data in `app/layout.tsx`.

## Brand assets

- `public/images/logo-full.jpg`: original logo artwork, as supplied.
- `public/images/logo.webp`: horizontal header version (the logo's own A mark and wordmark placed side by side, background removed, no redrawing or recolouring).
- `public/images/logo-stacked.png`: the full logo with the background removed, used in the footer.
- `public/images/logo-mark.png`: the A mark on its own.
- `public/images/og-image.jpg`: social sharing image made from the logo.
- `public/images/founder-suresh-rathod.jpg`: founder portrait.
- `app/icon.png`, `app/apple-icon.png`: browser and home-screen icons cropped from the logo.

An SVG version of the logo from the designer, if available, would look even sharper.

## Content rules followed

No address, service areas, ratings, review counts, statistics or certifications have been invented. The only figure used is the verified 25 years of experience. Stock photographs are labelled as illustrative and testimonials are clearly marked as placeholders.
