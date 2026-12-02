# One Developers — CMS Admin Panel

A dark-mode, super-easy CMS Admin Panel built for **One Developers** (`https://one-developers-six.vercel.app/`), allowing anyone to edit every single word, image, video, PDF, project detail, booking form clause, and section-level SEO & Meta tags.

## Running Locally

```bash
npm install
npm run dev
```

Then open:
- **Admin Panel:** `http://localhost:3000`
- **Live Website Preview:** `http://localhost:3000/preview`
- **One Signature Tower Preview:** `http://localhost:3000/preview/projects/one-signature-tower`
- **Square One Mall Preview:** `http://localhost:3000/preview/projects/square-one-mall`
- **Booking Form Preview:** `http://localhost:3000/preview/booking-form`

## Features
- **Every Section & Every Word Editable:** Hero, Values Marquee, About (`08`), Vision & Mission (`01`/`02`), Our Standard (4 guiding principles), Projects (`01`–`07`), Construction Footage video, Evidence in Detail (5 tabs), Contact Section, Booking Form (including all 32 Terms & Conditions clauses), Header, Footer, and 404 Page.
- **Every Project End-to-End:** Edit card details, hero image, description, Google Maps link, facilities, 14-photo galleries, PDF downloads, and next-project links.
- **Media Uploader:** Upload custom images, videos, or PDFs directly (stored in `public/uploads/`) or paste URLs, with live thumbnail previews and alt text editing.
- **Per-Section & Per-Page SEO:** Edit Meta Title, Meta Description, Keywords, OG Title/Description/Image, Canonical URL, and Robots with a live Google Search Snippet Preview.
- **Quick Find Word Search:** Search any word on the website from the Dashboard and jump straight to the exact section to edit it.
- **Persistent JSON Storage & Audit Log:** Changes persist in `data/site-content.json`, enquiries in `data/enquiries.json`, and every edit is recorded in `data/audit-log.json`.
