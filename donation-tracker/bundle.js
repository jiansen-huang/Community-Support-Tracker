(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
// Donation shape: { charityName, amount, date, comment }
// amount is a number, the other fields are strings
const donations = [];
const STORAGE_KEY = "donations";

const ERROR_IDS = {
    charityName: "charity-name-error",
    amount: "donation-amount-error",
    date: "donation-date-error",
};

/**
 * Returns today's date in the user's local time zone.
 * @returns {string} Date formatted as YYYY-MM-DD.
 */
function getToday() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${month}-${day}`;
}

/**
 * Checks the donation form values and collect error messages.
 * @param {Object} data - Raw form values.
 * @param {string} [today = getToday()] - Latest allowed date. 
 * @returns {string} One message per invalid field
 */
function validateDonation(data, today = getToday()) {
    const errors = {};

    if (!data.charityName || data.charityName.trim() === "") {
        errors.charityName = "Please enter the charity name.";
    }

    const amountText = String(data.amount ?? "").trim();
    if (amountText === "") {
        errors.amount = "Please enter the donation amount.";
    } else if (!Number.isFinite(Number(amountText))) {
        errors.amount = "Donation amount must be a number.";
    } else if (Number(amountText) <= 0) {
        errors.amount = "Donation amount must be greater than 0.";
    }

    if (!data.date || data.date.trim() === "") {
        errors.date = "Please choose the date of the donation.";
    } else if (data.date > today) {
        errors.date = "The donation date cannot be in the future.";
    }

    return errors;
}

/**
 * Builds a donation record from validated form values.
 * @param {Object} formValues - Values that already passed validateDonation.
 * @returns {Donation} A new record with a generated id.
 */
function createDonation(formValues) {
    return {
        id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        charityName : formValues.charityName.trim(),
        amount: Number(formValues.amount),
        date: formValues.date,
        comment: (formValues.comment || "").trim(),
    };
}

/**
 * Writes each error message into its matching element and clears the others.
 * @param {Object} errors - Results of validateDonation.
 * @returns {void}
 */
function showErrors(errors) {
    Object.keys(ERROR_IDS).forEach((field) => {
        const span = document.getElementById(ERROR_IDS[field]);
        span.textContent = errors[field] || "";
    });
}

// Step 1: table
/**
 * Rebuilds the donation table from the donations array, then updates the total.
 * Shows the empty message instead of the table when there are no donations.
 * @returns {void}
 */
function renderTable() {
    const tbody = document.getElementById("donation-table-body");
    const table = document.getElementById("donation-table");
    const emptyMessage = document.getElementById("empty-message");
    if (!tbody || !table || !emptyMessage) return;

    tbody.innerHTML = "";

    donations.forEach((donation) => {
        const row = document.createElement("tr");

        const values = [
            donation.charityName,
            `$${donation.amount.toFixed(2)} (CAD)`,
            donation.date,
            donation.comment,
        ];
        values.forEach((value) => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.id = donation.id;
        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        tbody.appendChild(row);
    });

    const hasRows = donations.length > 0;
    table.hidden = !hasRows;
    emptyMessage.hidden = hasRows;
    renderSummary();
}

// Step 2: persistence
/**
 * Saves the donations array to localStorage as JSON.
 * @returns {void}
 */
function saveDonations() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(donations));
}

/**
 * Replaces the contents of the donations array with the data in localStorage.
 * Missing or unparseable data leaves the array empty.
 * @returns {void}
 */
function loadDonations() {
    donations.length = 0;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) donations.push(...parsed);
    } catch (error) {
        // corrupted data: start with an empty list
    }
}

/**
 * Removes one donation, saves the list and re-renders.
 * @param {string} id - Id of the donation to remove.
 * @returns {void}
 */
function deleteDonation(id) {
    const index = donations.findIndex((donation) => donation.id === id);
    if (index === -1) return;
    donations.splice(index, 1);
    saveDonations();
    renderTable();
}

/**
 * Handles clicks on the table body.
 * @param {MouseEvent} event 
 * @returns {void}
 */
function handleTableClick(event) {
    const button = event.target.closest("button[data-id]");
    if (!button) return;
    deleteDonation(button.dataset.id);
}

// Step 3: summary
/**
 * Adds up donation amounts, rounded to two decimal places.
 * @param {Donation[]} list 
 * @returns {number} Total in CAD.
 */
function calculateTotal(list) {
    const total = list.reduce((sum, donation) => sum + donation.amount, 0);
    return Math.round(total * 100) / 100; //avoids floating point precision error
}

/**
 * Displays the total of all donations.
 * @returns {void}
 */
function renderSummary() {
    const totalElement = document.getElementById("total-amount");
    if (!totalElement) return;
    totalElement.textContent = `$${calculateTotal(donations).toFixed(2)} (CAD)`;
}

/**
 * Handles form submission: validate, then save, re-render and reset the form.
 * @param {SubmitEvent} event 
 * @returns {void}
 */
function handleSubmit(event) {
    event.preventDefault();

    const formValues = {
        charityName: document.getElementById("charity-name").value,
        amount: document.getElementById("donation-amount").value,
        date: document.getElementById("donation-date").value,
        comment: document.getElementById("donor-comment").value,
    };

    const errors = validateDonation(formValues);
    showErrors(errors);

    if (Object.keys(errors).length > 0) {
        return;
    }

    donations.push(createDonation(formValues));
    saveDonations();
    renderTable();
    event.target.reset();
}

/**
 * Attaches event listeners, loads saved donations and draws the page.
 * 
 * @returns {void}
 */
function initDonationForm() {
    const form = document.getElementById("donation-form");
    if (form) {
        form.addEventListener("submit", handleSubmit);

        // Clear a field's error as soon as the user edits that field
        const fieldByInputId = {
            "charity-name": "charityName",
            "donation-amount": "amount",
            "donation-date": "date",
        }
        form.addEventListener("input", (event) => {
            const field = fieldByInputId[event.target.id];
            if (field) {
                document.getElementById(ERROR_IDS[field]).textContent = "";
            }
        });
    }

    const tbody = document.getElementById("donation-table-body");
    if (tbody) {
        tbody.addEventListener("click", handleTableClick);
    }

    loadDonations();
    renderTable();
}

if (typeof document != "undefined") {
    initDonationForm();
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        donations,
        STORAGE_KEY,
        validateDonation,
        createDonation,
        showErrors,
        renderTable,
        saveDonations,
        loadDonations,
        deleteDonation,
        handleTableClick,
        calculateTotal,
        renderSummary,
        handleSubmit,
        initDonationForm,
    };
}
},{}]},{},[1]);
