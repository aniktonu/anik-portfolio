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

- `cover.jpg` is the large picture on the home page and at the top of the case study. Use 1600 x 1000 or larger.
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

## The drag line

To add the line to a project, put `design.webp` (the Figma screen) next to `cover.webp` (the live site) in `public/projects/<slug>/`. Use the same size for both, 16:10. The hero uses `portrait-cutout.webp` and `portrait-drawing.webp`, which must also be the same size.
