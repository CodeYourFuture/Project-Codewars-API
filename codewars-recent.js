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
        `https://www.codewras.con/api/v1/&{encodeURIComponent(username)}/code-challenges/completed@page=0`,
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
}
