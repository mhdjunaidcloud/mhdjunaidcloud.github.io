PERSONAL CV WEBSITE – LABORATORY WORK 9
Creating and Using CSS Styles

FILES CHANGED
- NEW:  assets/css/custom.css      (all Lab 9 styles are here)
- EDIT: every .html page           (one <link> to custom.css, placed after main.css)
- EDIT: services.html              (class names added to the Lab 8 table and lists)
- main.css was NOT changed. Lab 7 and Lab 8 content was NOT removed.

WHY custom.css IS LINKED AFTER main.css
CSS = "Cascading" Style Sheets. When two rules have the same specificity,
the one that comes LATER wins. custom.css is loaded after main.css, so
my rules override the template rules.

  <link href="assets/css/main.css" rel="stylesheet">
  <link href="assets/css/custom.css" rel="stylesheet">

MANDATORY TASK – WHERE EACH PART IS (open assets/css/custom.css)
Task 1  New stylesheet custom.css, linked after main.css in all pages.
Task 2  Typography ("TASK 2" block)
        a. Fonts: Montserrat (headings) + Source Sans 3 (text), loaded with
           @import. The template variables --default-font and --heading-font
           are set to the new fonts, so the whole site changes.
        b. h1–h6: each has its own font-size; weights 600–800; h3 is cyan,
           h6 is amber; section titles are UPPERCASE with an amber underline.
        c. p: new colour #d3e0e6, line-height 1.8, spacing.
Task 3  Buttons and links ("TASK 3" block)
        a. Buttons: rounded 10px, uppercase, cyan gradient, shadow.
           :hover  -> turns amber and moves up (transform: translateY(-3px))
           :active -> darker orange, moves down and shrinks (pressed look)
        b. Links: cyan, bold, underline with text-underline-offset;
           :hover -> amber, :active -> white.
Task 4  Spacing and content blocks ("TASK 4" block)
        About:     section padding 90px; intro text is now a card
                   (background, border-left 6px, border-radius 18px, box-shadow);
                   photo frame and skill boxes have borders and shadows.
        Resume:    each .resume-item is a card with padding, border,
                   border-radius and box-shadow; new margins.
        Portfolio: new section padding, filter margin, card border,
                   radius, shadow; card info padding.
Task 5  Two other components ("TASK 5" block)
        1. Navigation bar (.header, .navmenu): dark background, cyan bottom
           border, shadow, padding; links are uppercase "pills" and the
           current page has a filled cyan background.
        2. Back-to-top button (.scroll-top): size 50px, rounded square
           (border-radius 14px), amber/orange gradient, white border, shadow.
Task 6  Contrast: light text (#d3e0e6) on dark background (#101a20);
        dark text (#071419) on bright cyan/amber buttons.

COMPLEMENTARY TASK (services.html + "COMPLEMENTARY TASK" block)
1a. Unordered lists (class="cv-list"): normal bullets removed
    (list-style: none) and replaced with a ▸ made by ::before.
    Ordered list (class="cv-steps"): numbers made with a CSS counter:
      counter-reset: step;   counter-increment: step;   content: counter(step);
1b. Nested list (.cv-list ul): amber left border, light background,
    italic smaller text and an en-dash "–" marker -> looks different.
2a. Table header (thead th): cyan background, dark bold uppercase text.
2b. Zebra rows: tbody tr:nth-child(odd) / nth-child(even) get two
    different background colours; tr:hover highlights the row.
2c. All th/td: padding 14px 18px and text-align: center.
    Bootstrap's "table-striped" class was replaced by my own class
    "service-table", so the zebra effect now comes from MY CSS.

KEY WORDS FOR THE DEFENSE
- selector  = which elements a rule styles (e.g. .service-table th)
- property  = what is changed (e.g. padding), value = how (e.g. 14px)
- pseudo-class   = a state: :hover, :active, :nth-child()
- pseudo-element = a generated part: ::before, ::after
- margin = space OUTSIDE the border, padding = space INSIDE the border
- box-shadow = shadow around a box, border-radius = rounded corners

FIXES TO EARLIER LABS (made together with Lab 9)
- Lab 7 complementary: index.html <title> is now "My CV" and the
  description <meta> is "Muhammed Junaid Naranghal Mohammedkutty CV page".
- Lab 8 note (no sample text): the Latin "Lorem ipsum" texts in the
  About > Technical Skills section were replaced with real descriptions.
  The C++ bar now matches its 90% label (aria-valuenow="90").
- Lab 8 task 4 (images + alt text): the six template stock photos in
  portfolio.html were replaced with my own SVG illustrations in
  assets/img/portfolio (python-exercises.svg, ai-ml-concepts.svg,
  matlab-data-visualisation.svg, responsive-web-pages.svg,
  digital-content-strategy.svg, creative-digital-projects.svg).
  Each <img> has a descriptive alt text and width="1200" height="800"
  (3:2 ratio, same as the old photos, so the aspect ratio is kept).
  Leftover template tags ("Strategy", "Financial Advisory") were fixed.
