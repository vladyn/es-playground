const contactFormTemplate = (async () => {
  const response = await fetch(new URL("./contact-form.html", import.meta.url));
  if (!response.ok) {
    throw new Error(`Contact form template request failed with status ${response.status}.`);
  }

  const html = await response.text();
  const parsed = new DOMParser().parseFromString(html, "text/html");
  const template = parsed.querySelector("#contact-form-template");

  if (!template) {
    throw new Error("Contact form template was not found.");
  }

  return template;
})();

class ContactForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open", delegatesFocus: true });
  }

  async connectedCallback() {
    if (this.shadowRoot.childElementCount > 0) return;

    try {
      const template = await contactFormTemplate;
      if (!this.isConnected || this.shadowRoot.childElementCount > 0) return;

      this.shadowRoot.append(template.content.cloneNode(true));

      const form = this.shadowRoot.querySelector("form");
      const status = this.shadowRoot.querySelector("#contact-status");

      form.addEventListener("submit", (event) => {
        event.preventDefault();
        status.textContent = "Message validated successfully. Nothing was sent or stored.";
        form.reset();
      });
    } catch (error) {
      if (!this.isConnected) return;

      const message = document.createElement("p");
      message.className = "contact-error";
      message.setAttribute("role", "alert");
      message.textContent = "The contact form could not be loaded. Please reload the page to try again.";
      this.shadowRoot.replaceChildren(message);
      console.error("Unable to load the contact form template.", error);
    }
  }
}

customElements.define("contact-form", ContactForm);
