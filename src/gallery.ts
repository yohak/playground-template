import manifest from "../projects.manifest.json";
import "./gallery.scss";

type ProjectEntry = {
  name: string;
  title: string;
  date: string;
  path: string;
  tags: string[];
};

const projects = manifest.projects satisfies ProjectEntry[];
const app = document.querySelector<HTMLElement>("#app");

if (!app) {
  throw new Error("Missing #app element");
}

const projectCards = projects
  .map(
    (project) => `
      <li class="project-card">
        <a href="${project.path}">
          <span class="project-card__date">${project.date}</span>
          <strong>${project.title}</strong>
          <span class="project-card__name">${project.name}</span>
          <span class="project-card__tags">${project.tags.join(" / ")}</span>
        </a>
      </li>
    `,
  )
  .join("");

app.innerHTML = `
  <section class="gallery">
    <header class="gallery__header">
      <p>Vite 8 Playground</p>
      <h1>Sketches</h1>
    </header>
    <ul class="gallery__grid">
      ${projectCards}
    </ul>
  </section>
`;
