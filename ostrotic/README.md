# Ostrotic Technologies • Studio edition 4

A React site with 18 addressable views in English, German, French and Italian. Routes use hashes so direct links work on GitHub Pages without a server rewrite.

## Setup
Use Node 20+ and npm. Run `npm ci`, then `npm run build`. Serve this directory with `python3 -m http.server 8000` and visit http://localhost:8000/. Commit site.js after changing app.jsx, expansion.jsx or copy.js. Static deployment uses the checked-in bundle. To change the recipient edit settings.js. The recipient is public.

## Pages
- #home — three hero scenes, multi-service brief planner, project preview, process and FAQ
- #capabilities — service directory
- #software, #web, #mobile, #integrations, #design, #quality, #cloud, #data, #support — service details
- #work — product lab, sprint capacity calculator and release checklist
- #product — QuickFix Switzerland sample booking. Fictional offers, no payments or reservations.
- #careers — four fictional roles, no application collection. Update Careers in expansion.jsx when hiring begins. The team image is illustrative.
- #approach — studio and delivery process
- #faq, #contact, #privacy — help and inquiries
- Example localized deep link — ?lang=de#mobile

## Inquiry operations
Select a service and review the brief. A visitor can download the text, open a prepared draft in Gmail or a local email app, or submit via FormSubmit. Email drafts still need the visitor to press Send. FormSubmit requires a one-time recipient activation when setting up an address. Check the recipient inbox and spam folder, activate, then test again. Confirm receipt before relying on the automated route. The site does not store a copy in a database. Review legal registration details, business disclosures, third-party privacy terms and recipient settings before commercial launch.

## Assets
Instrument Serif under SIL OFL. Original generated Zürich, Alpine, architecture and road illustrations. Manrope under SIL OFL, Lucide icons, Simple Icons brand marks. Technology logos do not imply endorsement.
