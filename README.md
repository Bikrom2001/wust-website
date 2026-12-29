# WUST main campus website

Next.js (App Router), Tailwind CSS 4, JavaScript. Needs Node 20.9 or newer.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Editing content
All section content, links and dates are in `data/`. Headings and short intros are in each file in `components/sections/`.

| To change | Edit |
|---|---|
| Degrees and concentrations, and which programs are in the slider (`featured`) | `data/programs.js` |
| Event cards and calendar | `data/events.js` (add one line per event; finished events hide themselves) |
| News cards | `data/news.js` |
| Campus life: intro, slides and photos | `data/campus.js` (`campusLife`, `moments`) |
| Request information form: text, photo, office hours, student types | `data/admissions.js` |
| Menu bar, mega menus and footer links | `data/navigation.js` (footer map: `public/world-map.svg`, international map: `public/world-dots.svg`) |
| Phone, address, main links | `data/site.js` |
| About the University: text, arches, leaders | `data/about.js` |
| Our story: text, YouTube video, mission | `data/story.js` |
| Student success stories, student quotes and survey figures | `data/stories.js` |
| Accreditation logos | `data/accreditation.js` |
| Photos, logos, banner video | `data/images.js` |

The whole site uses Figtree, bundled in `app/fonts` under the SIL Open Font License. Colors and type sizes are in the `@theme` block of `app/globals.css`.

## Before launch
1. Photos and logos load from the current wust.edu. Copy them into `public/` with the same paths, then set `media` to `""` in `data/images.js`.
2. Links to inner pages point at the current wust.edu. Keep those URLs working or update them in `data/`.
3. Have the university confirm every accreditation logo in `data/accreditation.js`. Its logos also load from wust.edu.
4. Confirm which school each degree belongs to in `data/programs.js`.
5. The banner film in `public/video/` is edited from WUST photos. Swap in real campus footage when you have it (silent, no on-screen text, under about 6 MB).
6. The news photos have headlines printed on them, so the page zooms past the text (`imageClass` in `data/news.js`). Clean photos would look sharper.
7. Program card photos are in `public/programs/`. BSBA, MBA, STEM-MBA, BSIT and MSCS come from the current wust.edu. MSIT, MADSAI, MASE, AOS, MAC and MBCC are free stock from Pexels (photo IDs 1181354, 7693218, 7988742, 4149040, 35645526, 5407220). The Christmas and New Year photos in `public/events/` are also from Pexels (717988, 37594928). Replace them with real WUST photos when you can: keep the file name and nothing else needs to change.
8. Connect the request form. It sends each request as JSON to the address in the `INQUIRY_WEBHOOK_URL` environment variable (your CRM, a form service or an automation that emails admissions). Until that is set nothing is sent, and the form points visitors to the current WUST form, email and phone. Test it once with a real request, and add a rate limit or CAPTCHA at your host if spam arrives.
9. Add real student quotes to `data/stories.js`. wust.edu has none published today, so the card tells two true stories instead. Get each student's written permission for the words, name and photo. Update the survey figures and the 90% placement rate whenever wust.edu changes them.
