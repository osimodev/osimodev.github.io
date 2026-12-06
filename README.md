# osimodev.github.io

The account hub for [osimodev](https://github.com/osimodev): <https://osimodev.github.io/>

Open-source AI agent tools built with Grok, including [boxbrowse](https://osimodev.github.io/boxbrowse/) (a text-mode browser for AI agents) and [nix.brain](https://osimodev.github.io/nix-brain/) (graph memory for local LLMs). Free, MIT licensed, no telemetry. Independent projects, not official xAI or Grok products.

## Add a project

Every card on the site is data-driven. Edit [`projects.json`](projects.json) and add one entry:

```jsonc
{
  "id": "my-repo",
  "name": "my-repo",
  "status": "live",            // "live", "preview" (live, early preview) or "soon"
  "version": "v0.1.0",         // optional
  "tagline": "One line.",
  "description": "Two honest sentences.",
  "tags": ["python", "cli"],
  "links": [
    {"label": "Website", "url": "https://osimodev.github.io/my-repo/", "primary": true},
    {"label": "GitHub", "url": "https://github.com/osimodev/my-repo"}
  ]
}
```

A `"preview"` project shows a "Live · early preview" badge; a `"soon"` project shows "Coming soon · early preview". Push to `main` and GitHub Pages redeploys.

Preview locally: `python3 -m http.server -d . 8000`

---

If you installed it and enjoyed it, don't buy us a coffee. All I ask is that you watch at least one of [our YouTube videos](https://www.youtube.com/@jnjaistudio) in full.
