# AGENTS.md

## Persistent Memory

Use the approved navigation, typography, publication catalog and academic service layout from 543d789 unless explicitly changed. Preserve newer content. Ordinary updates, synchronization, or redesign do not authorize restoring held honors.

## Repository Purpose

This is Shilong Bao's academic personal homepage, built with Jekyll/GitHub Pages
on top of the AcadHomepage/Minimal Mistakes style stack.

Treat this repository as a public-facing personal website. Changes should improve
clarity, credibility, readability, and visual polish without making the page feel
like a generic marketing landing page.

## Current Stack

- Static site generator: Jekyll via the `github-pages` gem.
- Main content: `_pages/about.md`.
- Site metadata and author profile: `_config.yml`.
- Navigation data: `_data/navigation.yml`.
- Layout and reusable markup: `_layouts/` and `_includes/`.
- Theme and site styling: `_sass/`, with project-specific overrides in
  `_sass/_custom.scss`.
- Assets: `images/`, `assets/css/`, `assets/js/`, and `assets/fonts/`.
- Local server: `bash run_server.sh`, which runs `bundle exec jekyll serve -l -H localhost`.

## Working Rules

- Check `git status --short` before editing. This repo may have many existing
  user changes; do not revert or overwrite changes you did not make.
- Keep edits scoped. Prefer content changes in `_pages/about.md`, metadata in
  `_config.yml`, and design changes in `_sass/_custom.scss`.
- For the live folio layout, use `assets/css/folio.css` and `assets/js/folio.js`.
  Check navigation highlighting, year grouping and responsive service columns
  against the approved layout when changing these files.
- Avoid editing vendor/theme files under `_sass/vendor/` unless there is no
  practical alternative.
- Preserve GitHub Pages compatibility. Do not add unsupported Jekyll plugins or
  build steps without confirming that deployment can still run on GitHub Pages.
- Keep public profile information accurate. Do not invent affiliations, awards,
  publications, links, or dates.
- This site includes Chinese and English text. Preserve file encoding and verify
  rendered output after editing multilingual content.

## English-Only Publication (2026-12-05)

- The public site is temporarily English-only. Keep the Chinese homepage source
  for recovery, but do not publish its content or a language-switch control.
- `_config.yml` sets `chinese_homepage_enabled: false` and excludes
  `_pages/about-zh.md`; the English homepage's `redirect_from` includes `/zh/`
  so the existing redirect plugin publishes only an English redirect stub at
  that address. It is noindex and excluded from the sitemap by the plugin.
- Do not restore Chinese without explicit user approval. Restoration requires
  enabling the flag, removing the Chinese source exclusion, and removing `/zh/`
  from the English page's redirect aliases. The six hidden honors must remain
  hidden even if Chinese publication is later restored.

## Independent Chinese And English Profiles

- Write the Chinese and English homepage profiles independently for their own
  readers. Do not produce the Chinese profile by directly translating or
  mechanically mirroring the English profile, or vice versa.
- Keep names, roles, dates, awards, publications, and other shared facts
  consistent, but allow different structure, emphasis, length, and wording.
  For assistant-drafted copy, prefer natural academic Chinese without
  duplicating detailed lists already shown elsewhere on the page. When the user
  supplies final Chinese copy, preserve its wording, scope, and detail even if
  it is longer. Fix broken Markdown links without changing their destinations.
- When the user requests a change to only one language, change only that page
  unless they explicitly request cross-language updates.
- Public homepage copy presents the current facts directly. Do not add update
  notes such as “含本次录用”, editorial narration, placeholders, or engineering
  and source-verification notes to published content. Keep factual statuses
  such as “已录用” on a publication or “已结题” on a project. Keep maintenance
  notes in non-rendered source, and check both generated homepages for leakage.

## Publication Citation Style

- Format conference papers in compact conference style: official venue acronym,
  page range when available, and year; for example,
  `**NeurIPS**, pp. 2451–2464, 2022.`
- Do not display the full proceedings-series title, proceedings volume or issue,
  or publisher-series metadata for conference papers (for example,
  `Advances in Neural Information Processing Systems 35`, `PMLR 267`, or
  `AAAI 39(18)`) unless the user explicitly requests full bibliographic metadata.
- When official page numbers are unavailable, use the venue acronym and year
  without inventing pages. Preserve verified Oral, Spotlight, or Long Talk
  distinctions separately from the citation.
- A newly accepted paper without a public landing page must still use the same
  title hierarchy and catalog styling as linked publications. Render its title
  as a non-link title element, keep its publication metadata available to any
  catalog filters, and add the real link only after it becomes public. Never add
  a placeholder, unrelated, or fabricated link merely to obtain linked-title
  styling.
- Journal papers retain conventional journal metadata, including journal name,
  volume, issue, pages, and publication date when available.
- Preprints reuse the standard publication-list structure and styling, including
  borders, background, spacing, title hierarchy, and inline year/resources.
  Cite arXiv entries as `arXiv:<identifier>, <year>.` without an extra
  "arXiv preprint" prefix. Preserve the abstract and PDF links.
  Do not give them a separate rounded card or tinted container. Keyword pills
  use the existing publication-tag style.

## Academic Keywords

- Give every paper 2–3 distinct, community-standard research tags, including
  new papers, highlights, surveys, and preprints. Choose two relevant, searchable
  terms from the abstract or paper. Add a third only for a distinct contribution.
  Avoid umbrella disciplines, implementation details, and redundant synonyms.
- Prefer terms used by independent papers that readers could search on Google
  Scholar. If Scholar cannot be accessed, verify usage in primary publications
  and do not claim that Scholar indexing was directly checked.
- Never invent tags or use a paper-specific method, metric, or acronym as a
  field term. If two relevant terms cannot be substantiated, ask for the abstract
  or clarification before publishing. Do not pad the list.
- These are editorial homepage tags, not replacements for official author
  keywords. Reuse `_data/publication_topics.yml`. Keep all 12 main topics, including
  Learning Theory and AI4SCI, in a single All Topics dropdown alongside the four
  publication type buttons. Supporting tags use `filter: false`. Each catalog entry needs
  at least one main filter. Verify the visible tag count and filter results.

## Honors And Awards Ordering

- In Honors and Awards / 荣誉与奖励, separate personal honors from competition
  results in source order. Place personal honors first and competition results
  second, but render them as one continuous list without visible subgroup
  headings such as `Personal Honors`, `Competition Awards`, `个人荣誉`, or
  `竞赛获奖`.
- Within each group, sort entries in reverse chronological order, newest first.
  Keep all competition results together, including championships and other
  medals; do not interleave them with personal honors.
- Preserve the exact official award name when evidence provides one. On the
  Chinese page, a user-confirmed championship may be labeled `冠军`, with the
  official English award name retained in parentheses when useful. The English
  page should use the official award title.
- Keep News / 最新动态 as an independent reverse-chronological timeline; adding
  or regrouping an award must not remove its corresponding news item.

## Temporarily Hidden Personal Honors (2026-12-05)

- Until the user explicitly asks to restore them, keep all public mentions of
  these six personal honors hidden on both language homepages: the 2026 CGS
  Young Talent Support and Incentive Program; the 2025 ACM China Excellent
  Doctoral Dissertation Award Nomination; the Beijing 2025 High Innovation Plan
  Young Elite Scientists Sponsorship Program; the 2025 ACM China SIGMM
  Excellent Doctoral Dissertation Award; the 2025 CAS Distinguished Dissertation
  Award; and the 2024 BSIG Outstanding Doctoral Dissertation Award.
- This applies to About/bios, News, Honors and Awards, and any other rendering
  that reveals the user received these honors. It overrides the ordinary rule
  requiring corresponding News entries to remain visible for these six items.
- Preserve the original source with Liquid comments so it can be restored, but
  do not emit it into generated HTML or search feeds as HTML comments. Do not
  replace the hidden entries with public maintenance messages.
- Keep unrelated scholarships, reviewer distinctions, competition awards,
  grants, service appointments, and student honors unchanged. Future content
  refreshes must not reintroduce the six hidden honors without authorization.

## Talks And Academic Service

- In News / 最新动态, announce the user's academic-service appointments as
  invitations. Use natural first-person English such as `I was invited to
  serve as...` or `I was invited to chair...`, and concise Chinese such as
  `受邀担任...`. Name the exact role and venue. Do not make acceptance itself
  the lead or repeat `已接受邀请` after `受邀`. Reviewer distinctions such as
  Gold Reviewer and Notable Reviewer are honors and retain award language.
- When adding or changing an academic-service role, update both News / 最新动态
  and the corresponding Services / 学术服务 entry on the English and Chinese
  pages in the same change. Match the exact role and venue across all four
  places. An invitation alone should be labeled `invited` / `受邀` in Services;
  do not imply an active appointment or open-ended term until confirmed.
- In the Invited Talks / 学术报告 section, every new or future talk entry must include a
  relevant, trustworthy image and accurate alt text. Use a user-provided asset
  or verifiable official organizer material such as an agenda, poster, talk
  cover, or event photograph. Record the source URL in the entry or a nearby
  maintenance comment. Do not use fabricated, AI-generated, stock, or unrelated
  images as evidence of an event.
- The 2023 AI TIME Youth PhD Talk and the 2022 NeurIPS oral-presentation entry
  are legacy text-only exceptions. Render them as compact plain text with their
  video links; do not add images, badges, abstracts, or `.paper-box` talk-card
  wrappers unless the user explicitly requests a later redesign.
- If no trustworthy image is available, ask the user to provide or approve one.
  Until then, keep the item as an explicitly incomplete text record rather than
  presenting it as a finished illustrated talk card.
- In rendered talk cards, label the abstract only as `摘要` on the Chinese page
  and `Abstract` on the English page. Do not render process or source labels such
  as `官网简介`, `官网英文简介（译）`, `整理`, `据官网`, `translated from`, or
  `adapted from`.
- Apply this abstract source order: user-provided complete text, official Chinese
  text, then a faithful Chinese translation of official English text only when
  no Chinese version exists. Reproduce user-provided abstracts exactly without
  polishing, shortening, reordering, or correcting them. Preserve official
  Chinese wording when authorized. For English-only sources, retain the claims,
  scope, information order, and detail level in translation without adding
  interpretation.
- Keep abstract source URLs and translation/provenance notes in nearby HTML
  comments or maintenance records, never in the visible abstract heading. If no
  official abstract exists, ask the user for one or omit it; never invent one.
- Chair, forum-chair, session-chair, moderator, host, area-chair, and program-chair
  roles belong under Services / 学术服务 and must remain compact text-only list
  items. Do not attach thumbnails, posters, abstracts, or talk-card layouts.
- When the same event includes both a speaking role and a chair role, maintain
  two records: an illustrated entry under Invited Talks / 学术报告 and a
  text-only entry under Services / 学术服务.

## Student Profiles

- Maintain current students in `_data/students.yml`; render both languages with
  `_includes/current-students.html`. Preserve the established roster order,
  portraits, and profile links when updating honors.
- Display only honors earned during graduate study. Exclude undergraduate
  scholarships, undergraduate graduation honors, and awards whose study stage
  cannot be established. Use exact user-confirmed years; do not infer dates.
- Do not list academic-presentation awards such as excellent-report or
  best-student-presentation awards in student cards.
- Keep a dated source for each new honor in the data or maintenance record.
  Use the established former-student design as the reference for additions:
  two-column horizontal cards on wide screens, portrait on the left and all
  text on the right, subtle light-theme background and capsule-shaped badges.
  Adapt to one column when content space is tight; avoid redesigning these
  into three-column small tiles. Preserve the dark-theme counterpart.
  Display current students' full honor names and years directly as a quiet
  text list. Do not duplicate honors as abbreviated badges or hide them behind
  an Honor details / 荣誉详情 disclosure. Align years and wrapped names in columns.
  Put publication counts at the top right of each current-student card beside
  the portrait/name header, one compact venue badge per line. Publication
  badges may use a soft violet tint and stronger type for emphasis without
  assigning a different color to every venue. Keep the honor text list in the
  right-hand content area below the header. Preserve former-student badges.
  Do not shrink important content
  to fit. Keep placeholder avatars visually quieter than real portraits.

## Design Direction

- News: retain history in source, but display only the six latest public
  entries in reverse chronological order. No expand button, arrow or archive
  link. Verify visible rows on desktop and mobile, not the total DOM count.
  Every visible News row gets staggered fireworks. Verify playback on each
  row at both widths. Preserve static stars for reduced motion.

- Survey Papers uses the `surveys_enabled` section switch and per-entry
  `published: true` in `_data/surveys.yml`. Only display explicitly approved
  entries. Preserve unpublished data and figures for recovery.
- For new and existing Survey Papers cards, link the title to the paper
  (`paper`). The footer contains only `Repository` (linking to `url`) and
  2–3 distinct, established research tags. Never add a separate `Paper` or
  `PDF` button, even when `pdf` is available. After building, verify with
  `bundle exec ruby scripts/check_surveys.rb`.
- Use the installed Taste Skill (`design-taste-frontend`) for substantial visual
  design work after restarting Codex so the new skill is loaded.
- Aim for a modern academic homepage: restrained, crisp, professional, and easy
  to scan.
- Prioritize content hierarchy: About, News, Highlight Papers, Publications,
  Services, Honors, and Awards should remain easy to distinguish.
- Keep cards compact and purposeful. Do not turn the site into a card-heavy
  SaaS-style page.
- Prefer readable typography, balanced spacing, consistent link treatment, and
  strong mobile behavior over decorative effects.
- Avoid broad one-color themes, oversized gradients, ornamental blobs, and UI
  elements that distract from research content.
- When changing the first viewport, make the identity signal clear: name, role,
  research area, and profile photo should be legible without scrolling.

## Verification

Use the smallest relevant check for the change:

- For content-only edits, inspect the affected markdown and any generated links.
- For style/layout edits, run the local Jekyll server and visually inspect the
  homepage at desktop and mobile widths.
- For dependency or build changes, run `bundle exec jekyll build` if the local
  Ruby/Jekyll environment is available.

If the local Ruby environment is missing or dependencies need installation,
report that clearly instead of guessing.

## GitHub Publishing Network

- This Windows machine routes GitHub HTTPS Git traffic through the user-level,
  GitHub-scoped proxy `http://127.0.0.1:7890` with HTTP/1.1. The canonical
  settings live in the global Git configuration; do not duplicate them in this
  repository's local Git config.
- Before pushing, ensure the local proxy application is running. A normal
  `git push origin main` should then work without one-off proxy arguments.
- If GitHub access fails, first verify the effective URL-matched proxy and run a
  read-only `git ls-remote --heads origin main`. Do not disable SSL verification
  or change the remote URL as a workaround.
