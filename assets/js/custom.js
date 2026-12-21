/*==============================================================
  custom.js – my own JavaScript for the CV website
  Author: Muhammed Junaid Naranghal Mohammedkutty

  Laboratory Work 11: JavaScript contact form (contact.html)
  "use strict" = safer JavaScript (e.g. using an undeclared
  variable becomes an error instead of a silent bug).
==============================================================*/
"use strict";

/*##############################################################
  LABORATORY WORK 11 – CONTACT FORM
##############################################################*/

// The form exists only on contact.html, so this code runs only there.
const contactForm = document.getElementById("cv-contact-form");

/*--------------------------------------------------------------
  Field list: id of the input + text label used in the results
--------------------------------------------------------------*/
const FORM_FIELDS = [
  { id: "firstName", label: "First name" },
  { id: "lastName", label: "Last name" },
  { id: "email", label: "Email" },
  { id: "phone", label: "Phone number" },
  { id: "address", label: "Address" },
  { id: "rating1", label: "Rating 1 (website design)" },
  { id: "rating2", label: "Rating 2 (finding information)" },
  { id: "rating3", label: "Rating 3 (skills presentation)" }
];

/* Regular expressions (patterns) used for validation */
const NAME_PATTERN = /^\p{L}+$/u;                        // letters only (also Lithuanian ą, č, ė ...)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;    // something@something.xx
const PHONE_PATTERN = /^\+370 6\d{2} \d{5}$/;             // +370 6xx xxxxx
const RATING_PATTERN = /^\d+$/;                           // whole number

// Fields the user has already touched – errors are shown only for these,
// so a new empty form is not full of red messages.
const touchedFields = new Set();

/*--------------------------------------------------------------
  Set up all event listeners
--------------------------------------------------------------*/
function initContactForm() {
  const phoneInput = document.getElementById("phone");
  const clearBtn = document.getElementById("clearBtn");

  // Complementary task 2: phone number – digits only + auto format.
  // Added FIRST, so the number is formatted before it is validated
  // (listeners run in the order they were added).
  phoneInput.addEventListener("beforeinput", blockNonDigits);
  phoneInput.addEventListener("input", function () {
    phoneInput.value = formatPhone(phoneInput.value);
  });

  FORM_FIELDS.forEach(function (field) {
    const input = document.getElementById(field.id);

    // "input" fires on every key press -> real-time validation
    input.addEventListener("input", function () {
      touchedFields.add(field.id);
      checkField(input);
      updateSubmitButton();
    });

    // "blur" fires when the user leaves the field
    input.addEventListener("blur", function () {
      touchedFields.add(field.id);
      checkField(input);
      updateSubmitButton();
    });
  });

  // Mandatory task 4: handle the submit button
  contactForm.addEventListener("submit", handleSubmit);

  // Complementary task 3: clear button
  clearBtn.addEventListener("click", clearForm);

  updateSubmitButton();
}

/*--------------------------------------------------------------
  VALIDATION
  validateField() returns an error text, or "" when the value is OK
--------------------------------------------------------------*/
function validateField(input) {
  const value = input.value.trim();

  // a. required fields must not be empty
  if (value === "") {
    return "This field is required.";
  }

  switch (input.id) {
    case "firstName":
    case "lastName":
      // c. letters only
      if (!NAME_PATTERN.test(value)) {
        return "Please use letters only (no numbers, spaces or symbols).";
      }
      break;

    case "email":
      // b. valid email format
      if (!EMAIL_PATTERN.test(value)) {
        return "Please enter a valid email, e.g. name@mail.com.";
      }
      break;

    case "phone":
      if (!PHONE_PATTERN.test(value)) {
        return "Phone number must be in the format +370 6xx xxxxx.";
      }
      break;

    case "rating1":
    case "rating2":
    case "rating3": {
      // d. whole number from 1 to 10
      const number = Number(value);
      if (!RATING_PATTERN.test(value) || number < 1 || number > 10) {
        return "Please enter a whole number from 1 to 10.";
      }
      break;
    }
  }

  return "";
}

/* f. Show or hide the error for one field (red outline + message) */
function showFieldError(input, message) {
  const errorBox = document.getElementById(input.id + "-error");

  if (message) {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    input.setAttribute("aria-invalid", "true");
  } else {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    input.removeAttribute("aria-invalid");
  }
  errorBox.textContent = message;
}

/* Validate one field and show the result (only if the user touched it) */
function checkField(input) {
  if (touchedFields.has(input.id)) {
    showFieldError(input, validateField(input));
  }
}

/* true only when EVERY field is filled in and has no error */
function isFormValid() {
  return FORM_FIELDS.every(function (field) {
    return validateField(document.getElementById(field.id)) === "";
  });
}

/* Mandatory task 6 + complementary 1e:
   the submit button is active only when the whole form is valid */
function updateSubmitButton() {
  document.getElementById("submitBtn").disabled = !isFormValid();
}

/*--------------------------------------------------------------
  PHONE NUMBER FORMATTING (complementary task 2)
--------------------------------------------------------------*/

/* a. allow digits only: a typed letter or symbol is cancelled.
   Pasted text that contains digits (e.g. "+370 612 34567") is let
   through, and formatPhone() then removes everything except digits. */
function blockNonDigits(event) {
  if (event.data && !/\d/.test(event.data)) {
    event.preventDefault();
  }
}

/* Turn whatever is in the field into +370 6xx xxxxx */
function formatPhone(value) {
  let digits = value.replace(/\D/g, "");      // keep digits only

  if (digits.startsWith("370")) {             // remove the country code,
    digits = digits.slice(3);                 // it is added again below
  }

  digits = digits.slice(0, 8);                // b. limit: 8 local digits

  if (digits.length === 0) {
    return "";
  }

  // c. Lithuanian format: +370 6xx xxxxx
  let formatted = "+370 " + digits.slice(0, 3);
  if (digits.length > 3) {
    formatted += " " + digits.slice(3);
  }
  return formatted;
}

/*--------------------------------------------------------------
  SUBMIT (mandatory tasks 4 and 5)
--------------------------------------------------------------*/
function handleSubmit(event) {
  // a. stop the normal form submission -> the page does not reload
  event.preventDefault();

  // safety check: mark all fields as touched and show any errors
  FORM_FIELDS.forEach(function (field) {
    touchedFields.add(field.id);
    checkField(document.getElementById(field.id));
  });
  if (!isFormValid()) {
    updateSubmitButton();
    return;
  }

  // b. collect all values into one JavaScript object
  const formData = collectFormData();

  // c. print the object in the browser console (F12 -> Console)
  console.log(formData);

  // d. + task 5: show the data and the average under the form
  displayResults(formData);
}

/* Build the object { firstName: "...", lastName: "...", ... } */
function collectFormData() {
  const data = {};
  FORM_FIELDS.forEach(function (field) {
    const value = document.getElementById(field.id).value.trim();
    // ratings are stored as numbers, the rest as text
    data[field.id] = field.id.startsWith("rating") ? Number(value) : value;
  });
  return data;
}

/* Average of the 3 rating questions */
function calculateAverage(data) {
  return (data.rating1 + data.rating2 + data.rating3) / 3;
}

/* Show "Label: value" lines and "First name Last name: average" */
function displayResults(data) {
  const resultsBox = document.getElementById("form-results");
  const list = document.getElementById("results-list");
  const averageText = document.getElementById("results-average");

  list.innerHTML = "";   // remove old results

  FORM_FIELDS.forEach(function (field) {
    const line = document.createElement("p");
    const label = document.createElement("strong");
    label.textContent = field.label + ": ";
    line.appendChild(label);
    // textContent (not innerHTML) so typed HTML is shown as plain text
    line.appendChild(document.createTextNode(data[field.id]));
    list.appendChild(line);
  });

  const average = calculateAverage(data);
  averageText.textContent = data.firstName + " " + data.lastName + ": " + average.toFixed(1);

  resultsBox.hidden = false;
}

/*--------------------------------------------------------------
  CLEAR BUTTON (complementary task 3)
--------------------------------------------------------------*/
function clearForm() {
  // empty every input
  contactForm.reset();

  // remove red/green outlines and error messages
  touchedFields.clear();
  FORM_FIELDS.forEach(function (field) {
    const input = document.getElementById(field.id);
    input.classList.remove("is-invalid", "is-valid");
    input.removeAttribute("aria-invalid");
    document.getElementById(field.id + "-error").textContent = "";
  });

  // remove the displayed data and the average
  document.getElementById("results-list").innerHTML = "";
  document.getElementById("results-average").textContent = "";
  document.getElementById("form-results").hidden = true;

  // back to the starting state: submit button disabled
  updateSubmitButton();
}

/*--------------------------------------------------------------
  START: run the form code only on the page that has the form
  (placed at the end so all constants above already exist)
--------------------------------------------------------------*/
if (contactForm) {
  initContactForm();
}


/*##############################################################
  LABORATORY WORK 12 – INTERACTIVE SKILL PROGRESS MODULE
  (progress.html)
##############################################################*/

/*--------------------------------------------------------------
  Task 1a–c: the skills, as an ARRAY of OBJECTS
  Same 7 skills, statuses and XP as in Laboratory Work 10.
  Total of all XP = 375 (at least 300 is required).
--------------------------------------------------------------*/
const INITIAL_SKILLS = [
  { id: 1, name: "Deep Learning",           status: "Planned",     xp: 80, icon: "bi-diagram-3" },
  { id: 2, name: "SQL Databases",           status: "Planned",     xp: 45, icon: "bi-database" },
  { id: 3, name: "Machine Learning Basics", status: "In Progress", xp: 70, icon: "bi-cpu" },
  { id: 4, name: "JavaScript",              status: "In Progress", xp: 50, icon: "bi-braces" },
  { id: 5, name: "Git & GitHub",            status: "In Progress", xp: 30, icon: "bi-git" },
  { id: 6, name: "Python Fundamentals",     status: "Completed",   xp: 60, icon: "bi-terminal" },
  { id: 7, name: "HTML & CSS",              status: "Completed",   xp: 40, icon: "bi-code-slash" }
];

/* Task 1b: the 3 statuses and the board column (id) for each one */
const STATUSES = ["Planned", "In Progress", "Completed"];
const STATUS_COLUMN = {
  "Planned": "pm-col-planned",
  "In Progress": "pm-col-progress",
  "Completed": "pm-col-completed"
};
const STATUS_COUNTER = {
  "Planned": "pm-count-planned",
  "In Progress": "pm-count-progress",
  "Completed": "pm-count-completed"
};
const STATUS_BADGE = {
  "Planned": "pm-badge-planned",
  "In Progress": "pm-badge-progress",
  "Completed": "pm-badge-completed"
};

/* Task 3b: level and rank table (minXP = first XP value of the level) */
const LEVELS = [
  { level: 1, minXP: 0,   rank: "Beginner" },
  { level: 2, minXP: 50,  rank: "Trainee" },
  { level: 3, minXP: 150, rank: "Specialist" },
  { level: 4, minXP: 300, rank: "Professional" }
];

/* Complementary task: name of the Local Storage entry */
const STORAGE_KEY = "cvSkillStatuses";

// The current skills (a copy, so INITIAL_SKILLS is never changed)
let skills = [];

/*--------------------------------------------------------------
  START OF THE MODULE
--------------------------------------------------------------*/
function initSkillModule() {
  skills = loadSkills();          // from Local Storage or the initial data
  renderSkillCards();             // draw the cards (task 1d)
  updateProgress();               // calculate XP, level, rank, bar, stats

  document.getElementById("pm-reset").addEventListener("click", resetSkills);
}

/*--------------------------------------------------------------
  FUNCTION 1 – renderSkillCards()
  Task 1d–e: create one card per skill and put it in the column
  that matches its status.
--------------------------------------------------------------*/
function renderSkillCards() {
  // empty all 3 columns first
  STATUSES.forEach(function (status) {
    document.getElementById(STATUS_COLUMN[status]).innerHTML = "";
  });

  skills.forEach(function (skill) {
    const card = createSkillCard(skill);
    document.getElementById(STATUS_COLUMN[skill.status]).appendChild(card);
  });
}

/* Build the HTML elements of one card */
function createSkillCard(skill) {
  const card = document.createElement("article");
  card.className = "pm-card";
  card.dataset.id = skill.id;

  // icon
  const icon = document.createElement("i");
  icon.className = "bi " + skill.icon;
  card.appendChild(icon);

  // name + status badge
  const text = document.createElement("div");
  text.className = "pm-card-text";

  const name = document.createElement("h5");
  name.className = "pm-card-name";
  name.textContent = skill.name;

  const badge = document.createElement("span");
  badge.className = "pm-badge " + STATUS_BADGE[skill.status];
  badge.textContent = skill.status;

  text.appendChild(name);
  text.appendChild(badge);
  card.appendChild(text);

  // XP value
  const xp = document.createElement("span");
  xp.className = "pm-xp";
  xp.textContent = skill.xp + " XP";
  card.appendChild(xp);

  // Task 2a: drop-down menu to change the status
  const select = document.createElement("select");
  select.className = "pm-status-select";
  select.setAttribute("aria-label", "Change status of " + skill.name);

  STATUSES.forEach(function (status) {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;
    option.selected = (status === skill.status);
    select.appendChild(option);
  });

  select.addEventListener("change", function () {
    changeSkillStatus(skill.id, select.value);
  });

  card.appendChild(select);
  return card;
}

/*--------------------------------------------------------------
  FUNCTION 2 – changeSkillStatus()
  Task 2b + 7: change the status in the array, then redraw the
  cards and recalculate everything (no page reload).
--------------------------------------------------------------*/
function changeSkillStatus(id, newStatus) {
  const skill = skills.find(function (s) { return s.id === id; });
  if (!skill || !STATUSES.includes(newStatus)) {
    return;
  }

  skill.status = newStatus;
  saveSkills();          // complementary task: remember the change
  renderSkillCards();    // the card moves to the new column
  updateProgress();      // XP, level, rank, bar and statistics
}

/*--------------------------------------------------------------
  FUNCTION 3 – calculateTotalXP()
  Task 2c–d + 3a: only Completed skills are counted, so moving a
  skill out of Completed removes its XP automatically.
--------------------------------------------------------------*/
function calculateTotalXP() {
  return skills
    .filter(function (s) { return s.status === "Completed"; })
    .reduce(function (sum, s) { return sum + s.xp; }, 0);
}

/*--------------------------------------------------------------
  FUNCTION 4 – getLevelInfo(xp)
  Task 3b: find the level and rank for an XP value.
  We go through the table and keep the last level whose minXP
  is not bigger than the XP.
--------------------------------------------------------------*/
function getLevelInfo(xp) {
  let current = LEVELS[0];
  LEVELS.forEach(function (lvl) {
    if (xp >= lvl.minXP) {
      current = lvl;
    }
  });
  return current;
}

/*--------------------------------------------------------------
  FUNCTION 5 – calculateLevelProgress(xp, levelInfo)
  Task 4a/c: percent from the start of the current level to the
  start of the next level. Level 4 = 100% (maximum).
  Example: 100 XP -> Level 2 (50..150) -> (100-50)/(150-50) = 50%
--------------------------------------------------------------*/
function calculateLevelProgress(xp, levelInfo) {
  const next = LEVELS.find(function (lvl) { return lvl.level === levelInfo.level + 1; });

  if (!next) {
    return { percent: 100, nextXP: null };   // highest level reached
  }

  const percent = ((xp - levelInfo.minXP) / (next.minXP - levelInfo.minXP)) * 100;
  return { percent: Math.round(percent), nextXP: next.minXP };
}

/*--------------------------------------------------------------
  FUNCTION 6 – updateProgress()
  Tasks 3c-d, 4b, 5: write all the new numbers into the page.
--------------------------------------------------------------*/
function updateProgress() {
  const totalXP = calculateTotalXP();
  const levelInfo = getLevelInfo(totalXP);
  const progress = calculateLevelProgress(totalXP, levelInfo);

  // Task 3: total XP, level, rank
  document.getElementById("pm-total-xp").textContent = totalXP + " XP";
  document.getElementById("pm-level").textContent = "Level " + levelInfo.level;
  document.getElementById("pm-rank").textContent = levelInfo.rank;

  // Task 4: progress bar
  const fill = document.getElementById("pm-progress-fill");
  fill.style.width = progress.percent + "%";
  fill.parentElement.setAttribute("aria-valuenow", progress.percent);

  document.getElementById("pm-progress-text").textContent =
    progress.nextXP === null
      ? "100% – maximum level reached (" + totalXP + " XP)"
      : progress.percent + "% (" + totalXP + " / " + progress.nextXP + " XP)";

  // highlight the current level box in the level table
  document.querySelectorAll("#pm-levels li").forEach(function (li) {
    li.classList.toggle("pm-level-current", Number(li.dataset.level) === levelInfo.level);
  });

  updateStatistics();
}

/*--------------------------------------------------------------
  FUNCTION 7 – updateStatistics()
  Task 5: total skills, completed skills, completion percentage,
  and the number of skills shown in each column header.
--------------------------------------------------------------*/
function updateStatistics() {
  const total = skills.length;
  const completed = skills.filter(function (s) { return s.status === "Completed"; }).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  document.getElementById("pm-stat-total").textContent = total;
  document.getElementById("pm-stat-completed").textContent = completed;
  document.getElementById("pm-stat-percent").textContent = percent + "%";

  STATUSES.forEach(function (status) {
    const count = skills.filter(function (s) { return s.status === status; }).length;
    document.getElementById(STATUS_COUNTER[status]).textContent =
      count + (count === 1 ? " skill" : " skills");
  });

  // total XP of all skills (375)
  const possible = skills.reduce(function (sum, s) { return sum + s.xp; }, 0);
  document.getElementById("pm-xp-possible").textContent = possible;
}

/*--------------------------------------------------------------
  COMPLEMENTARY TASK – LOCAL STORAGE
--------------------------------------------------------------*/

/* a. Save only the status of each skill: { "1": "Planned", ... } */
function saveSkills() {
  const statuses = {};
  skills.forEach(function (s) {
    statuses[s.id] = s.status;
  });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(statuses));
  } catch (error) {
    // storage can be blocked (e.g. private mode) – the module still works
    console.warn("Could not save progress:", error);
  }
}

/* b + c. Load saved statuses, or use the initial data if nothing
   (or something invalid) is saved */
function loadSkills() {
  // copy every object so INITIAL_SKILLS stays unchanged
  const result = INITIAL_SKILLS.map(function (s) { return Object.assign({}, s); });

  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch (error) {
    saved = null;                 // broken data -> ignore it
  }

  if (saved && typeof saved === "object") {
    result.forEach(function (s) {
      if (STATUSES.includes(saved[s.id])) {
        s.status = saved[s.id];   // use the saved status
      }
    });
  }
  return result;
}

/* Reset button: delete the saved data and go back to the initial state */
function resetSkills() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    // nothing to remove
  }
  skills = loadSkills();
  renderSkillCards();
  updateProgress();
}

/*--------------------------------------------------------------
  START: run the module only on progress.html
--------------------------------------------------------------*/
if (document.getElementById("pm-board")) {
  initSkillModule();
}
