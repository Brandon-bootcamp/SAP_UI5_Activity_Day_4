sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
],

/**
* @param {typeof sap.ui.core.mvc.Controller} Controller
*/

(Controller,MessageToast) => {
    "use strict";

    return Controller.extend("com.training.exer1delacruz.controller.MainView", {
        onInit() {
        },

        onAddItem: function (){
            // var oTextBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
            // var sMsg = oTextBundle.getText("msgAddItm")
            // this.fnDisplayMsg(sMsg);

            if (!this.oDialog) {
                this.oDialog = this.loadFragment({
                    name: "com.training.exer1delacruz.fragment.ProductDialog"
                });
            }        
            this.oDialog.then(function (oDialog) {
                oDialog.open();
            });            
        },
        
        fnDisplayMsg: function (sMsg){
            MessageToast.show(sMsg);
            },

        onChangeMOP: function (oEvent) {
            var sSelectedKey  = oEvent.getParameter("selectedItem").getProperty("key");
            var sSelectedText = oEvent.getParameter("selectedItem").getProperty("text");
            var oMobileLabel = this.getView().byId("idLblPhone");
            var oMobileInput = this.getView().byId("idInputPhone");
            var oLblCredeets = this.getView().byId("idCredeets");
            var oInpCredeets = this.getView().byId("lblCredeets");

            if (sSelectedKey === "GCASH"){
                // show the mobile field
                oMobileLabel.setVisible(true);
                oMobileInput.setVisible(true);
                oLblCredeets.setVisible(false);
                oInpCredeets.setVisible(false);
            } else if (sSelectedKey === "CC") {
                oMobileLabel.setVisible(false);
                oMobileInput.setVisible(false);
                oLblCredeets.setVisible(true);
                oInpCredeets.setVisible(true);
            } else {
                oMobileLabel.setVisible(false);
                oMobileInput.setVisible(false);
                oLblCredeets.setVisible(false);
                oInpCredeets.setVisible(false);                         
            }
            // show selected Mode of payment
            MessageToast.show(sSelectedText);
        },

        onPressCheckout: function () {
            var oInputFName = this.getView().byId("input_fname");
            var oInputLName = this.getView().byId("input_lname");
            var oInputFNameValue = oInputFName.getValue();
            var oInputLNameValue = oInputLName.getValue();
            var oRouter = this.getOwnerComponent().getRouter();

            // Check if first name and last name is blank
            if (oInputFNameValue === "" || oInputLNameValue === "") {
                // set value state to Error
                oInputFName.setValueState("Error");
                oInputLName.setValueState("Error");
            } else {
                oInputFName.setValueState("None");
                oInputLName.setValueState("None");

                //Navigate to review page passing first
                oRouter.navTo("RouteReviewPage", {
                    firstName: oInputFNameValue
                });
            }
        },
        
        onCloseDialog: function () {
            this.getView().byId("idProductDialog").close();
        },
    });
});