const { validateDonation, createDonation, calculateTotal} = require("./script");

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
});

describe("createDonation", () => {
    const formValues = {
        charityName: "Red Cross",
        amount: "25.50",
        date: "2026-12-01",
        comment: "Happy to help",
    };

    test("returns the correct donation object for valid input", () => {
        expect(createDonation(formValues)).toEqual({
            id: expect.any(String),
            charityName: "Red Cross",
            amount: 25.5,
            date: "2026-12-01",
            comment: "Happy to help",
        });
    });

    test("converts the amount from a string to a number", () => {
        expect(typeof createDonation(formValues).amount).toBe("number");
    });

    test("trims extra spaces from text fields", () => {
        const result = createDonation({
            ...formValues,
            charityName: "  Red Cross  ",
            comment: "  Thank you  ",
        });
        expect(result.charityName).toBe("Red Cross");
        expect(result.comment).toBe("Thank you");
    });

    test("uses an empty string when the comment is missing", () => {
        const result = createDonation({ ...formValues, comment: undefined });
        expect(result.comment).toBe("");
    });
});

describe("calculateTotal", () => {
    test("returns 0 for an empty list", () => {
        expect(calculateTotal([])).toBe(0);
    });

    test("adds up all donation amounts", () => {
        expect(calculateTotal([{amount: 25}, {amount: 10.5}])).toBe(35.5);
    });

    test("avoids floating point errors", () => {
        expect(calculateTotal([{amount: 0.1}, {amount: 0.2}])).toBe(0.3);
    });
})
