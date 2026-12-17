# JARA Tech PVT. LTD.

English and French company website built with Next.js, React, TypeScript and GSAP. The homepage lives at `/` and the French site at `/fr/`.

## Running locally

Use Node.js 22.13 or newer and npm. Run `npm ci` for a fresh checkout, then `npm run dev` and open [localhost](http://localhost:3000/). On Windows, use `npm.cmd` if PowerShell blocks npm scripts.

Run `npm run build` to generate the route types and a production build. Run `npm run check` to check TypeScript and `npm start` to serve the build.

## Company details

Copy `.env.example` to `.env.local`. Public values take effect after a rebuild.

| Setting | Purpose |
| --- | --- |
| NEXT_PUBLIC_EMAIL | Public contact address |
| NEXT_PUBLIC_WHATSAPP | International number including country code |
| NEXT_PUBLIC_BOOKING_URL | HTTPS scheduling link |
| NEXT_PUBLIC_LINKEDIN | HTTPS company profile |
| JARA_INBOX | Private absolute directory for incoming requests |

## Enquiries

The contact endpoint validates requests and writes each one to a separate JSON file. The default inbox is `.jara-inbox/` under the project root and is excluded from Git. The form saves requests for manual follow-up. It does not send mail. Without a booking link, visitors can request a call by providing availability and a time zone.

For deployment use a Node server with private, persistent, writable storage. Set `JARA_INBOX` outside the public directory and deployment releases. If using an ephemeral or read-only host, replace the file writer in `app/api/contact/route.ts` with a durable database or delivery service first. Configure host-level rate limits for public traffic. The built-in duplicate check is per process.

## Editing the site

- Update service descriptions, portfolio concepts, and FAQ responses in `app/content.ts`. The assistant uses local keyword matching and runs entirely in the browser.
- Edit the page compositions in `app/[[...slug]]/page.tsx` and `app/sections.tsx`. Keep both languages in sync.
- The images in `public/work/` and the studio rendering are AI-generated concept artwork. Replace them with approved material as it becomes available. Review service, privacy and terms copy before publishing.
