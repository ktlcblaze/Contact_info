"use strict";

export default class Dob extends Date {
    constructor(value) {
        super(value + "T00:00:00");

        if (this.toString() === "Invalid Date") {
            throw new Error("Please enter a valid DOB.");
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (this >= today) {
            throw new Error("DOB must be in the past.");
        }
    }

    getFormattedDate() {
        return this.toDateString();
    }

    getStorageDate() {
        return this.toISOString().split("T")[0];
    }
}