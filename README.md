# blog

Source for my personal blog at <https://www.omusing.net>.

Markdown posts, rendered by [Jekyll](https://jekyllrb.com) with the [Chirpy](https://github.com/cotes2020/jekyll-theme-chirpy) theme, built by GitHub Actions and served by Cloudflare.

## Writing

Add a file named `_posts/YYYY-MM-DD-title.md` with front matter (`title`, `date`, `categories`, `tags`) and push to `main`. It appears on <https://stg.omusing.net>. Drafts pushed to `main` appear there too.

## Local preview

Install the gems once:

```sh
bundle install
```

On Windows, double-click `serve.bat` in the root folder, or run it from a terminal:

```powershell
.\serve.bat
```

It serves the site with drafts and live reload at <http://127.0.0.1:4000>. Press `Ctrl+C` to stop. Extra arguments are passed to Jekyll, for example `.\serve.bat --port 4001`.

On other systems:

```sh
bundle exec jekyll serve --drafts --livereload
```

Changes to `_config.yml` need a server restart.

## Deployment

GitHub Actions deploys two Cloudflare Workers. Their hostnames are declared in the wrangler files under `deploy/`.

| Address | Content | Workflow | Runs on |
| --- | --- | --- | --- |
| `stg.omusing.net` | The blog with drafts and future posts, behind a token | `deploy-stg.yml` | Every push to `main`, or manually |
| `www.omusing.net` | Empty landing page from `deploy/www/public/` | `deploy-www.yml` | Changes under `deploy/www/` on `main`, or manually |

`omusing.net` redirects to `www.omusing.net`.

### One-time setup

1. In Cloudflare, create an API token from the **Edit Cloudflare Workers** template, limited to your account and the `omusing.net` zone.
2. In GitHub, under Settings, Secrets and variables, Actions, add the repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
3. In Cloudflare, under the zone's SSL/TLS, Edge Certificates, turn on **Always Use HTTPS**.

### Staging access

Open <https://stg.omusing.net/?validate=amazing> once. It stores a cookie that lasts 30 days. Without it, staging answers "Not found".

The token is `STG_TOKEN` in `deploy/stg.wrangler.jsonc`. To change it, edit it there and push, which signs out every browser. This keeps casual visitors out, nothing more: the token is readable in the repo.

## Conventions

- Published posts: `_posts/YYYY-MM-DD-slug.md`.
- Work in progress: `_drafts/` (built on staging, and locally when `--drafts` is passed). Start from `_drafts/_TEMPLATE.md`.
- Images: `assets/img/posts/<slug>/`.
- Front matter: `title`, `subtitle` (shown under the title and in listings), `description` (the snippet in listings and SEO).
- Ordering: newest first by front matter `date`. Include time and timezone offset so same-day posts sort reliably.
