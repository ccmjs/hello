# ccmjs Hello Component

A minimal example component for the **ccmjs framework**.

This component renders a simple greeting using a configurable name.
See the [changelog](CHANGELOG.md) for the version history.

## 🚀 Quick Start

Include ccmjs and start the component:

```html
<!DOCTYPE html>
<meta charset="UTF-8">
<body>

<script src="./libs/framework/ccm-29.1.0.min.js"></script>

<script>
ccm.start("./ccm.hello.mjs", {
  name: "Mika"
}, document.body);
</script>
```

## 💡 Example Output

```
Hello Mika
```

## ⚙️ Configuration

Configuration is defined directly in the component source code.

Open `ccm.hello.mjs` to see all available configuration options and their descriptions.

This follows the ccmjs principle of **code transparency**:
all configuration is documented where it is defined.

## 🧩 Component Structure

A ccmjs component exports a `component` object:

```js
export const component = {
  name: "hello",
  ccm: "././libs/framework/ccm-29.1.0.min.js",
  config: {
    name: "World"
  },
  Instance: function () {
    this.start = async () => {
      this.element.textContent = "Hello " + this.name;
    };
  }
};
```

## 🔍 Code Transparency

Each ccmjs component is a standalone file that can be inspected at runtime.

No build step is required to develop or use ccmjs components. An optional release workflow provides minification, source maps, and integrity hashes.

You can always:

- read the original source code
- understand how the component works
- inspect it directly in the browser (via source maps)

## 📚 Learn More

- ccmjs Framework: https://github.com/ccmjs/framework
- Documentation: https://github.com/ccmjs/framework/wiki

## 📦 Usage with CDN (versioned)

Hello 1.0.4 includes ccmjs 29.1.0.

```html
<script
    src="https://cdn.jsdelivr.net/gh/ccmjs/hello@v1.0.4/libs/framework/ccm-29.1.0.min.js"
    integrity="sha384-+Ra3mH+gwP++yhMqYTOSnzIpDlhdMQINbkbEI8POBy4y7CYFng/c+KxtSJXiLsJA"
    crossorigin="anonymous"
></script>
<script type="module">
  ccm.start(
      "https://cdn.jsdelivr.net/gh/ccmjs/hello@v1.0.4/ccm.hello-1.0.4.min.mjs#sha384-HCdQw8PHeO3C2pfPqsugPoWdlrrq0HxIwal3qKR1/oQfNt/lHiB0spJ39s7pMRcS",
      { name: "Mika" },
      document.body
  );
</script>
```

## 📄 License

MIT License
