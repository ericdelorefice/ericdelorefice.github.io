// Eric DelOrefice - CSC 1210 Final Project - Blackbird ATLAS
// script.js is on every page


// ---- 1. MENU BUTTON (changing a style) ----
// On phones the nav starts hidden. Pressing the menu button
// switches the nav between hidden (none) and showing (block),
// the same idea as the Show and Hide buttons from class.

function toggleMenu() {
    const nav = document.getElementById("main-nav");

    if (nav.style.display === "block") {
        nav.style.display = "none";
    } else {
        nav.style.display = "block";
    }
}


// ---- 2. TODAY'S WORKOUT (using the date) ----
// Works like the time based greeting from class, but with
// getDay() instead of getHours(). getDay() gives 0 for Sunday
// up to 6 for Saturday. Only runs on the Training page.

function showTodaysWorkout() {
    const box = document.getElementById("today-text");

    // the other pages do not have the box, so stop here
    if (box === null) {
        return;
    }

    const today = new Date().getDay();
    let workout;

    if (today === 0) {
        workout = "Today is Sunday: full rest. Plan your meals for the week.";
    } else if (today === 1) {
        workout = "Today is Monday: Det PT, Afterburner 400 meter repeats, 0600 at Truist Stadium.";
    } else if (today === 2) {
        workout = "Today is Tuesday: push ups, rows and plank, then a 20 minute easy run.";
    } else if (today === 3) {
        workout = "Today is Wednesday: recovery day. Walk and stretch.";
    } else if (today === 4) {
        workout = "Today is Thursday: Det PT, Final Approach 2 mile pace work, 0600 at Truist Stadium.";
    } else if (today === 5) {
        workout = "Today is Friday: legs and HAMR practice.";
    } else {
        workout = "Today is Saturday: long easy run, 3 to 4 miles.";
    }

    box.textContent = workout;

    // highlight today's row in the plan table (the rows have ids day-0 to day-6)
    const row = document.getElementById("day-" + today);
    row.style.backgroundColor = "#d4af37";
    row.style.fontWeight = "600";
}

window.onload = showTodaysWorkout;
