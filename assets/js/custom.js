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

  // Complementary task 2: phone number – digits only + auto format
  phoneInput.addEventListener("beforeinput", blockNonDigits);
  phoneInput.addEventListener("input", function () {
    phoneInput.value = formatPhone(phoneInput.value);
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
