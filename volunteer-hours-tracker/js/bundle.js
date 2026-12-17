(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
/*
    Module 5 project
    Jincheng Shi
    Dec 10, 2026
*/


/**
 * Validates the volunteer form data.
 * @param {Object} data - The volunteer data.
 * @returns {Object} An object with error messages.
 */

function validateVolunteer(data) {

    const errors = {}

    if (data.charityName.trim() === "") {
        errors.charityName = "Charity name cannot be empty."
    }

    if (data.hoursVolunteered.trim() === "") {
        errors.hoursVolunteered = "Volunteer hours cannot be empty."
    } else if (Number.isNaN(Number(data.hoursVolunteered))) {
        errors.hoursVolunteered = "Volunteer hours must be a number."
    } else if (Number(data.hoursVolunteered) < 0) {
        errors.hoursVolunteered = "Volunteer hours must be greater than or equal to zero."
    }

    if (data.date === "") {
        errors.date = "Please select a date."
    }

    if (data.volunteerExperienceRating.trim() === "") {
        errors.volunteerExperienceRating = "Volunteer experience rating cannot be empty."
    } else if (!Number.isInteger(Number(data.volunteerExperienceRating))) {
        errors.volunteerExperienceRating = "Volunteer experience rating must be an integer."
    } else if (Number(data.volunteerExperienceRating) < 1 
    || Number(data.volunteerExperienceRating) > 5) {
        errors.volunteerExperienceRating = "Volunteer experience rating must be between 1 and 5."
    }

    return errors
}

/**
 *  Creates a volunteer data object with the correct data types.
 * @param {Object} data - The validated volunteer form data.
 * @returns {Object} The processed volunteer data object.
 */
function createVolunteer(data) {
    return {
        charityName: data.charityName.trim(),
        hoursVolunteered: Number(data.hoursVolunteered),
        date: data.date,
        volunteerExperienceRating: Number(data.volunteerExperienceRating)
    }
}

let volunteerHours = []

/**
 * Handles form submission, displays validation errors, saves valid volunteer records
 * and updates the table and summary.
 * @param {Event} event - The form submission event.
 */
function handleSubmit(event) {
    event.preventDefault()

    const charityName = document.getElementById("charity-name").value
    const hoursVolunteered = document.getElementById("hours-volunteered").value
    const date= document.getElementById("date").value
    const volunteerExperienceRating = document.getElementById("volunteer-experience-rating").value

    const data = {
        charityName: charityName,
        hoursVolunteered: hoursVolunteered,
        date: date,
        volunteerExperienceRating: volunteerExperienceRating
    }

    const errors = validateVolunteer(data)

    document.getElementById("charity-name-error").textContent = errors.charityName
    document.getElementById("hours-volunteered-error").textContent = errors.hoursVolunteered
    document.getElementById("date-error").textContent = errors.date
    document.getElementById("volunteer-experience-rating-error").textContent = errors.volunteerExperienceRating

    if (Object.keys(errors).length > 0) {
        return
    }

    volunteerHours.push(createVolunteer(data));

    saveVolunteerHoursRecords();

    displayVolunteerRecords();

    updateSummary();
}


/**
 * Displays all volunteer hours records in the table and creates a delete button
 * for each record.
 */
function displayVolunteerRecords() {
    const tableBody = document.getElementById("volunteer-hours-table-records")

    tableBody.innerHTML = ""

    volunteerHours.forEach((volunteer, index) => {
        const row = document.createElement("tr")

        const values = [
            volunteer.charityName,
            volunteer.hoursVolunteered,
            volunteer.date,
            volunteer.volunteerExperienceRating
        ]

        values.forEach(value => {
            const cell = document.createElement("td")

            cell.textContent = value;

            row.appendChild(cell)

        })

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button")
        deleteButton.textContent = "Delete"
        deleteButton.type = "button"

        deleteButton.addEventListener("click", () => {
            deleteVolunteerHourRecord(index)
        })

        actionCell.appendChild(deleteButton)

        row.appendChild(actionCell)

        tableBody.appendChild(row)
    })
}

/**
 * Saves all volunteer hours records to localStorage.
 */
function saveVolunteerHoursRecords() {
    localStorage.setItem("volunteers", JSON.stringify(volunteerHours))
}

/**
 * Loads saved volunteer hours records from localStorage.
 */
function loadVolunteerHoursRecords() {
    const savedRecords = localStorage.getItem("volunteers")

    if (savedRecords) {
        volunteerHours = JSON.parse(savedRecords)
    }
}

/**
 * Deletes a volunteer hours record and updates localStorage, the table and the summary.
 * @param {number} index - The index of the record to delete.
 */
function deleteVolunteerHourRecord(index) {
    volunteerHours.splice(index, 1)

    saveVolunteerHoursRecords()

    displayVolunteerRecords()

    updateSummary()
}


/**
 * Calculates the total hours of all volunteer hours records.
 * @returns {number} The total volunteer hours.
 */
function calculateTotalVolunteerHours() {
    let totalVolunteerHours = 0

    volunteerHours.forEach(volunteer => {
        totalVolunteerHours += volunteer.hoursVolunteered
    })

    return totalVolunteerHours
}

/**
 * Updates the total volunteer hours displayed in the summary.
 */
function updateSummary() {
    const totalHours = calculateTotalVolunteerHours()

    document.getElementById("total-volunteer-hours").textContent = totalHours
}

const form = document.getElementById("volunteer-hours-form")

if (form) {
    form.addEventListener("submit", handleSubmit)
    loadVolunteerHoursRecords()
    displayVolunteerRecords()
    updateSummary()
}

module.exports = {validateVolunteer, createVolunteer, handleSubmit, calculateTotalVolunteerHours, deleteVolunteerHourRecord, loadVolunteerHoursRecords}
},{}]},{},[1]);
