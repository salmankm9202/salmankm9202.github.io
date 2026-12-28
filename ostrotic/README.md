# Ostrotic Technologies

Responsive React website with a three-scene gallery, English, German, French and Italian copy, service selector, QuickFix Switzerland concept demo and project inquiry form.

## Run
Use Node 20+ and npm. Run `npm ci`, then `npm run build`. Serve the directory with `python3 -m http.server 8000` and open http://localhost:8000/. Commit site.js after editing app.jsx or copy.js. GitHub Pages serves the checked-in assets directly. Link to a language and section using e.g. `?lang=fr#capabilities`.

## Contact
Edit OSTROTIC_EMAIL in settings.js to change the public recipient. Submit a sample inquiry from the published page and click the FormSubmit activation link in the recipient mailbox (check spam). Repeat after any address change. Verify another submission reaches the inbox. A successful API response indicates service acceptance, not confirmed delivery. The email link works independently. This static site has no database. Review FormSubmit privacy terms, business details and any required legal notices before commercial use.

## Files
- app.jsx and copy.js contain the UI and localized content. style.css includes responsive and reduced-motion styling.
- sculpt.py is the optional Blender 4.3 artwork generator. Run from this directory with blender -b -P sculpt.py to regenerate the three WebP assets.
- Manrope is bundled under the SIL Open Font License. Icons by Lucide and Simple Icons. Technology names and logos belong to their respective owners and imply no endorsement.
