PERSONAL CV WEBSITE – LABORATORY WORK 12
Applying JavaScript Functions (interactive skill progress module)

FILES CHANGED
- EDIT: assets/js/custom.js    (new block "LABORATORY WORK 12" at the end)
- EDIT: progress.html          (static cards removed, ids added, Reset button)
- EDIT: assets/css/custom.css  (block "LABORATORY WORK 12": status menu, reset button)
- FIX:  Lab 11 phone field – the number is now formatted BEFORE it is
        validated (pasting "+37061234567" used to show a false error).

MANDATORY TASK – WHERE EACH PART IS (assets/js/custom.js)
Task 1  const INITIAL_SKILLS = [ { id, name, status, xp, icon }, ... ]
        = an ARRAY of OBJECTS with the same 7 skills as Lab 10
        (20–80 XP each, 375 XP in total). The HTML cards from Lab 10 were
        removed; renderSkillCards() creates them with
        document.createElement() and puts each card in the column of its
        status (STATUS_COLUMN maps a status to a column id).
Task 2  Each card has a <select> menu with Planned / In Progress / Completed.
        On "change" -> changeSkillStatus(id, newStatus):
        updates the object in the array, saves, redraws the cards and
        recalculates everything – no page reload.
        calculateTotalXP() uses filter(status === "Completed") + reduce(sum),
        so XP is counted ONLY for Completed skills and is removed
        automatically when a skill leaves Completed.
Task 3  getLevelInfo(xp) goes through the LEVELS table
        (0 Beginner, 50 Trainee, 150 Specialist, 300 Professional)
        and keeps the last level whose minXP <= xp.
        updateProgress() writes total XP, level and rank into the page
        and highlights the current level box.
Task 4  calculateLevelProgress(xp, levelInfo):
          percent = (xp - start of level) / (start of next level - start of level) * 100
          e.g. 100 XP -> (100 - 50) / (150 - 50) = 50 %
          Level 4 has no next level -> 100 % ("maximum level reached").
        The bar is updated with fill.style.width = percent + "%".
Task 5  updateStatistics(): total skills (skills.length), completed
        skills (filter), completion % (completed / total * 100, rounded),
        and the "x skills" counter in each column header.
Task 6  Separate functions (more than 3):
          renderSkillCards, createSkillCard, changeSkillStatus,
          calculateTotalXP, getLevelInfo, calculateLevelProgress,
          updateProgress, updateStatistics, saveSkills, loadSkills, resetSkills
Task 7  Every status change calls changeSkillStatus(), which always runs
        renderSkillCards() + updateProgress() -> all data stay in sync.

COMPLEMENTARY TASK – LOCAL STORAGE
a. saveSkills(): after every change saves only the statuses:
     localStorage.setItem("cvSkillStatuses", JSON.stringify({ "1": "Planned", ... }))
b. loadSkills(): on page load reads them with JSON.parse(localStorage.getItem(...))
   and applies them to a copy of INITIAL_SKILLS.
c. If nothing is saved (or the data is broken / an unknown status), the
   initial statuses from INITIAL_SKILLS are used (try...catch + checks).
Extra: "Reset to initial progress" button -> resetSkills() removes the
   saved data with localStorage.removeItem() and shows the initial state.
   Show the saved data at the defense: F12 -> Application -> Local Storage.

TESTED IN THE BROWSER
- Start: 100 XP, Level 2, Trainee, 50 % (100 / 150 XP), 7 / 2 / 29 %
- ML Basics -> Completed: 170 XP, Level 3, Specialist, 13 %
- + Deep Learning: 250 XP, 67 %;  + JavaScript: 300 XP, Level 4, 100 %
- Python -> Planned (decrease): 240 XP, Level 3, 60 %
- Reload: the same 240 XP state came back from Local Storage
- All Planned: 0 XP, Level 1, Beginner, 0 %
- Broken saved data: initial state (100 XP) is used, no errors
- Reset button: initial state, Local Storage entry removed

KEY WORDS FOR THE DEFENSE
- array of objects = [ { name: "...", xp: 60 }, ... ]
- forEach = do something for every item;  filter = keep matching items
- reduce = combine all items into one value (here: the XP sum)
- find = first item that matches
- document.createElement / appendChild = create and insert HTML with JS
- DOM = the page as objects that JavaScript can read and change
- localStorage = small storage in the browser that survives a reload
- JSON.stringify / JSON.parse = object -> text / text -> object
