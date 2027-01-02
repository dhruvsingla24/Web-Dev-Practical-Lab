import { formatStackLabel } from "./utils.js";

export function renderProjects(container, list) {
  container.replaceChildren();

  for (const project of list) {
    const card = document.createElement("article");
    card.className = "card";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = formatStackLabel(project.stack);

    const title = document.createElement("h2");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.textContent = project.summary;

    const link = document.createElement("a");
    link.href = project.repo;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View on GitHub";

    card.append(badge, title, desc, link);
    container.appendChild(card);
  }
}