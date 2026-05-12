sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/ValueState"
], function (Controller, JSONModel, ValueState) {
    "use strict";

    return Controller.extend("ddemo.first.project1.controller.App6", {

        onInit: function () {
            var oModel = new JSONModel({
                email: "",
                number:"",
            });
            this.getView().setModel(oModel);
        },

        onLiveChange: function (oEvent) {
            var sValue = (oEvent.getParameter("value") || "").trim();
            var oInput = this.byId("emailInput");
            var bValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sValue);

            if (!sValue) {
                oInput.setValueState(ValueState.None);
                oInput.setValueStateText("");
            } else if (bValid) {
                oInput.setValueState(ValueState.Success);
                oInput.setValueStateText("Valid email");
            } else {
                oInput.setValueState(ValueState.Error);
                oInput.setValueStateText("Enter email like abc@xyz.com");
            }
        },
        

        onLiveChangeNumber: function (oEvent) {
            var sValue = oEvent.getParameter("value") || "";
            var oInput = this.byId("numberInput");

            // allow only digits
            var bValid = /^\d*$/.test(sValue);

            if (!sValue) {
                oInput.setValueState(ValueState.None);
                oInput.setValueStateText("");
            } else if (bValid) {
                oInput.setValueState(ValueState.Success);
                oInput.setValueStateText("Valid number");
            } else {
                oInput.setValueState(ValueState.Error);
                oInput.setValueStateText("Only numbers allowed");
            }
        }


    });
});