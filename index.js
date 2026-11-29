module.exports = {
  "plugins": [
    "stylelint-scss",
    "@stylistic/stylelint-plugin",
  ],
  "customSyntax": "postcss-scss",
  "rules": {
    "at-rule-disallowed-list": ["debug"],
    "at-rule-no-unknown": null,
    "at-rule-no-vendor-prefix": true,
    "block-no-empty": true,
    "color-hex-length": "short",
    "color-named": "never",
    "color-no-invalid-hex": true,
    "declaration-property-value-disallowed-list": {
      "border": ["none"],
      "border-top": ["none"],
      "border-right": ["none"],
      "border-bottom": ["none"],
      "border-left": ["none"]
    },
    "function-url-quotes": "always",
    "length-zero-no-unit": true,
    "max-nesting-depth": [
      1,
      {
        "ignoreAtRules": [
          "each",
          "media",
          "supports",
          "include"
        ]
      }
    ],
    "media-feature-name-no-vendor-prefix": true,
    "property-no-unknown": true,
    "property-no-vendor-prefix": true,
    "rule-empty-line-before": [
      "always-multi-line",
      {
        "except": ["first-nested"],
        "ignore": ["after-comment"]
      }
    ],
    "selector-class-pattern": [
      "^[a-z0-9\\-]+$",
      {
        "message":
          "Selector should be written in lowercase with hyphens (selector-class-pattern)"
      }
    ],
    "selector-max-compound-selectors": 3,
    "selector-max-id": 0,
    "selector-no-qualifying-type": true,
    "selector-no-vendor-prefix": true,
    "selector-pseudo-element-colon-notation": "double",
    "selector-pseudo-element-no-unknown": true,
    "shorthand-property-no-redundant-values": true,
    "value-no-vendor-prefix": true,
    "@stylistic/scss/block-opening-brace-space-before": "always",
    "@stylistic/scss/color-hex-case": "lower",
    "@stylistic/scss/declaration-bang-space-after": "never",
    "@stylistic/scss/declaration-bang-space-before": "always",
    "@stylistic/scss/declaration-block-semicolon-newline-after": "always",
    "@stylistic/scss/declaration-block-semicolon-space-before": "never",
    "@stylistic/scss/declaration-block-single-line-max-declarations": 1,
    "@stylistic/scss/declaration-block-trailing-semicolon": "always",
    "@stylistic/scss/declaration-colon-space-after": "always-single-line",
    "@stylistic/scss/declaration-colon-space-before": "never",
    "@stylistic/scss/function-comma-space-after": "always-single-line",
    "@stylistic/scss/function-parentheses-space-inside": "never-single-line",
    "@stylistic/scss/indentation": 2,
    "@stylistic/scss/media-feature-parentheses-space-inside": "never",
    "@stylistic/scss/no-missing-end-of-source-newline": true,
    "@stylistic/scss/number-leading-zero": "always",
    "@stylistic/scss/number-no-trailing-zeros": true,
    "@stylistic/scss/selector-list-comma-newline-after": "always",
    "@stylistic/scss/string-quotes": "single",
    "scss/at-extend-no-missing-placeholder": true,
    "scss/at-function-pattern": "^[a-z]+([a-z0-9-]+[a-z0-9]+)?$",
    "scss/at-import-partial-extension-disallowed-list": ["scss"],
    "scss/at-rule-no-unknown": true,
    "scss/dollar-variable-colon-space-after": "always",
    "scss/dollar-variable-colon-space-before": "never",
    "scss/dollar-variable-pattern": "^[_]?[a-z]+([a-z0-9-]+[a-z0-9]+)?$",
    "scss/load-no-partial-leading-underscore": true,
    "scss/no-global-function-names": true,
    "scss/percent-placeholder-pattern": "^[a-z]+([a-z0-9-]+[a-z0-9]+)?$",
    "scss/selector-no-redundant-nesting-selector": true,
  }
}
