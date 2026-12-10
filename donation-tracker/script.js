// Donation shape: { charityName, amount, date, comment }
// amount is a number, the other fields are strings
const donations = [];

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
    event.target.reset();
}

function initDonationForm() {
    const form = document.getElementById("donation-form");
    if (form) {
        form.addEventListener("submit", handleSubmit);
    }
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
        handleSubmit,
        initDonationForm,
    };
}