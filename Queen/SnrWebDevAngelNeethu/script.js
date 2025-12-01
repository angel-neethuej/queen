//Please do not edit any code between this and the next comment
const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function populateTimeOptions() {
  const container = document.getElementById("schedule-container");
  days.forEach((day) => {
    const dayDiv = document.createElement("div");
    dayDiv.innerHTML = `
      <label><h4>${day}</h4> From:</label>
      <select id="${day.toLowerCase()}-from"></select>
      <label>to:</label>
      <select id="${day.toLowerCase()}-to"></select>
    `;
    container.appendChild(dayDiv);

    const fromSelect = document.getElementById(`${day.toLowerCase()}-from`);
    const toSelect = document.getElementById(`${day.toLowerCase()}-to`);

    for (let hour = 0; hour < 24; hour++) {
      let option = document.createElement("option");
      option.value = hour;
      option.text = hour + ":00";
      fromSelect.appendChild(option.cloneNode(true));
      toSelect.appendChild(option);
    }
  });
}
//Please do not edit any code above this line

//Code below this comment can be edited as desired

// Defined minimum hours required for availability.
// This is defined as a constant because there is no chance that this number will be edited according to the current logic.
const minOnlineHours = 15;

// This  function calculates the total number of hours worked by summing up the difference between the start and end time for each day in the days array.
// It returns the total number of hours as a floating point number.
function calculateTotalHours() {
  // The totalHours variable is defined as 'let' because its value is updated in the following lines.
  let totalHours = 0;
  days.forEach((day) => {
    const fromSelect = document.getElementById(`${day.toLowerCase()}-from`);
    const toSelect = document.getElementById(`${day.toLowerCase()}-to`);
    const fromValue = parseFloat(fromSelect.value);
    const toValue = parseFloat(toSelect.value);

    if (toValue > fromValue) {
      totalHours += toValue - fromValue;
    }
  });
  return totalHours;
}

document.addEventListener("DOMContentLoaded", populateTimeOptions);
document.addEventListener("DOMContentLoaded", calculateOnChange);

// this is  an event listener for a submit button on a form.
document
  .getElementById("time-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    //  the totalAvailability is calculated by calling the calculateTotalHours function
    const totalAvailability = calculateTotalHours();
    // sets the text content of an element with the id "total-hours" to the total availability, rounded to two decimal places.
    document.getElementById("total-hours").textContent =
      totalAvailability.toFixed(2);
    //adds validation styles to the form based on the total availability.
    addValidationStyles(totalAvailability);
  });

// calculateOnChange() works an event listener for changes in the start and end time fields for each day of the week
function calculateOnChange() {
  days.forEach((day) => {
    const fromEl = document.getElementById(`${day.toLowerCase()}-from`);
    const toEl = document.getElementById(`${day.toLowerCase()}-to`);

    // this code creates a new span element with the class "warn warning hide" and adds it as a child of the parent element of the start or end time field for the given day.
    // this warning appears when the student selects the to-time greater than the from-time.
    // tt is just a warning indicator added in the UI, so that the student will notice that they have entered the time incorrectly, and it does not prevent the student from submitting.
    const elem = document.getElementById(
      `${day.toLowerCase()}-from`
    ).parentElement;
    const warningSpan = document.createElement("span");
    warningSpan.className = "warn warning hide";
    warningSpan.id = `warn-${day.toLowerCase()}`;
    elem.appendChild(warningSpan);

    // When the field changes, it calculates the total number of hours worked for that day and updates the corresponding element with the id "total-hours".
    if (fromEl) {
      fromEl.addEventListener("change", function (event) {
        calculateHours(day, event.target.value, toEl.value);
      });
    }

    if (toEl) {
      toEl.addEventListener("change", function (event) {
        calculateHours(day, fromEl.value, event.target.value);
      });
    }
  });
}

// function calculates the total number of hours available based on the start and end times for each day of the week.
function calculateHours(day, from, to) {
  const fromValue = parseFloat(from);
  const toValue = parseFloat(to);

  // It  displays the total number of hours in the "Total Hours" field .
  const totalAvailability = calculateTotalHours();
  document.getElementById("total-hours").textContent =
    totalAvailability.toFixed(2);

  // If the entered to-time  is earlier than the from-time, the warning symbol for that day is displayed.
  if (!(toValue > fromValue) && toValue != 0) {
    var elem = document.getElementById(`warn-${day.toLowerCase()}`);
    elem.classList.remove("hide");
  } else {
    //If the end time is equal to or greater than the start time, the warning symbol is hidden from UI.
    var elem = document.getElementById(`warn-${day.toLowerCase()}`);
    elem.classList.add("hide");
  }

  // resetStyles() , resets the styles of the confirmation screen and validation message to their default values
  resetStyles();
  // highlights the confirmation div in green if the total number of available hours meets or exceeds the minimum required number of online hours.
  if (totalAvailability >= minOnlineHours) {
    addStyle("confirmation", "rgb(0 223 50 / 22%)");
  }
}

// this function resets the styles of the confirmation screen and validation message to their default values.
function resetStyles() {
  addStyle("confirmation", "#70e1e136");
  addStyle("validation", "none");
  return;
}

// this function adds validation styles to the confirmation-screen and validation message based on the total number of available hours.
function addValidationStyles(totalHours) {
  // If the total number of available hours is less than the minimum required number of online hours, it sets the background color of the confirmation screen to a light red color, which provides a sense of validation.
  if (totalHours < minOnlineHours) {
    addStyle("confirmation", "#ffb0b375");
    addStyle("validation", "block");
  } else if (totalHours >= minOnlineHours) {
    // If the total number of available hours exceeds or equals the minimum number of required online hours, a success toaster message is displayed.
    // It also displays the success animation when the student submits the form.
    document.getElementById("snackbar").classList.add("show");
    animate();
    refresh();
  }
  return;
}

// The function addStyle() adds a style to an HTML element based on the type of element and the style to be applied.
function addStyle(type, styles) {
  if (type === "confirmation") {
    document.getElementById("confirmation-screen").style.backgroundColor =
      styles;
  } else if (type === "validation") {
    document.getElementById("validation-message").style.display = styles;
  }
}

// this method is used to reload the current page after 4 seconds. to reset everything back to the initial stage.
function refresh() {
  setTimeout(() => {
    location.reload();
  }, 5000);
}
