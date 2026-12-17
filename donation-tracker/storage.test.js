const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf-8");
const { donations, STORAGE_KEY, initDonationForm, deleteDonation} = require("./script");

const sample = [
    {id: "1", charityName: "Red Cross", amount: 25, date: "2026-12-01", comment: "First" },
    {id: "2", charityName: "Food Bank", amount: 10.5, date: "2026-12-02", comment: "" },
]

function rows() {
    return document.querySelectorAll("#donation-table-body tr");
}

function getSavedDonations() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
}

// Load the real page markup and start each test with empty data
beforeEach(() => {
    document.body.innerHTML = html;
    localStorage.clear();
    donations.length = 0;
})

describe("integration: table and localStorage", () => {
    test("table updates and data is saved after a donation is submitted", () => {
        initDonationForm();
        document.getElementById("charity-name").value = "Red Cross";
        document.getElementById("donation-amount").value = "25";
        document.getElementById("donation-date").value = "2026-12-01";
        document.getElementById("donor-comment").value = "Hello";

        document
            .getElementById("donation-form")
            .dispatchEvent(new Event("submit", { cancelable: true}));

        expect(rows()).toHaveLength(1);
        expect(rows()[0].textContent).toContain("Red Cross");
        expect(getSavedDonations()).toHaveLength(1);
    });

    test("data saved in localStorage is loaded and displayed on page open", () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sample));

        initDonationForm();

        expect(rows()).toHaveLength(2);
        expect(rows()[0].textContent).toContain("Red Cross");
        expect(rows()[1].textContent).toContain("Food Bank");
        expect(document.getElementById("total-amount").textContent).toBe("$35.50 (CAD)");
    });
})

describe("deleteDonation", () => {
    beforeEach(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sample));
        initDonationForm();
    });

    test("remove the record from localStorage and the table", () => {
        deleteDonation("1");

        expect(rows()).toHaveLength(1);
        expect(rows()[0].textContent).toContain("Food Bank");
        expect(getSavedDonations()).toHaveLength(1);
        expect(getSavedDonations()[0].id).toBe("2");
    });

    test("updates the total amount", () => {
        deleteDonation("1");

        expect(document.getElementById("total-amount").textContent).toBe("$10.50 (CAD)");
    });

    test("clicking a Delete button deletes that row", () => {
        document.querySelector("#donation-table-body button").click();

        expect(rows()).toHaveLength(1);
        expect(getSavedDonations()).toHaveLength(1);
    });
});
