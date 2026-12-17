(function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
/*
	Event Sign-Up Form Validation
	December 07, 2026
	Ray Hong
 */

/**
 * Handles the submit event of the event sign-up form.
 *
 * @param {Event} e - A reference to the submit event
 * @param {Array<Object>} signupRecords - The temporary storage array for validated records
 * @return {boolean} True if no validation errors; False if the form has validation errors
 */
const validate = (e, signupRecords = []) => {
	//	Prevents the form from navigating away on submit
	e.preventDefault();

	//	Hides all error elements on the page
	hideAllErrors();

	//	Determine if the form has errors
	if (formHasErrors()) {
		return false;
	}

	//	Create and store validated form values in temporary storage and localStorage
	const signupData = createSignupData();
	storeSignupData(signupData, signupRecords);
	saveSignupData(signupRecords);

	renderTable(signupRecords);
	summaryCounts(signupRecords);
	resetFields();

	return true;
};

/**
 * Saves the sign-up records array to localStorage as JSON.
 *
 * @param {Array<Object>} signupRecords - The array of sign-up record objects to persist
 */
const saveSignupData = (signupRecords) => {
	localStorage.setItem("signupRecords", JSON.stringify(signupRecords));
};

/**
 * Loads saved sign-up records from localStorage.
 *
 * @return {Array<Object>} The parsed array of saved sign-up records, or an empty array
 */
const loadSignupData = () => {
	const savedData = localStorage.getItem("signupRecords");
	return savedData ? JSON.parse(savedData) : [];
};

/**
 * Creates a temporary data object from the validated form inputs.
 *
 * @return {Object} An object containing the trimmed event, name, email, and role values
 */
const createSignupData = () => {
	return {
		event: document.getElementById("event").value.trim(),
		name: document.getElementById("name").value.trim(),
		email: document.getElementById("email").value.trim(),
		role: document.getElementById("role").value.trim()
	};
};

/**
 * Stores a validated sign-up data object into the temporary records array.
 *
 * @param {Object} signupData - The validated sign-up record object
 * @param {Array<Object>} signupRecords - The temporary storage array
 * @return {Array<Object>} The updated temporary storage array
 */
const storeSignupData = (signupData, signupRecords) => {
	signupRecords.push(signupData);
	return signupRecords;
};

/**
 * Does all the error checking for the event sign-up form.
 *
 * @return {boolean} True if an error was found; False if no errors were found
 */
const formHasErrors = () => {
	let errorFlag = false;

	//	Displays an error message and focuses the first invalid field
	const showError = (errorId, fieldElement, message, shouldSelect = false) => {
		const errorElement = document.getElementById(errorId);
		errorElement.textContent = message;
		errorElement.classList.add("error-visible");

		//	Determine if this is the first error
		if (!errorFlag) {
			fieldElement.focus();
			if (shouldSelect) {
				fieldElement.select();
			}
		}

		//	Raise the error flag indicating an error
		errorFlag = true;
	};

	const requiredTextFields = [
		{ id: "event", message: "Please enter an event name." },
		{ id: "name", message: "Please enter your name." },
		{ id: "email", message: "Please enter your email address." }
	];

	//	Loop through the required text fields and check that the user entered a value
	for (const field of requiredTextFields) {
		const textField = document.getElementById(field.id);

		if (!formFieldHasInput(textField)) {
			showError(field.id + "Error", textField, field.message);
		}
	}

	//	Validate the email format
	const emailField = document.getElementById("email");
	if (formFieldHasInput(emailField) && !isValidEmail(emailField)) {
		showError("emailError", emailField, "Please enter a valid email address.", true);
	}

	//	Validate the role dropdown selection
	const roleSelect = document.getElementById("role");
	if (!isSelected(roleSelect)) {
		showError("roleError", roleSelect, "Please select a role.");
	}

	return errorFlag;
};

/**
 * Determines if a text field element has input.
 *
 * @param {HTMLElement} fieldElement - A text field input element object
 * @return {boolean} True if the field contains input; False if nothing entered
 */
const formFieldHasInput = (fieldElement) => {
	if (!fieldElement || fieldElement.value == null || fieldElement.value.trim() === "") {
		return false;
	}

	return true;
};

/**
 * Validates an email input element using a regular expression.
 *
 * @param {HTMLInputElement} emailElement - An email input element object
 * @return {boolean} True if the email format is valid; False otherwise
 */
const isValidEmail = (emailElement) => {
	return isValidRegex(emailElement, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
};

/**
 * Validates an input element's value against a regular expression pattern.
 *
 * @param {HTMLInputElement} inputElement - The input element to validate
 * @param {RegExp} pattern - The regular expression pattern to test
 * @return {boolean} True if the value matches the pattern; False otherwise
 */
const isValidRegex = (inputElement, pattern) => {
	const regex = new RegExp(pattern);
	return regex.test(inputElement.value.trim());
};

/**
 * Determines if a dropdown select element has a non-default option selected.
 *
 * @param {HTMLSelectElement} selectElement - A select element object
 * @return {boolean} True if an option is selected; False if left at default
 */
const isSelected = (selectElement) => {
	return formFieldHasInput(selectElement);
};

/**
 * Resets (hides) all of the error messages on the page.
 */
const hideAllErrors = () => {
	const errorFields = document.getElementsByClassName("error-message");

	for (const field of errorFields) {
		field.classList.remove("error-visible");
	}
};

/**
 * Resets the form inputs and hides error messages.
 */
const resetFields = () => {
	document.getElementById("event-signup-form").reset();
	hideAllErrors();
	document.getElementById("event").focus();
};

/**
 * Creates table elements using DOM methods and adds a validated
 * sign-up record with its row number and delete button to the table.
 *
 * @param {Object} signupData - The sign-up record object to render
 * @param {number} rowNumber - The 1-based row number to display
 * @param {Array<Object>} signupRecords - The array of sign-up records
 */
const displayData = (signupData, rowNumber, signupRecords = []) => {
	const tbody = document.getElementById("signup-table-body");

	const rowValues = [
		rowNumber,
		signupData.event,
		signupData.name,
		signupData.email,
		signupData.role
	];

	//	Build the row and its tds
	const newTr = document.createElement("tr");

	for (const value of rowValues) {
		const newTd = document.createElement("td");
		newTd.textContent = value;
		newTr.appendChild(newTd);
	}

	//	Build the Delete button cell
	const actionTd = document.createElement("td");
	const deleteBtn = document.createElement("button");
	deleteBtn.type = "button";
	deleteBtn.textContent = "Delete";
	deleteBtn.classList.add("button-secondary");
	deleteBtn.addEventListener("click", () => {
		deleteSignupRecord(rowNumber - 1, signupRecords);
	});
	actionTd.appendChild(deleteBtn);
	newTr.appendChild(actionTd);

	//	Append the new tr to the tbody
	tbody.appendChild(newTr);
};

/**
 * Clears and re-renders all sign-up rows in the table with sequential row numbers.
 *
 * @param {Array<Object>} signupRecords - The array of sign-up record objects
 */
const renderTable = (signupRecords) => {
	const tbody = document.getElementById("signup-table-body");
	while (tbody.firstChild) {
		tbody.removeChild(tbody.firstChild);
	}

	for (let i = 0; i < signupRecords.length; i++) {
		displayData(signupRecords[i], i + 1, signupRecords);
	}
};

/**
 * Deletes a single sign-up record by index and updates localStorage, table, and summary.
 *
 * @param {number} index - The index of the record to delete
 * @param {Array<Object>} signupRecords - The array of sign-up record objects
 */
const deleteSignupRecord = (index, signupRecords) => {
	signupRecords.splice(index, 1);
	saveSignupData(signupRecords);
	renderTable(signupRecords);
	summaryCounts(signupRecords);
};

/**
 * Prompts for confirmation and clears all sign-up records from memory,
 * localStorage, table, and summary.
 *
 * @param {Array<Object>} signupRecords - The array of sign-up record objects
 */
const clearAllSignups = (signupRecords) => {
	if (signupRecords.length > 0 && confirm("Are you sure you want to clear all sign-up records?")) {
		signupRecords.length = 0;
		localStorage.removeItem("signupRecords");
		renderTable(signupRecords);
		summaryCounts(signupRecords);
	}
};

const summaryCounts = (signupRecords) => {
	const roleCounts = {
		Participant: 0,
		Volunteer: 0,
		total: signupRecords.length
	};
	for (const record of signupRecords) {
		if (record.role === "Participant") {
			roleCounts.Participant++;
		} else if (record.role === "Volunteer") {
			roleCounts.Volunteer++;
		}
	}
	document.getElementById("participant-count").textContent = roleCounts.Participant;
	document.getElementById("volunteer-count").textContent = roleCounts.Volunteer;
	document.getElementById("total-signups").textContent = roleCounts.total;
	return roleCounts;
};

/**
 * Initializes the event sign-up form, loads saved records from localStorage,
 * and attaches event listeners.
 */
const init = () => {
	const signupRecords = loadSignupData();
	hideAllErrors();
	renderTable(signupRecords);
	summaryCounts(signupRecords);

	const form = document.getElementById("event-signup-form");
	form.reset();
	form.addEventListener("submit", (e) => validate(e, signupRecords));

	document.getElementById("clearbutton").addEventListener("click", resetFields);
	document.getElementById("clear-all-button").addEventListener("click", () => clearAllSignups(signupRecords));
};

if (typeof window !== "undefined") {
	window.onload = init;
}

// Allows the methods to be accessed by a node module
module.exports = {
	validate,
	createSignupData,
	storeSignupData,
	saveSignupData,
	loadSignupData,
	formHasErrors,
	formFieldHasInput,
	isValidEmail,
	isValidRegex,
	isSelected,
	hideAllErrors,
	resetFields,
	displayData,
	renderTable,
	deleteSignupRecord,
	clearAllSignups,
	summaryCounts,
	init
};

},{}]},{},[1]);
