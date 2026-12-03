# Native JSON modules demo

A small browser demo of native JSON modules using [import attributes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/with). There are no dependencies or build step.

## Run locally

From this directory, start a static server:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000> in a current browser. A local HTTP server is needed for browser modules; opening `index.html` as a `file://` URL may fail. The server must serve `data/products.json` with a JSON MIME type such as `application/json`.

## What to try

1. The product list appears from the static JSON import in `main.js`.
2. Click **Import the JSON again**. The dynamic import returns the same default-export object (`true`) because both imports resolve to the same module.
3. In DevTools, inspect the Network panel for `products.json`. On a page load, the module is requested once; clicking the button does not request it again.
4. Click **Show toast** to open a manual popover notification. Click it again to update the message and restart the five-second timeout. Hover over the toast or focus its **Close** button to pause the timeout; move the pointer or focus away to resume it. The **Close** button dismisses the toast. If it had keyboard focus, focus returns to **Show toast**.
5. Complete the contact form and click **Send demo message**. Required fields, email format, and message length use native browser validation. A valid submission displays a confirmation and resets the form; no message is sent or stored.

The toast uses the browser Popover API where available, with a fixed-position fallback. To check keyboard behavior, use Tab to focus **Show toast**, activate it, then Tab to **Close** and activate that button. A screen reader should announce each updated message without moving focus when the toast opens. Reduced-motion settings remove the toast transition.

The contact form markup lives in `contact-form.html`. `contact-form.js` fetches that template once and clones it into the `<contact-form>` element's shadow root, where a named slot projects the introductory content supplied by `index.html`.

Edit `data/products.json` and reload to see new data. The example follows [Matt Smith's article on native JSON modules](https://allthingssmitty.com/2026/03/16/native-json-modules-are-finally-real/).
