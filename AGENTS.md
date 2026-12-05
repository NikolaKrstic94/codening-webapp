# Codening Webapp — Project Rules

## Commit messages

Plain, human-readable English. No jargon, no fancy words, no
conventional-commit prefixes like `feat:` or `chore:`.

Structure:

- One title line that explains what the commit does.
- A blank line.
- Bullet entries, one per thing that changed, each describing that whole
  change:

```
Scaffold the Angular app and wire up the logo assets

- created the Angular 22 project files in the repo root
- copied the four Codening logo files into public/assets
- set the build to use a relative base href so the site works from any folder
```

One thing changed = one bullet entry. Keep bullets factual and specific.
