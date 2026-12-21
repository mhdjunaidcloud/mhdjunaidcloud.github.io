PERSONAL CV WEBSITE – LABORATORY WORK 10
Programming Graphic Objects (HTML + CSS only, JavaScript comes in Lab 12)

FILES CHANGED
- NEW:  progress.html          (the User Competency Progress Module page)
- EDIT: assets/css/custom.css  (new block "LABORATORY WORK 10" at the end)
- EDIT: every .html page       (new menu item: <li><a href="progress.html">Progress</a></li>)
- EDIT: about.html             (4 decorative shapes for the complementary task)

MANDATORY TASK – WHERE EACH PART IS
Task 1  New section <section id="progress" class="progress-module section">
        in progress.html, linked in the navigation menu of every page.
Task 2  Skill Kanban board  (.pm-board, .pm-column, .pm-card)
        7 skills, 20–80 XP each, total 375 XP (>= 300 XP):
          Planned:     Deep Learning 80, SQL Databases 45
          In Progress: Machine Learning Basics 70, JavaScript 50, Git & GitHub 30
          Completed:   Python Fundamentals 60, HTML & CSS 40
        Each <article class="pm-card"> shows name (h5), status (badge)
        and XP (span.pm-xp). Each category has its own colour:
        violet = Planned, cyan = In Progress, green = Completed.
Task 3  XP / level / rank area (.pm-summary)
        Example values: Total XP = 100 (= the 2 completed skills: 60 + 40)
        -> Level 2, Rank Trainee (50–149 XP in the level table).
        The level table is also shown as 4 boxes; the current one is amber.
Task 4  Progress bar (.pm-progress-track = remaining part, grey;
        .pm-progress-fill = completed part, cyan-green gradient).
        Example: 100 XP is 50% of the way from 50 XP (Level 2) to 150 XP
        (Level 3), so the fill has style="width: 50%".
Task 5  Statistics (.pm-stats): 7 skills, 2 completed, 29% (2 / 7 = 28.6%).
Task 6  Layout uses CSS Grid and Flexbox:
          .pm-summary  -> display: grid (profile + 3 info boxes)
          .pm-board    -> display: grid; grid-template-columns: repeat(3, 1fr)
          .pm-stats, .pm-card, .pm-levels -> display: flex
        On tablets/phones (@media) the board becomes 1 column, so nothing
        overflows or covers other content.
        Important ids for Lab 12 JavaScript: pm-total-xp, pm-level, pm-rank,
        pm-progress-fill, pm-progress-text, pm-stat-total, pm-stat-completed,
        pm-stat-percent, pm-col-planned, pm-col-progress, pm-col-completed.

COMPLEMENTARY TASK
1. Services animated gradient (.services.section in custom.css)
   - background: linear-gradient(...) with 4 dark colours
   - background-size: 400% 400%  (gradient is bigger than the section)
   - animation: cv-gradient-move 18s infinite -> @keyframes changes
     background-position from 0% to 100% and back, so the colours move.
2. About animated CSS shapes (about.html -> <div class="about-shapes">)
   - circle   : border-radius: 50%            -> floats  (translateY)
   - triangle : width/height 0 + borders only  -> rotates (rotate)
   - square   : rounded square                 -> pulses  (scale + rotate)
   - ring     : circle with a dashed border    -> rotates in reverse
   The shapes have position: absolute, z-index: 0 and
   pointer-events: none, so they stay behind the text and never block clicks.
   @media (prefers-reduced-motion) stops the animations for users who
   turned off animations in their system settings.

KEY WORDS FOR THE DEFENSE
- display: flex  = arranges items in ONE direction (row or column)
- display: grid  = arranges items in rows AND columns
- @keyframes     = the steps of an animation
- animation      = name, duration, timing, repeat (e.g. 6s ease-in-out infinite)
- transform      = translate (move), rotate, scale (resize)
- position: absolute = placed relative to the nearest positioned parent
- CSS variable   = --pm-col-color, read with var(--pm-col-color)
