/*
    Module 5 project
    Jincheng Shi
    Dec 10, 2026
*/

const charityName = document.getElementById("charity-name").value
const hoursVolunteered = document.getElementById("hours-volunteered").value
const date= document.getElementById("date").value
const volunteerExperienceRating = document.getElementById("volunteer-experience-rating").value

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

function createVolunteer(data) {
    return {
        charityName: data.charityName.trim(),
        hoursVolunteered: Number(data.hoursVolunteered),
        date: data.date,
        volunteerExperienceRating: Number(data.volunteerExperienceRating)
    }
}