class CodeWarsRecent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  async connectedCallback() {
    const userName = this.getAttribute("username") || "CodeYourFuture";
    this.shadowRoot.textContent = "Loading recent kata...";
    try {
      const response = await fetch(
        `https://www.codewars.com/api/v1/users/${encodeURIComponent(userName)}/code-challenges/completed?page=0`,
      );
      if (!response.ok) {
        throw new Error(`CodeWars request failed: ${response.status}`);
      }
      const result = await response.json();
      this.render(result.data.slice(0, 5));
    } catch (error) {
      console.error(error);
      this.shadowRoot.textContent = "Could not load recent kata.";
    }
  }
  render(katas) {
    this.shadowRoot.innerHTML = `
    <style>
    :host { display: block; font: 1rem/1.6 system-ui, sans-serif; }
    </style>
    <h2>Recently completed kata</h2>
    <ul></ul>`;

    const list = this.shadowRoot.querySelector("ul");
    if (katas.length === 0) {
      list.textContent = "No kata completed yet.";
      return;
    }
    for (const kata of katas) {
      const item = document.createElement("li");
      const date = new Date(kata.completedAt).toLocaleDateString("en-GB");
      item.textContent = `${kata.name || "Unnamed kata"} (${date})`;
      list.append(item);
    }
  }
}
customElements.define("codewars-recent", CodeWarsRecent);
