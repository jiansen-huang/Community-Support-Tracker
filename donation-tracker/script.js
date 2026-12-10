// Donation shape: { charityName, amount, date, comment }
// amount is a number, the other fields are strings
const donations = [];

function validateDonation(data) {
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

}

function handleSubmit(event) {

}