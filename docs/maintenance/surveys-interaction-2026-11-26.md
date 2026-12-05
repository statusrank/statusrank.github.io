# Survey explorer redesign - 2026-11-26

## Design read

An interactive academic research showcase for readers scanning two survey topics.
Preserve the homepage palette, typeface, section location, and 14px outer radius;
replace the old highlighted-paper clone with topic-led information hierarchy.
DESIGN_VARIANCE 5, MOTION_INTENSITY 5, VISUAL_DENSITY 5: user explicitly requested
clickable, animated interaction. Motion is user-triggered only, with no autoplay.
The existing Jekyll stack and native CSS/JavaScript remain the implementation.

## References

Actually viewed in the browser on this date:

- https://distill.pub/ - strong short subject, concrete summary, quieter author
  metadata and a secondary research illustration. An archived publication,
  not a current personal homepage or a survey-only site.
- https://research.nvidia.com/labs/cosmos-lab/ - explicit subject/resource actions
  and a unified dark presentation. Do not borrow its green palette or hero video.
- https://neuralfields.cs.brown.edu/ - a genuine survey/resource portal whose
  subject and resource destinations are immediately identifiable. Do not borrow
  its page-wide search or beige palette.

Also retrieved primary content from Apple ML Research and Google PAIR Explorables,
but no visual-inspection claim is made for those pages.

## Interaction and hierarchy

- Both topic selectors stay visible. Users choose the active topic; there is no
  automatic carousel. A shared active surface slides and the selected panel has
  a restrained opacity/transform transition.
- The short localized topic is the focal point; the complete official title
  remains visibly readable. One concrete scope sentence replaces generic
  collection descriptions. Repeated keyword pills and heavy paper-card shadows
  are removed from this section only.
- The real figures remain secondary and retain their intrinsic proportions.
  Clicking opens the same image in a native dialog; Jev uses the same focused
  SVG crop in both places. Zoom buttons, +/-/0 shortcuts, mouse pan, native touch
  scrolling, arrow-key panning, Escape, and focus return support actual reading
  of figure details. Figure clicks are handled in capture phase so the theme's
  generic image gallery cannot open a second viewer behind the native dialog.
- Keyboard topic selection supports Left/Right/Home/End and roving focus.
  Inactive panels are inert and hidden from accessibility APIs. Reduced motion
  disables animated movement. Without JavaScript, both full articles and their
  normal image links remain available.

## Updated public facts

Checked current README content through the GitHub connector:

- https://github.com/boyuh/Awesome-Jev/blob/main/README.md
  - Title: A Survey of Jev-Style Decision Models: Foundations, Architectures,
    and Applications.
  - Authors in source order: Boyu Han, Qianqian Xu, Shilong Bao, Zhiyong Yang,
    Qingming Huang.
  - Real survey PDF: https://github.com/boyuh/Awesome-Jev/blob/main/jev-survey.pdf
  - GitHub citation gives 2026; no journal or conference venue is inferred.
- https://github.com/statusrank/awesome-ar-image-generation-acceleration/blob/main/README.md
  - Revised exact title: A Survey of Efficient Autoregressive Image Generation:
    Foundations, Methods, and Future Directions.
  - No public survey PDF is linked. Render the real collection action, not a
    placeholder paper action or Coming soon message.

Original source graphics are unchanged. Public UI contains no maintenance notes,
unverified metrics, made-up publication statuses, or artificial model outputs.

## Verification

- Jekyll build and existing publication/topic regression checks.
- Updated bilingual structural/resource check in scripts/check_surveys.rb.
- Browser checks for topic selection, keyboard controls, modal zoom/reset/close,
  focus and scroll restoration, dark/light modes, and desktop/mobile rendering.
- Independent read-only design/interaction source review and fact audit.

Observed results: Jekyll build and all three regression scripts passed. Browser
checks passed at desktop width 1280 and mobile width 390, with both language
pages and both themes inspected. Both figures open only the native dialog;
the legacy gallery count stays zero. At 150% zoom, ArrowRight moves the figure
viewport 80px. Reset, Escape, and Close work; closing restores page overflow
and returns focus to the originating figure link. No horizontal page overflow
was observed. Reduced-motion and no-JavaScript behavior were source-checked,
not emulated in the browser.

No commit or remote push is part of this request.
