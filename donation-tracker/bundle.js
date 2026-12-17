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

function getToday() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${month}-${day}`;
}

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

function createDonation(formValues) {
    return {
        id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        charityName : formValues.charityName.trim(),
        amount: Number(formValues.amount),
        date: formValues.date,
        comment: (formValues.comment || "").trim(),
    };
}

function showErrors(errors) {
    Object.keys(ERROR_IDS).forEach((field) => {
        const span = document.getElementById(ERROR_IDS[field]);
        span.textContent = errors[field] || "";
    });
}

// Step 1: table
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
function saveDonations() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(donations));
}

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

function deleteDonation(id) {
    const index = donations.findIndex((donation) => donation.id === id);
    if (index === -1) return;
    donations.splice(index, 1);
    saveDonations();
    renderTable();
}

function handleTableClick(event) {
    const button = event.target.closest("button[data-id]");
    if (!button) return;
    deleteDonation(button.dataset.id);
}

// Step 3: summary
function calculateTotal(list) {
    const total = list.reduce((sum, donation) => sum + donation.amount, 0);
    return Math.round(total * 100) / 100; //avoids floating point precision error
}

function renderSummary() {
    const totalElement = document.getElementById("total-amount");
    if (!totalElement) return;
    totalElement.textContent = `$${calculateTotal(donations).toFixed(2)} (CAD)`;
}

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

function initDonationForm() {
    const form = document.getElementById("donation-form");
    if (form) {
        form.addEventListener("submit", handleSubmit);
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
