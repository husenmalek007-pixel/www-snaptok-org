Platform-specific downloader pages should reuse `DownloaderForm` and provide route-level metadata; this keeps extraction behavior consistent while giving internal links and search engines a stable page URL.

## Facts (read before writing any page text)

- `facts.md` is the only source for claims about SnapTok. Read it before you add or change page text, metadata or JSON-LD.
- Never add a named person, photo, job title, bio, review or testimonial. The author is always "SnapTok editorial team", as an `Organization` in JSON-LD, never a `Person`.
- Never say that a platform works when `facts.md` says it does not. Mark it as "not supported yet" (`unsupported: true` in `src/lib/platforms.ts`).
- If `facts.md` does not confirm something, leave it out. Do not guess.
