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

Each project on the home page shows its real screen on a laptop or phone (`components/thumb.tsx`). The picture is `public/projects/<slug>/thumb.webp`, at 4:3 and 1600 px wide.

A project page with no cover shows a line drawing from `components/art.tsx`.

A longer project page, like Team Developers, uses `story` in `content/projects.ts`. Its pictures are `.webp` files in `public/projects/<slug>/story/`, named as in the story.
