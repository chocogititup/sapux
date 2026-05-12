sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], function (Controller, MessageToast) {
  "use strict";

  return Controller.extend("demo.first.project1.controller.App", {
      onDisplay: function () {
        //Read Values
        var sName = this.byId("empName").getValue();
        var sId = this.byId("empId").getValue();

        // VAlidation
        if (!sName || !sId) {
          MessageToast.show("Please enter all details");
          return;

        }
        //Create message
        var sOutput = "Employee Name:" + sName + " | Employee ID: " + sId;

        //Display Output
        this.byId("resultText").setText(sOutput);

        //Toast message
        MessageToast.show("Data Displayed Successfully");
      }
  });
});