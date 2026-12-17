"use strict";

/*
Project: Fit Focus Hub (Final Project)
File Name: script.js
Created by: Ahbab Chowdhury
Majority of the References are W3Schools pages and the JavaScript Academy Form Validation tutorial (https://www.youtube.com/watch?v=CYlNJpltjMM)
*/

// Footer year for all pages
const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}


// Registration form validation (register.html)
// The setError/setSuccess method which checks each field on submit, then show a red
// or green result follows this tutorial below which then has parts put into this javascript.
// Form Validation, reference from javascriptacademy (under the bits youtube channel) (https://www.youtube.com/watch?v=CYlNJpltjMM)
const form = document.getElementById("registration-form");

if (form) {
    // Array of every field id created from register.html that can show an error message
    const fieldIds = ["fullName", "email", "phone", "age", "membershipType",
                      "goals", "workoutTime", "emergencyContact", "terms"];
    const successBox = document.getElementById("form-success");
    const priceDisplay = document.getElementById("price-display");

    // These two variables are reset every time the form is checked
    let errorCount = 0;
    let firstBadField = "";

    // Shows the red error message under a field and gives the field a red "invalid" border
    function setError(id, message) {
        document.getElementById(id + "-error").textContent = message;
        const field = document.getElementById(id);
        if (field) {
            field.classList.add("invalid");
            field.classList.remove("valid");
        }
        errorCount = errorCount + 1;
        if (firstBadField === "") {
            firstBadField = id;
        }
    }

    // Clears the message and gives the field a green "valid" border
    function setSuccess(id) {
        document.getElementById(id + "-error").textContent = "";
        const field = document.getElementById(id);
        if (field) {
            field.classList.add("valid");
            field.classList.remove("invalid");
        }
    }

    // Removes the message and both colors from a field (used when typing or clearing)
    function resetField(id) {
        document.getElementById(id + "-error").textContent = "";
        const field = document.getElementById(id);
        if (field) {
            field.classList.remove("valid");
            field.classList.remove("invalid");
        }
    }

    // Shows an error if the check failed, or success if it passed
    function checkField(id, isOk, message) {
        if (isOk) {
            setSuccess(id);
        } else {
            setError(id, message);
        }
    }

    // Returns true if the email has text, an @, then a dot later in the text
    // Reference for indexOf and lastIndexOf: https://www.w3schools.com/js/js_string_search.asp
    function isValidEmail(value) {
        const at = value.indexOf("@");
        const dot = value.lastIndexOf(".");
        return at > 0 && dot > at + 1 && dot < value.length - 1 && value.indexOf(" ") === -1;
    }

    // Returns true if the phone has exactly 10 digits
    function isValidPhone(value) {
        let digits = 0;
        for (let i = 0; i < value.length; i++) {
            if (value[i] >= "0" && value[i] <= "9") {
                digits = digits + 1;
            } else if ("-() ".indexOf(value[i]) === -1) {
                return false;    // this so that any other character is not allowed
            }
        }
        return digits === 10;
    }

    // Returns true if one radio button in the group is chosen
    // Reference for getElementsByName: https://www.w3schools.com/jsref/met_doc_getelementsbyname.asp
    // Reference for the checked property: https://www.w3schools.com/jsref/prop_checkbox_checked.asp
    function isRadioChosen(groupName) {
        const radios = document.getElementsByName(groupName);
        for (let i = 0; i < radios.length; i++) {
            if (radios[i].checked) {
                return true;
            }
        }
        return false;
    }

    // Returns the monthly price for a membership type
    // Reference for switch: https://www.w3schools.com/js/js_switch.asp
    function getMonthlyPrice(type) {
        switch (type) {
            case "basic":
                return "$29/month";
            case "premium":
                return "$59/month";
            case "student":
                return "$19/month";
            case "family":
                return "$89/month";
            default:
                return "";
        }
    }

    // Checks every field one by one (like the tutorial does on submit)
    // Reference for trim(): https://www.w3schools.com/jsref/jsref_trim_string.asp AND https://www.youtube.com/watch?v=CYlNJpltjMM
    function validateInputs() {
        errorCount = 0;
        firstBadField = "";

        const name = document.getElementById("fullName").value.trim();
        checkField("fullName", name.length >= 3, "Enter your full name (at least 3 characters).");

        const email = document.getElementById("email").value.trim();
        checkField("email", isValidEmail(email), "Enter a valid email like abc123@domain.com.");

        const phone = document.getElementById("phone").value.trim();
        checkField("phone", isValidPhone(phone), "Enter a 10-digit phone number like 123-456-7890 or (123) 456-7890.");

        // Age: letters typed into a number box are caught by validity.badInput
        // Reference for validity: https://www.w3schools.com/js/js_validation_api.asp
        // Reference for Number() and Math.floor(): https://www.w3schools.com/jsref/jsref_Number.asp
        // and https://www.w3schools.com/jsref/jsref_floor.asp
        const ageBox = document.getElementById("age");
        const age = Number(ageBox.value);
        if (ageBox.validity.badInput) {
            setError("age", "Age must be a number.");
        } else if (ageBox.value.trim() === "") {
            setError("age", "Age is required.");
        } else if (age < 16 || age > 99 || age !== Math.floor(age)) {
            setError("age", "Age must be a whole number from 16 to 99.");
        } else {
            setSuccess("age");
        }

        checkField("membershipType", document.getElementById("membershipType").value !== "",
                   "Please choose a membership type.");
        checkField("goals", document.getElementById("goals").value.trim().length >= 10,
                   "Fitness goals must be at least 10 characters.");
        checkField("workoutTime", isRadioChosen("workoutTime"),
                   "Please choose a preferred workout time.");
        checkField("emergencyContact", document.getElementById("emergencyContact").value.trim().length >= 3,
                   "Enter an emergency contact name (at least 3 characters).");
        checkField("terms", document.getElementById("terms").checked,
                   "You must agree to the Terms & Conditions.");
    }

    // Submit: stop the browser from sending the form using preventDefault() from the tips
    // the prof gave in the project description, then checks the fields.
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        successBox.classList.add("hidden");
        validateInputs();

        if (errorCount > 0) {
            // Put the cursor in the first field with a error
            // Reference for focus(): https://www.w3schools.com/jsref/met_html_focus.asp
            const field = document.getElementById(firstBadField);
            if (field) {
                field.focus();
            }
        } else {
            // If all the fields are valid then it'll welcome the member bytheir first name
            // reference for split(): https://www.w3schools.com/jsref/jsref_split.asp
            const firstName = document.getElementById("fullName").value.trim().split(" ")[0];
            successBox.textContent = "Welcome to Fit Focus Hub, " + firstName + "!";
            successBox.classList.remove("hidden");
        }
    });

    // Input: clear a field's message and colors as soon as the user starts fixing it
    // Reference: https://www.w3schools.com/jsref/event_oninput.asp
    form.addEventListener("input", function (event) {
        if (event.target.name === "workoutTime") {
            resetField("workoutTime");
        } else {
            resetField(event.target.id);
        }
    });

    // Change: show the monthly price when a membership type is chosen
    // Reference: https://www.w3schools.com/jsref/event_onchange.asp
    document.getElementById("membershipType").addEventListener("change", function (event) {
        const price = getMonthlyPrice(event.target.value);
        if (price === "") {
            priceDisplay.textContent = "";
        } else {
            priceDisplay.textContent = "Monthly price: " + price;
        }
    });

    // Click: the Clear Form button also clears every message, color and the price
    document.getElementById("reset-btn").addEventListener("click", function () {
        for (let i = 0; i < fieldIds.length; i++) {
            resetField(fieldIds[i]);
        }
        successBox.classList.add("hidden");
        priceDisplay.textContent = "";
    });
}


// Goal tracker (creativity.html)
const tracker = document.getElementById("tracker");

if (tracker) {
    // Variables that change as the user clicks
    let weeklyGoal = 0;
    let workoutsDone = 0;

    // The second Array which is used to show how much percent of the goal is completed 
    // and the message that is shown to the user
    const messages = [
        "Set a goal, then log your first workout.",
        "Nice start! Keep going.",
        "You are over halfway there!",
        "Almost there. One more push!",
        "Goal reached! Great job this week!"
    ];

    const goalInput = document.getElementById("goalInput");
    const goalError = document.getElementById("goal-error");
    const progressTrack = document.getElementById("progress-track");
    const progressFill = document.getElementById("progress-fill");
    const progressText = document.getElementById("progress-text");
    const trackerMessage = document.getElementById("tracker-message");

    // Returns the percent complete (0 to 100)
    function calculatePercent(done, goal) {
        if (goal === 0) {
            return 0;
        }
        return Math.round((done / goal) * 100);
    }

    // Shows an error under the goal box (or clears it when the message is empty)
    function setGoalError(message) {
        goalError.textContent = message;
        goalInput.classList.toggle("invalid", message !== "");
    }

    // Updates the bar, the text and the message
    // Idea for the bar: https://www.w3schools.com/howto/howto_js_progressbar.asp
    // Reference for setAttribute: https://www.w3schools.com/jsref/met_element_setattribute.asp
    function updateTracker() {
        const percent = calculatePercent(workoutsDone, weeklyGoal);

        // Picks a message from the array, 0 = start, 4 = goal reached
        let messageNumber = 0;
        if (percent === 100) {
            messageNumber = 4;
        } else if (percent >= 75) {
            messageNumber = 3;
        } else if (percent >= 50) {
            messageNumber = 2;
        } else if (percent > 0) {
            messageNumber = 1;
        }

        progressFill.style.width = percent + "%";
        progressTrack.setAttribute("aria-valuenow", percent);
        progressText.textContent = workoutsDone + " of " + weeklyGoal + " workouts (" + percent + "%)";
        trackerMessage.textContent = messages[messageNumber];

        // Green bar and message when the goal is reached
        progressFill.classList.toggle("complete", percent === 100);
        trackerMessage.classList.toggle("success", percent === 100);
    }

    // Click: Set Goal button
    document.getElementById("setGoalBtn").addEventListener("click", function () {
        const goal = Number(goalInput.value);
        setGoalError("");

        if (goalInput.value.trim() === "") {
            setGoalError("Please enter a goal.");
        } else if (goal < 1 || goal > 14 || goal !== Math.floor(goal)) {
            setGoalError("The goal must be a whole number from 1 to 14.");
        } else {
            weeklyGoal = goal;
            workoutsDone = 0;
            updateTracker();
        }
    });

    // Click: Log a Workout button
    document.getElementById("logBtn").addEventListener("click", function () {
        setGoalError("");
        if (weeklyGoal === 0) {
            setGoalError("Set a weekly goal first.");
        } else if (workoutsDone >= weeklyGoal) {
            trackerMessage.textContent = "You already reached your goal. Press Reset to start a new week.";
        } else {
            workoutsDone = workoutsDone + 1;
            updateTracker();
        }
    });

    // Click: Reset button
    document.getElementById("resetBtn").addEventListener("click", function () {
        weeklyGoal = 0;
        workoutsDone = 0;
        goalInput.value = "";
        setGoalError("");
        updateTracker();
    });

    // Input: clear the error when the user types a new goal
    goalInput.addEventListener("input", function () {
        setGoalError("");
    });

    // Show the starting state when the page loads
    updateTracker();
}
