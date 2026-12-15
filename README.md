# UI5 Learning

**UI5 Learning** is a practice app from an SAPUI5 course. It has three tabs: books from a JSON model, and products from an OData V2 and an OData V4 service.

Books can be added, deleted, renamed in place and filtered by title and genre. Products can be created, edited and deleted on both OData tabs. The OData V2 tab also filters products by name, sorts them by column and opens a product page with supplier details.

## Built with

SAPUI5 · OData V2 · OData V4 · SAP Fiori tools

## Run

Requires Node.js and npm.

```bash
cd ui5learning
npm install
npm start
```

The app opens at `http://localhost:8080/test/flp.html#app-preview` with sample data from a mock server.

## Test

```bash
npm run unit-test
npm run int-test
```
