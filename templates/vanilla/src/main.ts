import "./styles.scss";

export function createMessage(name: string): string {
  return `Sketch: ${name}`;
}

export function renderSketch(root: HTMLElement, title: string): void {
  root.innerHTML = `
    <section class="sketch">
      <p>Vite 8 Playground</p>
      <h1>${createMessage(title)}</h1>
    </section>
  `;
}

const app = document.querySelector<HTMLElement>("#app");

if (app) {
  renderSketch(app, "__PROJECT_TITLE__");
}
