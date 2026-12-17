/*
 * New UI adaptation of the client logic of: Open Swagger.
 *
 * Loaded by the New UI (not by Classic) from this module's newui/manifest.json. The file runs once per
 * process dialog with the process script context in scope (OB, isc, ...). The function keeps the name the
 * Application Dictionary references as the Handler of this manual process, and the New UI calls it as Classic does:
 * handler(params, standardWindow).
 *
 * Classic counterpart: ../js/etapi-swagger.js
 */
OB.ETAPI = OB.ETAPI || {};
OB.ETAPI.swagger = OB.ETAPI.swagger || {};

OB.ETAPI.swagger.openSwagger = function(params, view) {
  // Get the selected record's name from the context
  let name = "";
  if (
    params &&
    params.processOwnerView &&
    params.processOwnerView.viewGrid &&
    typeof params.processOwnerView.viewGrid.getSelectedRecords === "function"
  ) {
    let selected = params.processOwnerView.viewGrid.getSelectedRecords();
    if (selected.length > 0 && selected[0].name) {
      name = selected[0].name;
    }
  }

  // Encode tag for the URL
  let encodedTag = encodeURIComponent(name);

  // New UI: Classic opens the page on its own host, where the browser already holds the Classic session the page
  // needs to read its OpenAPI spec. The New UI is another application, so it asks the platform to open the Classic
  // path (erpHosted), which opens a Classic session first.
  OB.Utilities.Action.executeJSON([
    { openUrl: { url: "web/com.etendoerp.openapi/?tag=" + encodedTag, erpHosted: true } }
  ]);

  if (OB && OB.Utilities && typeof OB.Utilities.showSuccess === "function") {
    OB.Utilities.showSuccess("Swagger UI is opening in a new tab for: " + name);
  }
};
