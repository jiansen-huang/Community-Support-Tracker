/**
 * Defines the test cases for the eventsignup.js module.
 *
 * @author Ray Hong
 * @version 1.0.0
 */

// Imports methods from the script we are testing
const {
    validate,
    createSignupData,
    storeSignupData,
    saveSignupData,
    loadSignupData,
    formHasErrors,
    formFieldHasInput,
    isValidEmail,
    isSelected,
    hideAllErrors,
    resetFields,
    displayData,
    renderTable,
    deleteSignupRecord,
    clearAllSignups,
    summaryCounts,
    init
} = require("./eventsignup");

const fs = require("fs");
const path = require("path");

// Reads the HTML the script that's being tested works with
const html = fs.readFileSync(path.resolve(__dirname, "../eventsignup.html"), "utf-8");

// Executes before each test in the module
beforeEach(() => {
    // Mount the HTML content to the virtual DOM and clear localStorage
    document.documentElement.innerHTML = html.toString();
    localStorage.clear();
});

/**
 * formFieldHasInput(fieldElement)
 * --- 1. field contains valid non-empty text
 * --- 2. field is empty or contains only whitespace
 * --- 3. field element is null
 */
describe("formFieldHasInput", () => {
    test("returns true when the field contains valid text", () => {
        const eventInput = document.getElementById("event");
        eventInput.value = "Tech Thursday";

        expect(formFieldHasInput(eventInput)).toBe(true);
    });

    test("returns false when the field is empty or whitespace only", () => {
        const eventInput = document.getElementById("event");

        eventInput.value = "";
        expect(formFieldHasInput(eventInput)).toBe(false);

        eventInput.value = "   ";
        expect(formFieldHasInput(eventInput)).toBe(false);
    });

    test("returns false when the field element is null", () => {
        expect(formFieldHasInput(null)).toBe(false);
    });
});

/**
 * isValidEmail(emailElement)
 * --- 1. valid email format
 * --- 2. invalid email format (missing @, missing domain, or containing spaces)
 */
describe("isValidEmail", () => {
    test("returns true for a properly formatted email address", () => {
        const emailInput = document.getElementById("email");
        emailInput.value = "ray.hong@rrc.ca";

        expect(isValidEmail(emailInput)).toBe(true);
    });

    test("returns false for improperly formatted email addresses", () => {
        const emailInput = document.getElementById("email");

        emailInput.value = "invalid-email";
        expect(isValidEmail(emailInput)).toBe(false);

        emailInput.value = "ray@rrc";
        expect(isValidEmail(emailInput)).toBe(false);

        emailInput.value = "ray hong@rrc.ca";
        expect(isValidEmail(emailInput)).toBe(false);
    });
});

/**
 * isSelected(selectElement)
 * --- 1. a valid role option is selected
 * --- 2. dropdown is left at the default empty option
 */
describe("isSelected", () => {
    test("returns true when a non-default role is selected", () => {
        const roleSelect = document.getElementById("role");
        roleSelect.value = "Volunteer";

        expect(isSelected(roleSelect)).toBe(true);
    });

    test("returns false when role is left at default option", () => {
        const roleSelect = document.getElementById("role");
        roleSelect.value = "";

        expect(isSelected(roleSelect)).toBe(false);
    });
});

/**
 * formHasErrors()
 * --- 1. all fields valid, returns false and shows no errors
 * --- 2. all fields empty, returns true and focuses first field
 * --- 3. invalid email format, returns true and focuses email field
 * --- 4. role not selected, returns true and shows role error
 */
describe("formHasErrors", () => {
    test("returns false when all form fields have valid values", () => {
        // Arrange
        document.getElementById("event").value = "Tree Planting Day";
        document.getElementById("name").value = "Ray Hong";
        document.getElementById("email").value = "rayhong1113@rrc.ca";
        document.getElementById("role").value = "Participant";

        // Act & Assert
        expect(formHasErrors()).toBe(false);
        expect(document.querySelectorAll(".error-visible").length).toBe(0);
    });

    test("returns true, displays required errors, and focuses #event when all fields are empty", () => {
        // Act
        const hasErrors = formHasErrors();

        // Assert
        expect(hasErrors).toBe(true);
        expect(document.getElementById("eventError").classList.contains("error-visible")).toBe(true);
        expect(document.getElementById("nameError").classList.contains("error-visible")).toBe(true);
        expect(document.getElementById("emailError").classList.contains("error-visible")).toBe(true);
        expect(document.getElementById("emailError").textContent).toBe("Please enter your email address.");
        expect(document.getElementById("roleError").classList.contains("error-visible")).toBe(true);
        expect(document.activeElement).toBe(document.getElementById("event"));
    });

    test("returns true and shows email format error when email is invalid", () => {
        // Arrange
        document.getElementById("event").value = "Charity Run";
        document.getElementById("name").value = "Ray Hong";
        document.getElementById("email").value = "not-an-email";
        document.getElementById("role").value = "Volunteer";

        // Act
        const hasErrors = formHasErrors();

        // Assert
        expect(hasErrors).toBe(true);
        expect(document.getElementById("emailError").classList.contains("error-visible")).toBe(true);
        expect(document.getElementById("emailError").textContent).toBe("Please enter a valid email address.");
        expect(document.activeElement).toBe(document.getElementById("email"));
    });

    test("returns true and shows roleError when role is not selected", () => {
        // Arrange
        document.getElementById("event").value = "Charity Run";
        document.getElementById("name").value = "Ray Hong";
        document.getElementById("email").value = "rayhong1113@rrc.ca";
        document.getElementById("role").value = "";

        // Act & Assert
        expect(formHasErrors()).toBe(true);
        expect(document.getElementById("roleError").classList.contains("error-visible")).toBe(true);
        expect(document.getElementById("roleError").textContent).toBe("Please select a role.");
    });
});

/**
 * storeSignupData(signupData, signupRecords)
 * --- 1. stores a sign-up object into the temporary array
 */
describe("storeSignupData", () => {
    test("stores a sign-up object into the temporary array", () => {
        const records = [];
        const record = {
            event: "Tech Thursday",
            name: "Ray Hong",
            email: "rayhong1113@rrc.ca",
            role: "Volunteer"
        };

        storeSignupData(record, records);

        expect(records).toEqual([record]);
    });
});

/**
 * createSignupData() & validate(e, signupRecords)
 * --- 1. createSignupData builds a trimmed temporary data object from form inputs
 * --- 2. validate prevents default and returns false when form has validation errors
 * --- 3. validate stores record in temporary array, resets form, and returns true when inputs are valid
 */
describe("createSignupData and validate", () => {
    test("createSignupData returns an object with trimmed form input values", () => {
        // Arrange
        document.getElementById("event").value = "  Tech Thursday  ";
        document.getElementById("name").value = "  Ray Hong  ";
        document.getElementById("email").value = "  rayhong1113@rrc.ca  ";
        document.getElementById("role").value = "Volunteer";

        // Act
        const signupData = createSignupData();

        // Assert
        expect(signupData).toEqual({
            event: "Tech Thursday",
            name: "Ray Hong",
            email: "rayhong1113@rrc.ca",
            role: "Volunteer"
        });
    });

    test("validate returns false and prevents default submission when form is invalid", () => {
        // Arrange
        const mockEvent = { preventDefault: jest.fn() };

        // Act
        const result = validate(mockEvent);

        // Assert
        expect(mockEvent.preventDefault).toHaveBeenCalled();
        expect(result).toBe(false);
    });

    test("validate stores record in temporary array, resets form, and returns true when valid", () => {
        // Arrange
        document.getElementById("event").value = "Sprint to Innovation";
        document.getElementById("name").value = "Ray Hong";
        document.getElementById("email").value = "rayhong1113@rrc.ca";
        document.getElementById("role").value = "Volunteer";
        const mockEvent = { preventDefault: jest.fn() };
        const records = [];

        // Act
        const result = validate(mockEvent, records);

        // Assert
        expect(mockEvent.preventDefault).toHaveBeenCalled();
        expect(result).toBe(true);
        expect(records).toEqual([
            {
                event: "Sprint to Innovation",
                name: "Ray Hong",
                email: "rayhong1113@rrc.ca",
                role: "Volunteer"
            }
        ]);
        expect(document.getElementById("event").value).toBe("");
        expect(document.getElementById("role").value).toBe("");
    });
});

/**
 * hideAllErrors() & resetFields()
 * --- 1. hideAllErrors removes error-visible from all error spans
 * --- 2. resetFields clears inputs, hides errors, and focuses #event
 */
describe("hideAllErrors and resetFields", () => {
    test("hideAllErrors removes error-visible class from all error messages", () => {
        // Arrange
        formHasErrors();
        expect(document.querySelectorAll(".error-visible").length).toBe(4);

        // Act
        hideAllErrors();

        // Assert
        expect(document.querySelectorAll(".error-visible").length).toBe(0);
    });

    test("resetFields clears form inputs, hides errors, and focuses #event", () => {
        // Arrange
        document.getElementById("event").value = "Tech Thursday";
        document.getElementById("eventError").classList.add("error-visible");

        // Act
        resetFields();

        // Assert
        expect(document.getElementById("event").value).toBe("");
        expect(document.getElementById("eventError").classList.contains("error-visible")).toBe(false);
        expect(document.activeElement).toBe(document.getElementById("event"));
    });
});

/**
 * init()
 * --- 1. attaches submit and clear button event listeners and hides errors
 */
describe("init", () => {
    test("initializes form submit and clear button event listeners", () => {
        // Arrange
        document.getElementById("eventError").classList.add("error-visible");
        init();

        // Assert errors hidden on init
        expect(document.getElementById("eventError").classList.contains("error-visible")).toBe(false);

        // Act: fill valid values and click Clear button
        document.getElementById("event").value = "Sprint to Innovation";
        document.getElementById("clearbutton").click();

        // Assert Clear button triggered resetFields
        expect(document.getElementById("event").value).toBe("");
    });
});

/**
 * saveSignupData() & loadSignupData()
 * --- 1. loadSignupData returns empty array when localStorage is empty
 * --- 2. saveSignupData persists records and loadSignupData restores them
 */
describe("saveSignupData and loadSignupData", () => {
    test("loadSignupData returns empty array when nothing is saved", () => {
        // Act & Assert
        expect(loadSignupData()).toEqual([]);
    });

    test("saveSignupData saves records to localStorage and loadSignupData loads them back", () => {
        // Arrange
        const records = [
            {
                event: "Tech Thursday",
                name: "Ray Hong",
                email: "rayhong1113@rrc.ca",
                role: "Volunteer"
            }
        ];

        // Act
        saveSignupData(records);

        // Assert
        expect(loadSignupData()).toEqual(records);
    });
});

/**
 * renderTable() & displayData()
 * --- 1. renders rows with sequential row numbers and delete buttons
 */
describe("renderTable and displayData", () => {
    test("renders all records into the table with row numbers", () => {
        // Arrange
        const records = [
            {
                event: "Tech Thursday",
                name: "Ray Hong",
                email: "rayhong1113@rrc.ca",
                role: "Volunteer"
            },
            {
                event: "Sprint to Innovation",
                name: "Ray Hong",
                email: "rayhong1113@rrc.ca",
                role: "Participant"
            }
        ];

        // Act
        renderTable(records);

        // Assert
        const rows = document.querySelectorAll("#signup-table-body tr");
        expect(rows.length).toBe(2);
        expect(rows[0].cells[0].textContent).toBe("1");
        expect(rows[0].cells[1].textContent).toBe("Tech Thursday");
        expect(rows[1].cells[0].textContent).toBe("2");
        expect(rows[1].cells[4].textContent).toBe("Participant");
    });
});

/**
 * summaryCounts()
 * --- 1. counts Participants, Volunteers, and total sign-ups and updates DOM
 */
describe("summaryCounts", () => {
    test("counts sign-ups by role and updates summary numbers", () => {
        // Arrange
        const records = [
            {
                event: "Tech Thursday",
                name: "Ray Hong",
                email: "rayhong1113@rrc.ca",
                role: "Volunteer"
            },
            {
                event: "Sprint to Innovation",
                name: "Ray Hong",
                email: "rayhong1113@rrc.ca",
                role: "Participant"
            },
            {
                event: "Charity Run",
                name: "Ray Hong",
                email: "rayhong1113@rrc.ca",
                role: "Volunteer"
            }
        ];

        // Act
        const counts = summaryCounts(records);

        // Assert
        expect(counts).toEqual({
            Participant: 1,
            Volunteer: 2,
            total: 3
        });
        expect(document.getElementById("participant-count").textContent).toBe("1");
        expect(document.getElementById("volunteer-count").textContent).toBe("2");
        expect(document.getElementById("total-signups").textContent).toBe("3");
    });
});

/**
 * deleteSignupRecord() & clearAllSignups()
 * --- 1. clicking Delete removes one record, updates localStorage, re-numbers rows, and updates summary
 * --- 2. clearAllSignups removes all records, clears localStorage, empties table, and resets summary
 */
describe("deleteSignupRecord and clearAllSignups", () => {
    test("deletes one row and updates table numbers, localStorage, and summary", () => {
        // Arrange
        const records = [
            {
                event: "Tech Thursday",
                name: "Ray Hong",
                email: "rayhong1113@rrc.ca",
                role: "Volunteer"
            },
            {
                event: "Sprint to Innovation",
                name: "Ray Hong",
                email: "rayhong1113@rrc.ca",
                role: "Participant"
            }
        ];
        renderTable(records);

        // Act
        document.querySelector("#signup-table-body tr button").click();

        // Assert
        const rows = document.querySelectorAll("#signup-table-body tr");
        expect(records.length).toBe(1);
        expect(rows.length).toBe(1);
        expect(rows[0].cells[0].textContent).toBe("1");
        expect(rows[0].cells[1].textContent).toBe("Sprint to Innovation");
        expect(loadSignupData()).toEqual(records);
        expect(document.getElementById("total-signups").textContent).toBe("1");
    });

    test("clearAllSignups clears all records, localStorage, table, and summary when confirmed", () => {
        // Arrange
        window.confirm = jest.fn(() => true);
        const records = [
            {
                event: "Tech Thursday",
                name: "Ray Hong",
                email: "rayhong1113@rrc.ca",
                role: "Volunteer"
            }
        ];
        saveSignupData(records);
        renderTable(records);
        summaryCounts(records);

        // Act
        clearAllSignups(records);

        // Assert
        expect(window.confirm).toHaveBeenCalled();
        expect(records.length).toBe(0);
        expect(loadSignupData()).toEqual([]);
        expect(document.querySelectorAll("#signup-table-body tr").length).toBe(0);
        expect(document.getElementById("total-signups").textContent).toBe("0");
    });
});
