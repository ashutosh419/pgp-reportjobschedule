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

        if (
          oSmartFilterBar instanceof sap.ui.comp.smartfilterbar.SmartFilterBar
        ) {
          // --- 1. Existing Status Filter Logic ---
          let oStatusControl = oSmartFilterBar.getControlByKey("SrStatus");
          if (oStatusControl instanceof sap.m.Select) {
            let sStatusKey = oStatusControl.getSelectedKey();
            if (sStatusKey && sStatusKey !== "ALL") {
              oBindingParams.filters.push(
                new sap.ui.model.Filter("SrStatus", "EQ", sStatusKey),
              );
            }
          }

          // --- 2. NEW: My Completed Actions Logic (ApprFlag) ---
          let oApprFlagControl = oSmartFilterBar.getControlByKey("ApprFlag");
          if (oApprFlagControl instanceof sap.m.Select) {
            let sApprKey = oApprFlagControl.getSelectedKey();

            if (sApprKey === "X") {
              // We filter the ET_HeaderSet based on a flag the backend understands,
              // OR we filter by current user if the property is available.
              // Assuming 'ApprFlag' is a functional property handled by the OData service:
              oBindingParams.filters.push(
                new sap.ui.model.Filter("ApprFlag", "EQ", "X"),
              );
            }
          }
        }
      },
      onSmartTableBeforeExport: function (oEvent) {
        // 1. Create a timestamp (Format: YYYYMMDD_HHMMSS)
        var oDate = new Date();
        var sTimestamp =
          oDate.getFullYear().toString() +
          (oDate.getMonth() + 1).toString().padStart(2, "0") +
          oDate.getDate().toString().padStart(2, "0") +
          "_" +
          oDate.getHours().toString().padStart(2, "0") +
          oDate.getMinutes().toString().padStart(2, "0") +
          oDate.getSeconds().toString().padStart(2, "0");

        // 2. Set the file name with the timestamp
        var oExportSettings = oEvent.getParameter("exportSettings");
        oExportSettings.fileName = "SRReport_JobSchedule_" + sTimestamp;
      },
    });
  },
);
