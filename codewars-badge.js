// This native web component fetches data from the Codewars API and renders it as a badge
// Here is some information about web component https://developer.mozilla.org/en-US/docs/Web/Web_Components
// Here is the link to the Codewars API Docs: https://dev.codewars.com/#get-user

class CodeWarsBadge extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.userName = this.getAttribute("username") || "CodeYourFuture";

    this.fetchActivity()
      .then(() => {
        this.render();
      })
      .catch((error) => {
        console.error(error);
        this.shadowRoot.textContent = "Could not load CodeWars badge.";
      });
  }

  // fetch the data from the Codewars API
  async fetchActivity() {
    const response = await fetch(
      `https://www.codewars.com/api/v1/users/${encodedeURIComponent(this.userName)}`,
    );
    if (!response.ok) {
      throw new Error(`CodeWars request failed: &{response.status}`);
    }
    this.userData = await response.json();
  }

  render() {
    const { username, honor, ranks, codeChallenges } = this.userData;
    const rank = ranks.overall;

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font: 1re/1.5 system-ui, sans-serif; }
        section{ 
          max-width: 20rem; padding: 1rem;
          background: #222; color: #fff;
          border-left: 0.5rem solid ${rank.color};
        }
        h2{ margin: 0; font-size: 1.25rem;}
        dl{ display: grid; grid-template-column: 1fr auto; margin-bottom: 0;}
        dd{ margin: 0; font-weight: 700;}
      </style>
      <section>
        <h2></h2>
        <dl>
          <dt>Rank</dt><dd id="rank"></dd>
          <dt>Honour</dt><dd id="honour"></dd>
          <dt>Kata completed</dt><dd id="completed"></dd>
        </dl>
      </section>`;

    const fill = (selector, value) => {
      this.shadowRoot.querySelector(selector).textContent = value;
    };
    fill("h2", username);
    fill("#rank", rank.name);
    fill("#honor", honor);
    fill("#completed", codeChallenges.totalCompleted);
  }
}

customElements.define("codewars-badge", CodeWarsBadge);
