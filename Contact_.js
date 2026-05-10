import Dob from "./dob.js";

export default class Contact {
    constructor(email, phone, zip, dob) {
        this.email = email;
        this.phone = phone;
        this.zip = zip;
        this.dob = dob;
    }
}