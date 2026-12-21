PERSONAL CV WEBSITE – LABORATORY WORK 11
JavaScript Forms

FILES CHANGED
- NEW:  assets/js/custom.js    (ALL Lab 11 JavaScript is here, nowhere else)
- EDIT: contact.html           (new <form id="cv-contact-form"> + results box)
- EDIT: assets/css/custom.css  (block "LABORATORY WORK 11" – form styles)
- EDIT: every .html page       (<script src="assets/js/custom.js"> after main.js)

Privacy: the form sends nothing to a server. Everything happens in the
browser, so no personal data is stored or published.

MANDATORY TASK – WHERE EACH PART IS
Task 1  assets/js/custom.js. The code runs only if the form exists:
          const contactForm = document.getElementById("cv-contact-form");
          if (contactForm) { initContactForm(); }
Task 2  contact.html fields: firstName, lastName, email, phone, address,
        rating1, rating2, rating3 (type="number", 1–10), Submit button.
Task 3  Bootstrap grid (row / col-md-6) keeps fields aligned; the 3
        questions are in a <fieldset>; styles are in custom.css.
Task 4  handleSubmit(event):
          a. event.preventDefault()   -> the page does NOT reload
          b. collectFormData()        -> object { firstName: "...", ... }
          c. console.log(formData)    -> open F12 -> Console to show it
          d. displayResults(formData) -> "First name: John" lines under the form
Task 5  calculateAverage(data) = (rating1 + rating2 + rating3) / 3
        shown as "First name Last name: 7.7" (toFixed(1) = 1 decimal).
Task 6  updateSubmitButton(): submitBtn.disabled = !isFormValid();
        It runs after every key press, so the button is active only when
        all fields are filled in (and correct).

COMPLEMENTARY TASK
1. Real-time validation – validateField(input) returns an error text:
   a. empty            -> "This field is required."
   b. email            -> pattern /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
   c. first/last name  -> pattern /^\p{L}+$/u  (letters only, also ą č ė š ž)
   d. ratings          -> whole number and 1 <= value <= 10
   e. updateSubmitButton() keeps Submit disabled while any field has an error
   f. showFieldError(): adds class "is-invalid" (red outline) and writes
      the message in the <div class="error-message"> under the field.
      Events: "input" (every key) and "blur" (leaving the field).
      Errors appear only after the user touches a field (touchedFields Set).
2. Phone formatting – blockNonDigits() + formatPhone():
   a. "beforeinput" cancels typed letters/symbols; formatPhone() removes
      every non-digit with value.replace(/\D/g, "") and adds "+370 " and
      the space automatically.
   b. Length limit: digits.slice(0, 8) + maxlength="14" in HTML.
   c. Result format: +370 6xx xxxxx (checked by /^\+370 6\d{2} \d{5}$/).
3. Clear button – clearForm():
   form.reset(), removes outlines and error texts, empties and hides the
   results and the average, disables Submit again. No page reload
   (it is type="button", so it does not submit the form).

TESTED IN THE BROWSER
- "John1" -> letters-only error; "john@" -> email error; "11" -> rating error
- letter typed in phone -> blocked; "61234567999" -> "+370 612 34567"
- Submit disabled until the last field was valid
- Submit: no reload, object in Console, results + "Jonas Petraitis: 7.7"
- Clear: everything back to the start, Submit disabled

KEY WORDS FOR THE DEFENSE
- event.preventDefault() = stop the browser's default action (submit/reload)
- addEventListener("input", fn) = run fn every time the value changes
- object = { key: value } pairs, e.g. formData.firstName
- regular expression (RegExp) = a text pattern, .test(value) -> true/false
- textContent = put plain text into an element (safe, no HTML is run)
- disabled = the button cannot be clicked
