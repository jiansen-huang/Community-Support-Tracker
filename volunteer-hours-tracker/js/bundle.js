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

let volunteerHours = {}

/**
 * Handles form submission, displays validation errors and store valid volunter hours data.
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

    volunteerHours = createVolunteer(data)
}

const form = document.getElementById("volunteer-hours-form")

if (form) {
    form.addEventListener("submit", handleSubmit)
}

module.exports = {validateVolunteer, createVolunteer, handleSubmit}

},{}]},{},[1]);
