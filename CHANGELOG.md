# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

## [14.0.0]
Full list of changes can be [viewed here](https://github.com/bjankord/stylelint-config-sass-guidelines/compare/v13.0.0...v14.0.0)
### Changed
- Bumped stylelint from 17.1.0 to 18.0.0
- Bumped @stylistic/stylelint-plugin from 5.0.1 to 6.0.1
- Bumped stylelint-scss from 7.0.0 to 7.5.0
- Switched all stylistic rules from `@stylistic/*` to the SCSS-aware `@stylistic/scss/*` variants provided by @stylistic/stylelint-plugin v6. If you override any of these rules in your own config, update the rule names (e.g. `@stylistic/indentation` → `@stylistic/scss/indentation`); otherwise your override will enable a second rule instead of replacing this config's setting.
  - `@stylistic/scss/block-opening-brace-space-before`
  - `@stylistic/scss/color-hex-case`
  - `@stylistic/scss/declaration-bang-space-after`
  - `@stylistic/scss/declaration-bang-space-before`
  - `@stylistic/scss/declaration-block-semicolon-newline-after`
  - `@stylistic/scss/declaration-block-semicolon-space-before`
  - `@stylistic/scss/declaration-block-trailing-semicolon`
  - `@stylistic/scss/declaration-colon-space-after`
  - `@stylistic/scss/declaration-colon-space-before`
  - `@stylistic/scss/function-comma-space-after`
  - `@stylistic/scss/function-parentheses-space-inside`
  - `@stylistic/scss/indentation`
  - `@stylistic/scss/media-feature-parentheses-space-inside`
  - `@stylistic/scss/no-missing-end-of-source-newline`
  - `@stylistic/scss/number-leading-zero`
  - `@stylistic/scss/number-no-trailing-zeros`
  - `@stylistic/scss/selector-list-comma-newline-after`
  - `@stylistic/scss/string-quotes`
- Replaced `declaration-block-single-line-max-declarations` (removed from stylelint core in v18) with `@stylistic/scss/declaration-block-single-line-max-declarations`. The setting is unchanged (`1`).
- Updated tests for the reworded lint messages in stylelint 18 (e.g. `Unexpected empty block` → `Empty block`). Lint behavior is unchanged.
- Updated README rule list with the new rule names and links to the [stylelint-stylistic docs](https://stylelint-stylistic.github.io/).

## [13.0.0]
Full list of changes can be [viewed here](https://github.com/bjankord/stylelint-config-sass-guidelines/compare/v12.1.0...v13.0.0)
### Changed
- Bumped stylelint from 16.9.0 to 17.1.0
- Bumped stylelint-scss from 6.6.0 to 7.0.0
- Bumped @stylistic/stylelint-plugin from 3.0.1 to 5.0.1
- Updated minimum node version to 20.19.0
- Updated "@stylistic/function-parentheses-space-inside": "never" to "@stylistic/function-parentheses-space-inside": "never-single-line" for better support with prettier

## [12.1.0]
Full list of changes can be [viewed here](https://github.com/bjankord/stylelint-config-sass-guidelines/compare/v12.0.0...v12.1.0)
### Changed
- Bumped @stylistic/stylelint-plugin from 2.1.2 to 3.0.1
- Bumped stylelint from 16.6.1 to 16.9.0
- Bumped postcss from 8.4.39 to 8.4.45
- Bumped stylelint-scss from 6.4.1 to 6.6.0

## [12.0.0]
Full list of changes can be [viewed here](https://github.com/bjankord/stylelint-config-sass-guidelines/compare/v11.1.0...v12.0.0)
### Added
- Added the following stylistic rules back that were removed in v10 thanks to the [@stylistic/stylelint-plugin](https://github.com/stylelint-stylistic/stylelint-stylistic/tree/main)
  - `@stylistic/block-opening-brace-space-before`
  - `@stylistic/color-hex-case`
  - `@stylistic/declaration-bang-space-after`
  - `@stylistic/declaration-bang-space-before`
  - `@stylistic/declaration-block-semicolon-newline-after`
  - `@stylistic/declaration-block-semicolon-space-before`
  - `@stylistic/declaration-block-trailing-semicolon`
  - `@stylistic/declaration-colon-space-after`
  - `@stylistic/declaration-colon-space-before`
  - `@stylistic/function-comma-space-after`
  - `@stylistic/function-parentheses-space-inside`
  - `@stylistic/indentation`
  - `@stylistic/media-feature-parentheses-space-inside`
  - `@stylistic/no-missing-end-of-source-newline`
  - `@stylistic/number-leading-zero`
  - `@stylistic/number-no-trailing-zeros`
  - `@stylistic/selector-list-comma-newline-after`
  - `@stylistic/string-quotes`

## [11.1.0]
Full list of changes can be [viewed here](https://github.com/bjankord/stylelint-config-sass-guidelines/compare/v11.0.0...v11.1.0)
### Changed
- Replaced deprecated `scss/at-import-partial-extension-blacklist` with `scss/at-import-partial-extension-disallowed-list` rule. [PR](https://github.com/bjankord/stylelint-config-sass-guidelines/pull/317)
- Modernized unit test to use node:test. [PR](https://github.com/bjankord/stylelint-config-sass-guidelines/pull/318)
- Minor dependency updates

## [11.0.0]
### Changed
- Updated package to be compatible with stylelint v16
- Replaced deprecated `"scss/at-import-no-partial-leading-underscore": true` rule with new `"scss/load-no-partial-leading-underscore": true` rule

### Removed
- Removed Node.js less than 18.12.0 support

## [10.0.0]
### Changed
- Updated package to be compatible with stylelint v15

### Added
- Added node 18 to automated test matrix
- Added scss/no-global-function-names rule. Resolves [#268](https://github.com/bjankord/stylelint-config-sass-guidelines/issues/268)

### Removed
- Dropped official support for Node 12
- Removed node 12 from automated test matrix
- Removed stylelint-order plugin. Resolves [#214](https://github.com/bjankord/stylelint-config-sass-guidelines/issues/214) and [#231](https://github.com/bjankord/stylelint-config-sass-guidelines/issues/231)
- Removed tests for deprecated stylelint rules
- Removed deprecated stylelint rules
  - "block-opening-brace-space-before": "always"
  - "color-hex-case": "lower"
  - "declaration-bang-space-after": "never"
  - "declaration-bang-space-before": "always"
  - "declaration-block-semicolon-newline-after": "always"
  - "declaration-block-semicolon-space-before": "never"
  - "declaration-block-trailing-semicolon": "always"
  - "declaration-colon-space-after": "always-single-line"
  - "declaration-colon-space-before": "never"
  - "function-comma-space-after": "always-single-line"
  - "function-parentheses-space-inside": "never"
  - "indentation": 2
  -  "media-feature-parentheses-space-inside": "never"
  - "no-missing-end-of-source-newline": true
  - "number-leading-zero": "always"
  - "number-no-trailing-zeros": true
  - "selector-list-comma-newline-after": "always"
  - "string-quotes": "single"
- Removed scss/at-mixin-pattern rule. Resolves [#181](https://github.com/bjankord/stylelint-config-sass-guidelines/issues/181) and [#191](https://github.com/bjankord/stylelint-config-sass-guidelines/issues/191)

## [9.0.1]
### Changed
- Add postcss ^8.3.3 as a peerDependency. Mitigates https://github.com/bjankord/stylelint-config-sass-guidelines/issues/203

## [9.0.0]
### Changed
- Updated repo to be compatible with stylelint v14. Updated stylelint peerDependency range from `^13.0.0` to `^14.0.0` [PR](https://github.com/bjankord/stylelint-config-sass-guidelines/pull/197)
- Renamed tests files extension from `.js`to `.spec.js`
- Moved manually tested passing and failing SCSS examples into `__tests__/manual-test-cases`

### Added
- Added node 16 to automated test matrix

### Removed
- Dropped official support for Node 10 [PR](https://github.com/bjankord/stylelint-config-sass-guidelines/pull/197)
- Removed node 10 from automated test matrix [PR](https://github.com/bjankord/stylelint-config-sass-guidelines/pull/198)
- Removed babel as a dev dependency, resolves issue with security vuln in glob-parent CVE-2020-28469
- Removed `src/.stylelint.json`

## [8.0.0]
### Added
- Set node engine minimum to version 10.0.0
- Added node 14 to automated test matrix

### Removed
- Dropped official support for Node 8
- Removed node 8 from automated test matrix

## [7.1.0]
### Changed
- Add dependabot integration to help with keeping dependencies up to date and secure
- Bumped up `stylelint` peer/dev dependency to v13.7.0

### Fixed
- Replaced deprecated `at-rule-blacklist` rule with `at-rule-disallowed-list` rule
- Replaced deprecated `declaration-property-value-blacklist` rule with `declaration-property-value-disallowed-list` rule

### Removed
- Removed unused scss-lint files, these were only used to generate lint errors for comparison with stylelint and did not play a functional role in how this stylelint config worked
  - Removed unused Gemfile
  - Removed unused Gemfile.lock
  - Removed src/.scss-lint.yml

## [7.0.0]
### Changed
- Updated stylelint peerDependency range from `^10.0.1 || ^11.0.0 || ^12.0.0` to `^13.0.0`

**Node.js v10 or newer** is required. That's because stylelint v13 itself [doesn't support Node.js versions below 10](https://github.com/stylelint/stylelint/blob/master/CHANGELOG.md#1300).

- Bumped up `stylelint-order` dependency to `^4.0.0`
- Update test expectations to not require specific error message order

## [7.0.0]
### Changed
- Updated stylelint peerDependency range from `^10.0.1 || ^11.0.0 || ^12.0.0` to `^13.0.0`

**Node.js v10 or newer** is required. That's because stylelint v13 itself [doesn't support Node.js versions below 10](https://github.com/stylelint/stylelint/blob/master/CHANGELOG.md#1300).

- Bumped up `stylelint-order` dependency to `^4.0.0`
- Update test expectations to not require specific error message order

## [6.2.0]
### Changed
- Updated stylelint peerDependency range from `^10.0.1 || ^11.0.0` to `^10.0.1 || ^11.0.0 || ^12.0.0` to include stylelint 12

## [6.1.0]
### Changed
- Updated stylelint peerDependency range from `^10.0.1` to `^10.0.1 || ^11.0.0`

## [6.0.0]
### Changed
- Bumped up `stylelint` peer/dev dependency to `^10.0.1`
- Bumped up `stylelint-order` dependency to `^3.0.0`
- Node.js 8.7.0 or greater is now required

## [5.4.0]
### Fixed
- Fix patterns for variables like "$x1". [PR](https://github.com/bjankord/stylelint-config-sass-guidelines/pull/43)

### Changed
- Ignore all @-rules in max-nesting-depth. [PR](https://github.com/bjankord/stylelint-config-sass-guidelines/pull/45)

## [5.3.0]
### Changed
- Updated `stylelint-order` dependency range to pull in 1.x or 2.x versions. Both major versions are compatible. [PR](https://github.com/bjankord/stylelint-config-sass-guidelines/pull/41)
- Updated up `stylelint-scss` dependency to pull minimum of 3.4.0 [PR](https://github.com/bjankord/stylelint-config-sass-guidelines/pull/41)

## [5.2.0]
### Changed
- Bumped up `stylelint-order` dependency to ^1.0.0 [PR](https://github.com/bjankord/stylelint-config-sass-guidelines/pull/32)

## [5.1.0]
### Added
- Added ability to run tests on Windows [PR](https://github.com/bjankord/stylelint-config-sass-guidelines/pull/34)

### Changed
- Ignore @each for max-nesting-depth [PR](https://github.com/bjankord/stylelint-config-sass-guidelines/pull/35)

## [5.0.0]
### Added
- Added scss/at-rule-no-unknown rule [#18](https://github.com/bjankord/stylelint-config-sass-guidelines/issues/18)

### Changed
- Bumped up `stylelint` peer/dev dependency to v9.0.0
- Added stylelint-scss and stylelint-order as dependencies [#22](https://github.com/bjankord/stylelint-config-sass-guidelines/issues/22)
- Node.js 6.x or greater is now required [#24](https://github.com/bjankord/stylelint-config-sass-guidelines/issues/24))

## [4.2.0]
### Added
- Add "ignore" options to "max-nesting-depth" rule (fixes [#25](https://github.com/bjankord/stylelint-config-sass-guidelines/issues/25)) [PR](https://github.com/bjankord/stylelint-config-sass-guidelines/pull/26)

## [4.1.0]
### Changed
- Bumped up `stylelint-order` to v0.8.0

### Fixed
- Fixed border zero rule. Issue [16](https://github.com/bjankord/stylelint-config-sass-guidelines/issues/16)

## [4.0.1]
### Removed
- Removed `{"type": "at-rule", "hasBlock": true }` from order rule. Causes issues with `@media` queries and `@for` loops
- Removed `{"type": "rule", "selector": "/^&:\\w/"},` from order rule.
- Removed `{"type": "rule", "selector": "/^&::\\w/"},` from order rule.

## [4.0.0]
### Added
- Add rules & tests for declaration-order [PR](https://github.com/bjankord/stylelint-config-sass-guidelines/pull/15)

### Changed
- Moved stylelint, stylelint-scss, stylelint-order to peerDependencies / devDependencies [PR](https://github.com/bjankord/stylelint-config-sass-guidelines/pull/17/files)

## [3.0.1]
### Changed
- Update copyright years in license

## [3.0.0]
### Added
- Added [greenkeeper](https://greenkeeper.io/) to help keep dependencies up to date

### Changed
- Bumped up `stylelint` to v8.0.0
- Bumped up `stylelint-order` to v0.6.0

### Removed
- Removed unused `stylelint-selector-no-utility` dependency from package.json

## [3.0.0-rc.1]
### Added
- Added [greenkeeper](https://greenkeeper.io/) to help keep dependencies up to date

### Changed
- Bumped up `stylelint` to v8.0.0
- Bumped up `stylelint-order` to v0.6.0

### Removed
- Removed unused `stylelint-selector-no-utility` dependency from package.json

## [2.2.0]
### Changed
- Bumped up `stylelint` to v7.12.0

### Fixed
- Replaced deprecated `selector-no-id` rule with `selector-max-id` rule

## [2.1.0]
### Changed
- Bumped up `stylelint-order` to v0.4.3

### Fixed
- Replaced deprecated `order/declaration-block-properties-alphabetical-order` rule with `order/properties-alphabetical-order` rule

## [2.0.0]
### Added
- Added `stylelint-order` plugin

### Changed
- Bumped up `stylelint` to v7.8.0
- Bumped up `stylelint-scss` to v1.4.1

### Fixed
- Replaced deprecated `declaration-block-properties-order` rule with `order/declaration-block-properties-alphabetical-order` rule
- Replaced deprecated `rule-nested-empty-line-before` rule with `rule-empty-line-before` rule
- Replaced deprecated `rule-non-nested-empty-line-before` rule with `rule-empty-line-before` rule

### Removed
- `stylelint-disable-reason` rule. This rule has been deprecated in stylelint 7.8 and in 8.0 will be removed. See stylelint CHANGELOG: https://stylelint.io/CHANGELOG/#780

## [1.1.1]
### Fixed
- Regex for selector-class-pattern now matches lowercase with hyphens correctly
- Updated test for url-quotes.js to match updated error text

## [1.1.0]
### Added
- `scss/dollar-variable-colon-space-after` rule
- `scss/dollar-variable-colon-space-before` rule

### Changed
- Bumped up `stylelint` to v7.1.0
- Bumped up `stylelint-scss` to v1.3.4

## [1.0.0]
### Added
- `stylelint-disable-reason` rule
- `property-no-unknown` rule
- `media-feature-parentheses-space-inside` rule
- `no-missing-end-of-source-newline` rule

### Changed
- Bumped up `stylelint` to v7.0.2
- Bumped up `stylelint-scss` to v1.2.1

### Removed
- `no-missing-eof-newline `rule
- `function-calc-no-unspaced-operator` rule

## [0.2.0]
### Added
- `function-parentheses-space-inside` rule
- `scss/at-import-partial-extension-blacklist` rule
- `declaration-block-properties-order` rule
- `selector-no-vendor-prefix` rule
- `media-feature-name-no-vendor-prefix` rule
- `at-rule-no-vendor-prefix` rule

### Fixed
- Sorted stylelint rules alphabetically in config
- `max-nesting-depth` rule set to 1 to match Sass Guidelines NestingDepth max_depth: 1 rule
- Cleaned up comments in `failing-test-case.scss`
- Declaration order now sorted alphabetically in `passing-test-case.scss`
- Updated tests to account for new rules

### Removed
- `block-closing-brace-newline-after` rule
- `no-extra-semicolons` rule
- `string-no-newline` rule

## [0.1.0]
### Added
- Initial release
