/**
 * Minimal example of a ccmjs component ("hello").
 *
 * Renders a simple greeting using the configured name.
 *
 * @author André Kless <andre.kless@web.de>
 * @copyright 2025–2026 André Kless
 * @license MIT
 * @version 1.0.4
 */
export const component = {
  name: "hello",
  ccm: "https://cdn.jsdelivr.net/gh/ccmjs/hello@v1.0.4/libs/framework/ccm-29.1.0.min.js",
  config: {
    name: "World", // Name used in the greeting
  },
  Instance: function () {
    this.start = async () => {
      this.element.textContent = "Hello " + this.name;
    };
  },
};
