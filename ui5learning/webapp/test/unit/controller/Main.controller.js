/*global QUnit*/

sap.ui.define(
  [
    "ui5learning/controller/Main.controller",
    "sap/ui/core/mvc/XMLView",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/resource/ResourceModel",
    "sap/base/i18n/ResourceBundle"
  ],
  function (Controller, XMLView, JSONModel, ResourceModel, ResourceBundle) {
    "use strict";

    async function createMainController(books) {
      const view = await XMLView.create({
        definition: '<mvc:View xmlns:mvc="sap.ui.core.mvc" />'
      });
      const bundle = await ResourceBundle.create({
        bundleName: "ui5learning.i18n.i18n",
        supportedLocales: [""],
        fallbackLocale: "",
        async: true
      });
      const booksModel = new JSONModel({ books });
      const models = {
        books: booksModel,
        i18n: new ResourceModel({ bundle })
      };
      const router = {
        getRoute: () => ({ attachPatternMatched() {} })
      };
      const controller = new Controller();

      controller.getView = () => view;
      controller.getOwnerComponent = () => ({
        getModel: (name) => models[name],
        getRouter: () => router
      });

      return { controller, view, booksModel };
    }

    QUnit.module("Main Controller");

    QUnit.test("onInit marks the books as loaded", async function (assert) {
      const { controller, view, booksModel } = await createMainController([
        { Name: "Dune", Genre: "Science Fiction" }
      ]);

      controller.onInit();
      await booksModel.dataLoaded();

      assert.strictEqual(
        view.getModel("view").getProperty("/booksLoaded"),
        true
      );

      view.destroy();
    });

    QUnit.test(
      "onInit builds the genre filter from the books",
      async function (assert) {
        const { controller, view, booksModel } = await createMainController([
          { Name: "Dune", Genre: "Science Fiction" },
          { Name: "Calculus", Genre: "Mathematics" },
          { Name: "Roadside Picnic", Genre: "Science Fiction" },
          { Name: "Untitled", Genre: "" }
        ]);

        controller.onInit();
        await booksModel.dataLoaded();

        assert.deepEqual(view.getModel("view").getProperty("/genres"), [
          { key: "", text: "All Genres" },
          { key: "Mathematics", text: "Mathematics" },
          { key: "Science Fiction", text: "Science Fiction" }
        ]);

        view.destroy();
      }
    );
  }
);
