/**
 * Defines the test cases for the volunteer-hours-tracker.js module.
 *
 * @author Jincheng Shi
 * @version 1.0.0
 */


const {
    validateVolunteer,
    createVolunteer,
    handleSubmit,
    calculateTotalVolunteerHours,
    deleteVolunteerHourRecord,
    loadVolunteerHoursRecords
} = require("./volunteer-hours-tracker")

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

// Unit test for calculating total volunteer hours
describe("calculateTotalVolunteerHours", () => {
    test("Calculates the total volunteer hours", () => {
        const hoursRecord = [
            {hoursVolunteered: 3},
            {hoursVolunteered: 1},
            {hoursVolunteered: 4},
            {hoursVolunteered: 2}
        ]

        localStorage.setItem("volunteers", JSON.stringify(hoursRecord))

        loadVolunteerHoursRecords()

        expect(calculateTotalVolunteerHours()).toBe(10)
    })

    test("Returns zero when there are no volunteer hours records", () => {
        const hoursRecord = []

        localStorage.setItem("volunteers", JSON.stringify(hoursRecord))

        loadVolunteerHoursRecords()

        expect(calculateTotalVolunteerHours()).toBe(0)
    })
})

// Unit test for deleting volunteer hours records
describe("deleteVolunteerHourRecords", () => {

    beforeEach(() => {
        const tableBody = document.createElement("tbody")
        tableBody.id = "volunteer-hours-table-records"

        const summary = document.createElement("span")
        summary.id = "total-volunteer-hours"

        document.body.replaceChildren(tableBody, summary)
    })

    test("Updates localStorage after deleting a record", () => {
        const records = [
            {charityName: "a",
            hoursVolunteered: 4,
            date: "2026-10-3",
            volunteerExperienceRating: 4},
            {charityName: "b",
            hoursVolunteered: 3,
            date: "2026-10-4",
            volunteerExperienceRating: 3}
        ]

        localStorage.setItem("volunteers", JSON.stringify(records))

        loadVolunteerHoursRecords()

        deleteVolunteerHourRecord(0)

        expect(JSON.parse(localStorage.getItem("volunteers"))).toEqual([{
            charityName: "b",
            hoursVolunteered: 3,
            date: "2026-10-4",
            volunteerExperienceRating: 3}])
    })

    test("Updates the table after deleting a record", () => {

        const records = [
            {charityName: "a",
            hoursVolunteered: 4,
            date: "2026-10-3",
            volunteerExperienceRating: 4},
            {charityName: "b",
            hoursVolunteered: 3,
            date: "2026-10-4",
            volunteerExperienceRating: 3}
        ]

        localStorage.setItem("volunteers", JSON.stringify(records))

        loadVolunteerHoursRecords()

        deleteVolunteerHourRecord(0)

        const tableBody = document.getElementById("volunteer-hours-table-records")

        expect(tableBody.rows.length).toBe(1)

        expect(tableBody.rows[0].cells[0].textContent).toBe("b")
    })

    test("Updates total volunteer hours after deleting a record", () => {
        const records = [
            {charityName: "a",
            hoursVolunteered: 4,
            date: "2026-10-3",
            volunteerExperienceRating: 4},
            {charityName: "b",
            hoursVolunteered: 3,
            date: "2026-10-4",
            volunteerExperienceRating: 3}
        ]

        localStorage.setItem("volunteers", JSON.stringify(records))

        loadVolunteerHoursRecords()

        deleteVolunteerHourRecord(0)

        const summary = document.getElementById("total-volunteer-hours")

        expect(summary.textContent).toBe("3")
    })
})
