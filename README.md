# AI4PH Lab website

Static website for **https://luheholly.com**, built with plain HTML, CSS, and JavaScript. There is no build step or package installation.

## Deploy with GitHub Pages

1. Push the contents of this folder to the root of the GitHub repository you want to publish.
2. In repository **Settings → Pages**, enable deployment from the `main` branch and `/ (root)`.
3. Set the custom domain to `luheholly.com` in the Pages settings. The checked-in `CNAME` file records this domain for GitHub Pages.
4. Configure the domain's DNS with your DNS provider to point it at GitHub Pages, then enable **Enforce HTTPS** in Pages when the option becomes available.

The site canonical URLs and social sharing metadata use `https://luheholly.com`. If the repository is not yet connected to this domain in GitHub Pages, configure that connection before expecting the domain to serve the site.

## Local preview

From this directory, run:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Publications are loaded from `data/publications.bib`, so use a local server rather than opening the HTML files directly.

## Updating the site

- **Publications:** add real BibTeX entries to `data/publications.bib`. Use `keywords = {selected}` to feature an entry on the homepage. Titles link to the DOI when a `doi` field is present, or to the `url` field otherwise.
- **Projects:** add and update project records in `data/projects.json`. Copy an existing object and fill in its fields; only `title`, `status`, and `summary` are required. Use `description` for more context, `period` for dates, arrays for `funders`, `team`, `partners`, and `outcomes`, and `{ "label": "Project website", "url": "https://..." }` objects in `links`. Keep unused optional values as empty strings or empty arrays. Status options are `active`, `published`, `completed`, and `planning`. The site renders these records on `projects.html` automatically.
- **People and research:** edit the sections in `index.html` with current, verified information.
- **Design:** shared styles are in `assets/style.css`. `assets/sky.js` changes colors by each visitor's local time; add `?sky=sunrise`, `?sky=day`, `?sky=sunset`, or `?sky=night` to preview a phase.

The starter publication list has intentionally been left empty so placeholder citations are not published as real work. Add verified publications and lab contact details before advertising those sections as complete.
