/**
 * Defines the test cases for the volunteer-hours-tracker.js module.
 *
 * @author Jincheng Shi
 * @version 1.0.0
 */


const { validateVolunteer, createVolunteer } = require("./volunteer-hours-tracker")

// Unit tests for input validation
describe("validateVolunteer", () => {

    test("Returns an error when charity name is empty", () => {
        const data = {
            charityName: "",
            hoursVolunteered: "1",
            date: "2026-10-1",
            volunteerExperienceRating: "1"
        }

        const errors = validateVolunteer(data)

        expect(errors.charityName).toBe("Charity name cannot be empty.")
    })

    test("Returns an error when volunteer hours are empty", () => {
        const data = {
            charityName: "a",
            hoursVolunteered: "",
            date: "2026-10-1",
            volunteerExperienceRating: "1"
        }

        const errors = validateVolunteer(data)

        expect(errors.hoursVolunteered).toBe("Volunteer hours cannot be empty.")
    })
    
    test("Returns an error when date is empty", () => {
        const data = {
            charityName: "a",
            hoursVolunteered: "2",
            date: "",
            volunteerExperienceRating: "1"
        }

        const errors = validateVolunteer(data)

        expect(errors.date).toBe("Please select a date.")
    })
    
    test("Returns an error when volunteer hours are not a number", () => {
        const data = {
            charityName: "a",
            hoursVolunteered: "x",
            date: "2026-10-2",
            volunteerExperienceRating: "1"
        }

        const errors = validateVolunteer(data)

        expect(errors.hoursVolunteered).toBe("Volunteer hours must be a number.")
    })

    test("Returns an error when volunteer hours are negative", () => {
        const data = {
            charityName: "a",
            hoursVolunteered: "-999",
            date: "2026-10-2",
            volunteerExperienceRating: "1"
        }

        const errors = validateVolunteer(data)

        expect(errors.hoursVolunteered).toBe("Volunteer hours must be greater than or equal to zero.")
    })
 
    test("Returns an error when volunteer experience rating is out of range", () => {
        const data = {
            charityName: "a",
            hoursVolunteered: "3",
            date: "2026-10-2",
            volunteerExperienceRating: "6"
        }

        const errors = validateVolunteer(data)

        expect(errors.volunteerExperienceRating).toBe("Volunteer experience rating must be between 1 and 5.")
    })

})

// Unit tests for data processing
describe("createVolunteer", () => {
    test("Returns the correct volunteer data object", () => {
        const data = {
            charityName: "b",
            hoursVolunteered: "4",
            date: "2026-10-3",
            volunteerExperienceRating: "4"
        }
    

        const result = createVolunteer(data)

        expect(result).toEqual({
            charityName: "b",
            hoursVolunteered: 4,
            date: "2026-10-3",
            volunteerExperienceRating: 4
        })
    })
})