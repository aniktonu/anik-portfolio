# Anik Hasan Ahmed: portfolio

Built with Next.js, React, TypeScript and Tailwind CSS.

## Run it on your computer

    npm install
    npm run dev

Then open http://localhost:3000.

## Add project images

Put images in the project's folder. No code changes needed.

    public/projects/nidle/
    public/projects/team-pharmaceuticals/
    public/projects/team-developers/
    public/projects/medicine-reminder/
    public/projects/east-west-university/
    public/projects/team-security/
    public/projects/campaign-management/

- `cover.jpg` is the large picture at the top of the case study. Use 1600 x 1000 or larger.
- Any other image goes in the case study gallery, in name order: `01-live-monitor.png`, `02-kanban.png`.
- The file name becomes the caption, so name it after what it shows: `01-live-monitor.png` becomes "Live monitor".
- `public/portrait-cutout.webp` is your photo at the top of the home page, with the background removed. To use a normal photo instead, delete it and add your photo as `public/portrait.jpg`.
- `public/portrait-about.jpg` is the photo in About.

JPG, PNG, WebP and AVIF work.

## Change text

- `content/site.ts`: skills, about, experience, contact links and CVs
- `content/projects.ts`: projects and case studies
- `app/page.tsx`: headings and the introduction

## Change colors

The day and dark colors are at the top of `app/globals.css`.

## Effects

All in `app/globals.css`, with comments: button and project hovers, the cursor, and the scroll effects.
To give any element a cursor label, add `data-cursor="Your text"` to it.

## Update a CV

Replace the PDF in `public/cv/` and keep the same file name.

## Day and night screens

If a project's website has a dark mode, add `cover-night.webp` next to `cover.webp` in `public/projects/<slug>/`, at the same size. The screen then changes with the site's mode. `design.webp` is the same page in Figma. The home page uses the one from Team Pharmaceuticals.

## Home page pictures

Each project on the home page has the same quiet board (`components/thumb.tsx`). Add `still.webp` to `public/projects/<slug>/`: the studio picture, 3:2 and 1536 px wide or larger, with the object in the middle. `still-day.webp` is an optional day version. The real screen fades in over it on hover. That screen is `thumb.webp`, 16:10 and 1400 px wide or larger, with an optional `thumb-night.webp`. For an app, use `thumb-phones.webp`: two phones side by side on a transparent background.

A project with no still file shows its real screen, straight and uncropped. A project page with no cover shows a line drawing from `components/art.tsx`.
