import { projects } from "./data.js";
import { filterProjects } from "./utils.js";
import { renderProjects } from "./render.js";

const grid = document.getElementById("projects");
const buttons = document.querySelectorAll(".filter-btn");

renderProjects(grid, projects);

for (const btn of buttons) {
  btn.addEventListener("click", () => {
    const selected = btn.dataset.stack;
    const filtered = filterProjects(projects, selected);

    for (const item of buttons) {
      item.classList.toggle("active", item === btn);
    }

    renderProjects(grid, filtered);
  });
}