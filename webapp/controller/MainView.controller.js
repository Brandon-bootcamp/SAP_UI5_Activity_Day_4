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
        var oTextBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
        var sMsg = oTextBundle.getText("msgAddItm")
        this.fnDisplayMsg(sMsg);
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

    onPressCheckout: function (){
        var oInputFNameValue = this.getView().byId("input_fname").getValue();
        var oInputLNameValue = this.getView().byId("input_lname").getValue();

        // Check if first name is blank
        if (oInputFNameValue === "" && oInputLNameValue === ""){
        var oTextBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
        var sMsg = oTextBundle.getText("msgChOut")
            MessageToast.show(sMsg);
        }
    }
    });

});