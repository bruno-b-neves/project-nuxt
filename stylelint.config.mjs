/** @type {import('stylelint').Config} */
export default {
  extends: [
    "stylelint-config-standard-scss",
    "stylelint-config-recommended-scss"
  ],
  plugins: ["stylelint-scss", "stylelint-order"],
  customSyntax: "postcss-scss",
  ignoreFiles: ["**/node_modules/**", "public/**"],
  rules: {
    "at-rule-no-unknown": null,
    "scss/at-rule-no-unknown": true,
    "selector-class-pattern": null,
    "order/properties-alphabetical-order": null
  }
};