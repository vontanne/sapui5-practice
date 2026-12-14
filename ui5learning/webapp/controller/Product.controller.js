sap.ui.define(
  ["ui5learning/controller/BaseController", "sap/m/MessageBox"],
  (BaseController, MessageBox) => {
    "use strict";

    return BaseController.extend("ui5learning.controller.Product", {
      onInit() {
        const router = this.getOwnerComponent().getRouter();
        const productRoute = router.getRoute("RouteProduct");

        productRoute.attachPatternMatched(this._onRouteMatched, this);
      },

      _onRouteMatched(event) {
        const productId = event.getParameter("arguments").productId;

        this.getView().bindElement({
          path: `/Products(${productId})`,
          model: "demoV2",
          parameters: { expand: "Supplier" },
          events: {
            dataRequested: this._onProductRequested.bind(this),
            dataReceived: this._onProductReceived.bind(this)
          }
        });
      },

      _onProductRequested() {
        this.getView().setBusy(true);
      },

      _onProductReceived(event) {
        const product = event.getParameter("data");

        this.getView().setBusy(false);

        if (!product) {
          this._showProductNotFound();
        }
      },

      _showProductNotFound() {
        const router = this.getOwnerComponent().getRouter();
        const resourceBundle = this.getResourceBundle();

        MessageBox.error(resourceBundle.getText("productNotFoundError"), {
          onClose: () => router.navTo("RouteTab", { tabKey: "odataV2" }, true)
        });
      }
    });
  }
);
