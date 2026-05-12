sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], function (Controller, MessageBox) {
    "use strict";

    return Controller.extend("demo.first.project1.controller.App9", {

        onSubmit: function () {

            var oName = this.byId("idName");
            var oSurname = this.byId("idSurname");
            var oMobile = this.byId("idMobile");
            var oEmail = this.byId("idEmail");
            var oAddress = this.byId("idAddress");
            var oGender = this.byId("idGender");
            var oCountry = this.byId("idCountry");

            var name = oName.getValue();
            var surname = oSurname.getValue();
            var mobile = oMobile.getValue();
            var email = oEmail.getValue();
            var address = oAddress.getValue();
            var genderIndex = oGender.getSelectedIndex();
            var country = oCountry.getSelectedKey();

            var isValid = true;

            // Reset Value States
            oName.setValueState("None");
            oSurname.setValueState("None");
            oMobile.setValueState("None");
            oEmail.setValueState("None");
            oAddress.setValueState("None");

            // Name Validation
            if (!name) {
                oName.setValueState("Error");
                oName.setValueStateText("Name is required");
                isValid = false;
            }

            // Surname Validation
            if (!surname) {
                oSurname.setValueState("Error");
                oSurname.setValueStateText("Surname is required");
                isValid = false;
            }

            // Mobile Validation
            var mobilePattern = /^[0-9]{10}$/;




            
            if (!mobile) {
                oMobile.setValueState("Error");
                oMobile.setValueStateText("Mobile number is required");
                isValid = false;
            } else if (!mobilePattern.test(mobile)) {
                oMobile.setValueState("Error");
                oMobile.setValueStateText("Enter valid 10 digit mobile number");
                isValid = false;
            }

            // Email Validation
            var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!email) {
                oEmail.setValueState("Error");
                oEmail.setValueStateText("Email is required");
                isValid = false;
            } else if (!emailPattern.test(email)) {
                oEmail.setValueState("Error");
                oEmail.setValueStateText("Invalid email");
                isValid = false;
            }

            // Address Validation
            if (!address) {
                oAddress.setValueState("Error");
                oAddress.setValueStateText("Address is required");
                isValid = false;
            }

            // Gender Validation
            if (genderIndex === -1) {
                MessageBox.error("Please select gender");
                isValid = false;
            }

            // Country Validation
            if (!country) {
                MessageBox.error("Please select country");
                isValid = false;
            }

            // Final Success
            if (isValid) {

                MessageBox.success(
                    "Form submitted successfully!"
                );

                console.log({
                    Name: name,
                    Surname: surname,
                    Mobile: mobile,
                    Email: email,
                    Address: address,
                    Gender: oGender.getButtons()[genderIndex].getText(),
                    Country: country
                });
            }
        }
    });
});