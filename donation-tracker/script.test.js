const { validateDonation, createDonation} = require("./script");

describe("validateDonation", () => {
    const today = "2026-12-10";
    const validData = {
        charityName: "Red Cross",
        amount: "25",
        date: "2026-12-01",
        comment: "",
    }

    test("returns no errors for valid data", () => {
        expect(validateDonation(validData, today)).toEqual({});
    });
});

describe("required fields", () => {
    test("flags an empty charity name", () => {
        const errors = validateDonation({ ...validData, charityName: "" }, today);
        expect(errors.charityName).toBeDefined();
        expect(errors.amount).toBeUndefined();
    });

    test("flags a charity name with only spaces", () => {
        const errors = validateDonation({ ...validData, charityName: "   " }, today);
        expect(errors.charityName).toBeDefined();
    });

    test("flags an empty amount", () => {
        const errors = validateDonation({ ...validData, amount: "" }, today);
        expect(errors.amount).toBeDefined();
    });

    test("flags an empty date", () => {
        const errors = validateDonation({ ...validData, date: "" }, today);
        expect(errors.date).toBeDefined();
    });
});

describe("amount", () => {
    test("flags a non-numeric amount", () => {
        const errors = validateDonation({ ...validData, amount: "abc" }, today);
        expect(errors.amount).toBeDefined();
    });

    test("flags a negative amount", () => {
        const errors = validateDonation({ ...validData, amount: "-5" }, today);
        expect(errors.amount).toBeDefined();
    });

    test("flags an amount of zero", () => {
        const errors = validateDonation({ ...validData, amount: "0" }, today);
        expect(errors.amount).toBeDefined();
    });
});

describe("date", () => {
    test("flags a future date", () => {
        const errors = validateDonation({ ...validData, date: "2026-12-11" }, today);
        expect(errors.date).toBeDefined();
    });

    test("accepts today's date", () => {
        const errors = validateDonation({ ...validData, date: "2026-12-10" }, today);
        expect(errors.date).toBeUndefined();
    });
});