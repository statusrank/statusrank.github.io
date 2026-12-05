# Survey cards and public resource refresh — 2026-11-26

The user rejected the interactive explorer and requested the established
Highlight Papers format. This decision supersedes the earlier interaction
record. Both surveys are visible as left-image/right-text paper cards and share
the selected-paper border, background, spacing, hover, mobile, and theme rules.
The complete survey title is the lead, with a quiet Survey Paper label, verified
authors where available, a concrete description, resource buttons, and keywords.
The independent tabs, native viewer, and explorer script have been removed.
Images keep their intrinsic proportions and the existing focused crops.

Jev has the verified survey PDF and its literature repository. The AR survey
links its repository; no unavailable paper, publication venue, author list, or
code repository is invented. Both use the existing publication keyword pills.
Shared source facts remain in `_data/surveys.yml`.

## Added public resources

Primary sources checked on this date:

- When AUC Meets Generative Reconstruction: title and authors match
  https://arxiv.org/abs/2611.22094; added that title destination and
  https://arxiv.org/pdf/2611.22094 on both pages.
- Pairwise AUC Optimization Needs Corrective Power: repository README names
  the same paper and links arXiv:2610.21743; added
  https://github.com/JiaShen-tech/pairwise-auc-corrective-power on both pages.
- Closing the Approximation Gap: added https://arxiv.org/pdf/2512.01213,
  whose arXiv title, authors, and related journal DOI match the existing entry.
- GoodDiffusion: added https://arxiv.org/pdf/2606.29759, whose arXiv title,
  authors, and ICML Oral note match the existing highlighted entry.

The remaining publication titles already have landing-page links. The When AUC
Meets code button on another author homepage currently points to a placeholder
anchor; it is not copied. No corresponding code repository was confirmed.

The root `/` remains English, with dark as the first-visit theme independent of
browser language/system theme. Explicit `/zh/` and deliberate saved theme
choices remain respected. The missing-attribute runtime fallback is now dark;
the added preference regression script covers these paths.

No new hosting, commit, or remote push is part of this turn.

## Verification

Jekyll builds and the Survey, publication-resource, topic-taxonomy, and site
preference regression checks passed. Browser inspection covered 1280px desktop
and 390px mobile, English and Chinese, dark and light. Highlight and Survey
cards have identical computed background, border, radius, and padding. Survey
image frame heights equal their intrinsic rendered image heights on mobile;
no horizontal page overflow was observed. Both surveys are visible without
tabs, and the final preview is the English dark root route `/#surveys`.

## Dense timeline proportion correction

The dense AR timeline now uses an explicit `layout: wide` variant inside the
same paper-card shell: compact paper information above, full-width figure below.
Jev retains its lower-density side-by-side presentation. Resources and tags
share a wrapping footer. No source image content is cropped or regenerated.

The Survey image hover scale is disabled, image wrappers no longer clip their
edges, and the images themselves have no rounded corner crop. The shared card
hover, border, colors, and typography remain unchanged. Browser checks observed
the full approximately 3:1 timeline ratio, matching image/frame widths, and no
page overflow at CSS viewport widths 1066, 566, and 325. The browser had an
existing 120% zoom setting; it was preserved. English dark and narrow light
rendering were inspected, and the Chinese wide variant was also checked.

## User correction: retain left-image/right-text

The user explicitly rejected the stacked/full-width variant. It has been
removed from the include, data, styles, and structural check. Survey paper
cards now use a 46/54 horizontal split with a 0.9rem gap and 0.75rem padding.
The complete titles, verified authors, resource controls, and keyword pills
remain; assistant-written summary paragraphs were omitted to match the concise
Highlight Papers presentation. Title/metadata spacing is tighter without
clamping the title, cropping the figure, or stretching its aspect ratio.

The horizontal layout remains active at medium/narrow desktop widths; only
phone-sized viewports at 480 CSS px or below retain a responsive single column.
English and Chinese were checked at 1066 and 566 CSS px, with no page overflow.
The AR card measured about 177px tall at 1066px, with a 307px-wide complete
figure; the old full-width variant measured about 440px tall at that width.
The 325px phone layout was checked for overflow. Image hover scaling remains
disabled. Jekyll, Survey/resource regressions, and diff whitespace checks pass.
This section supersedes the earlier full-width correction.
