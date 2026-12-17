const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf-8");
const { donations, STORAGE_LEY, initDonationForm, deleteDonation} = require("./script");

const sample = [
    {id: "1", charityName: "Red Cross", amount: 25, date: "2026-12-01", comment: "First" },
    {id: "2", charityName: "Food Bank", amount: 10.5, date: "2026-12-02", comment: "" },
]