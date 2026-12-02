# Changelog

Notable changes to the ccmjs Hello component are documented here, newest first.

## 1.0.4

### Changed

- Hello and its demo now use the bundled ccmjs 29.1.0 framework. If your page
  loads the bundled framework directly, update its script path from
  `libs/framework/ccm-28.0.0.min.js` to `libs/framework/ccm-29.1.0.min.js`.
  For CDN embeds, use the matching URLs and integrity hashes in the [README](README.md).

### Added

- The release includes the readable component module `ccm.hello-1.0.4.mjs`
  and the readable framework file `libs/framework/ccm-29.1.0.js` alongside
  their minified versions.

## 1.0.3

### Changed

- The greeting uses `textContent`, so HTML in a configured name appears as
  literal text.
- The CDN example pins both the component and the bundled framework to the
  Hello release and includes their SHA-384 integrity hashes.

## 1.0.2

- Renders a greeting with the configurable `name`, which defaults to
  `World`, using the bundled ccmjs 28.0.0 framework.
