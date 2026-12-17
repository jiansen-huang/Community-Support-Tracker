const fs = require("fs");
const path = require("path");
const { donations, initDonationForm } = require("./script");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");

beforeEach(() => {
    document.body.innerHTML = html;
    localStorage.clear();
    donations.length = 0;
    initDonationForm();
});

test("submitting valid data adds a donation to the temporary data object", () => {
    // 1. Fill in the form
    document.getElementById("charity-name").value = "Red Cross";
    document.getElementById("donation-amount").value = "25";
    document.getElementById("donation-date").value = "2026-12-01";
    document.getElementById("donor-comment").value = "Happy to help";

    // 2. Submit the form
    const form = document.getElementById("donation-form");
    form.dispatchEvent(new Event("submit", { cancelable: true }));

    // 3. Check the result
    expect(donations).toHaveLength(1);
    expect(donations[0].charityName).toBe("Red Cross");
    expect(donations[0].amount).toBe(25);
});

test("submitting an empty form shows error messages", () => {
    // 1. Submit without filling anything
    const form = document.getElementById("donation-form");
    form.dispatchEvent(new Event("submit", { cancelable: true }));

    // 2. Check that the error messages appear
    expect(document.getElementById("charity-name-error").textContent).not.toBe("");
    expect(document.getElementById("donation-amount-error").textContent).not.toBe("");
    expect(document.getElementById("donation-date-error").textContent).not.toBe("");
});