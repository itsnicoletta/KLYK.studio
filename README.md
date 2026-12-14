KLYK.Studio

This project is my portfolio as an independent digital designer and front-end developer. 

The main goal is to showcase the project and work I have done as a single and as a team player. 

## Development and deployment

Use Node.js 22.12 or later and run `npm ci` to install dependencies. Start Nuxt locally with `npm run dev`. To preview the static build, run `npm run generate` followed by `npm run preview`.

Netlify runs `npm run generate` and publishes `.output/public`. The URLs in `public/sitemap.xml` are prerendered in both languages, with metadata in the generated HTML. Add new public detail URLs to the sitemap when you publish a project or service.

## Browser checks and code map

Run `npm test` to generate the site and check About, social packages and contact navigation at mobile, tablet and desktop widths in Italian and English. The suite also checks the quote-only packages on each service page at mobile width. Playwright CLI uses Microsoft Edge on Windows and Chrome elsewhere. Set `KLYK_TEST_BROWSER` to choose another installed browser channel. The tests use a loopback preview and block third-party requests. They open the contact form without submitting it.

With the Graphify CLI installed, run `npm run graphify` to refresh the local source-code graph. The generated `graphify-out` directory is ignored by Git.

## CRO skill review

Apply [the local patch](tools/cro-screen-simplification.patch) to a checkout of Corey Haines’s Marketingskills at commit `64d38bd` using `git apply <path-to-patch>` from that checkout. It rephrases the page-clarity and email-field guidance. Scan that checkout’s `skills/cro` with `skillspector scan <path-to-skills/cro> --no-llm --baseline <path-to-tools/cro-skillspector-baseline.json> --show-suppressed`. The baseline matches only the MIT warranty disclaimer in the optional counting script.
