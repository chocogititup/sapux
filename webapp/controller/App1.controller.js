sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast, JSONModel) {
    "use strict";
    

    return Controller.extend("demo.first.project1.controller.App1", {
        onInit: function() {
            //initialise and json model
            var oData = {
                buttonText: "Click me"
            }
            var oModel = new JSONModel(oData);
            thiw.getView().setModel(oModel);
        },
        onButtonPress: function () {
            var oModel = this.getView().getModel();
            var sCurrentText = oModel.getProperty("/buttonText");

            if (sCurrentText === "Click Me") {
                oModel.setProperty("/buttonText", "Clicked!");
            } else {
                oModel.setProperty("/buttonText", "Click Me");
            }

            MessageToast.show("Button pressed");
        }
    });
});