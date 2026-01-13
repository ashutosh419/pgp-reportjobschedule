sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/comp/smartfilterbar/SmartFilterBar",
    "sap/m/Select",
  ],
  (Controller, SmartFilterBar, Select) => {
    "use strict";

    return Controller.extend("reportjobschedule.controller.List", {
      onInit() {},
      onBeforeRebindTable: function (oEvent) {
        let oBindingParams = oEvent.getParameter("bindingParams");
        oBindingParams.parameters = oBindingParams.parameters || {};

        let oSmartTable = oEvent.getSource();
        let oSmartFilterBar = this.byId(oSmartTable.getSmartFilterId());
        if (oSmartFilterBar instanceof SmartFilterBar) {
          let oCustomControl2 = oSmartFilterBar.getControlByKey("SrStatus");
          if (oCustomControl2 instanceof Select) {
            switch (oCustomControl2.getSelectedKey()) {
              case "PENDING":
                oBindingParams.filters.push(
                  new Filter("SrStatus", "EQ", "PENDING")
                );
                break;
              case "REJECTED":
                oBindingParams.filters.push(
                  new Filter("SrStatus", "EQ", "REJECTED")
                );
                break;
              case "COMPLETED":
                oBindingParams.filters.push(
                  new Filter("SrStatus", "EQ", "COMPLETED")
                );
                break;
              default:
                break;
            }
          }
        }
      },
    });
  }
);
