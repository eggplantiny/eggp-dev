import { select } from "d3-selection";
import "d3-transition";
import "../styles/essay-elastic.css";

const center = { id: "core", x: 240, y: 130, r: 13, group: "core" };
const specialist = { id: "tool", x: 144, y: 94, r: 9, group: "explore" };
const verifier = { id: "check", x: 337, y: 99, r: 9, group: "verify" };
const memory = { id: "memory", x: 240, y: 199, r: 10, group: "remember" };
const clusters = [
  {
    lead: { ...specialist, x: 137, y: 91 },
    points: [[97, 53], [53, 89], [74, 132], [133, 42]],
  },
  {
    lead: { ...verifier, x: 343, y: 91 },
    points: [[382, 49], [426, 86], [403, 136], [348, 42]],
  },
  {
    lead: memory,
    points: [[163, 211], [200, 239], [280, 239], [317, 211]],
  },
];

const researchNodes = [center];
const researchLinks = [];
for (const { lead, points } of clusters) {
  researchNodes.push(lead);
  researchLinks.push([center, lead]);
  points.forEach(([x, y], index) => {
    const node = { id: lead.id + "-" + index, x, y, r: index % 2 ? 5.6 : 7, group: lead.group };
    researchNodes.push(node);
    researchLinks.push([lead, node]);
  });
}

const archive = { ...memory, x: 303, y: 170 };
const states = [
  { nodes: [center], links: [] },
  { nodes: [center, specialist, verifier], links: [[center, specialist], [center, verifier]] },
  { nodes: researchNodes, links: researchLinks },
  { nodes: [center], links: [[center, archive]], archive },
];

function move(selection, transition) {
  return transition ? selection.transition(transition) : selection;
}

function enhance(figure) {
  const fallback = figure.querySelector(".asi-elastic__steps");
  const steps = [...(fallback?.children ?? [])];
  if (!fallback || steps.length !== states.length || figure.hasAttribute("data-elastic-ready")) return;
  const labels = steps.map((step) => ({
    name: step.querySelector("strong")?.textContent.trim(),
    description: step.querySelector("p")?.textContent.trim(),
  }));
  if (labels.some(({ name, description }) => !name || !description)) return;

  const ko = document.documentElement.lang.startsWith("ko");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const panel = select(document.createElement("div")).attr("class", "elastic-interaction");
  panel.append("p").attr("class", "elastic-interaction__hint")
    .text(ko ? "단계를 선택해 조직이 달라지는 모습을 보세요." : "Select a stage to see the organization change.");
  const svg = panel.append("svg")
    .attr("viewBox", "0 0 480 260")
    .attr("class", "elastic-interaction__scene")
    .attr("aria-hidden", "true")
    .attr("focusable", "false");
  const backdrop = svg.append("g").attr("class", "elastic-interaction__backdrop");
  backdrop.selectAll("circle")
    .data([36, 76, 112])
    .join("circle")
    .attr("cx", center.x)
    .attr("cy", center.y)
    .attr("r", (r) => r);
  const guide = svg.append("g").attr("class", "elastic-interaction__groups");
  const links = svg.append("g").attr("class", "elastic-interaction__links");
  const nodes = svg.append("g").attr("class", "elastic-interaction__nodes");
  const archives = svg.append("g").attr("class", "elastic-interaction__archives");

  const controls = panel.append("div")
    .attr("class", "elastic-interaction__controls")
    .attr("role", "group")
    .attr("aria-label", ko ? "조직의 상태 선택" : "Choose an organization state");
  const buttons = controls.selectAll("button").data(labels).join("button")
    .attr("type", "button")
    .attr("class", "elastic-interaction__state");
  buttons.append("span").attr("class", "elastic-interaction__index").attr("aria-hidden", "true")
    .text((_, index) => "0" + (index + 1));
  buttons.append("span").text(({ name }) => name);
  const description = panel.append("p")
    .attr("class", "elastic-interaction__description")
    .attr("aria-live", "polite")
    .attr("aria-atomic", "true");
  let current = 0;

  function render(index, animate) {
    current = index;
    const state = states[index];
    svg.interrupt("elastic");
    svg.selectAll("*").interrupt("elastic");
    const transition = animate && !motion.matches ? svg.transition("elastic").duration(470) : null;

    const groupData = index === 2 ? [
      { id: "explore", x: 95, y: 90, rx: 75, ry: 56 },
      { id: "verify", x: 385, y: 90, rx: 75, ry: 56 },
      { id: "remember", x: 240, y: 217, rx: 105, ry: 37 },
    ] : [];
    guide.selectAll("ellipse").data(groupData, ({ id }) => id).join(
      (enter) => enter.append("ellipse").attr("class", ({ id }) => "elastic-layer--" + id)
        .attr("cx", ({ x }) => x).attr("cy", ({ y }) => y)
        .attr("rx", 0).attr("ry", 0).attr("opacity", 0),
      (update) => update,
      (exit) => move(exit, transition).attr("rx", 0).attr("ry", 0).attr("opacity", 0).remove(),
    ).call((joined) => move(joined, transition)
      .attr("rx", ({ rx }) => rx).attr("ry", ({ ry }) => ry).attr("opacity", 1));

    links.selectAll("line").data(state.links, ([from, to]) => from.id + ":" + to.id).join(
      (enter) => enter.append("line")
        .attr("class", ([, to]) => "elastic-layer--" + to.group)
        .attr("x1", ([from]) => from.x).attr("y1", ([from]) => from.y)
        .attr("x2", ([from]) => from.x).attr("y2", ([from]) => from.y).attr("opacity", 0),
      (update) => update,
      (exit) => move(exit, transition).attr("x2", ([from]) => from.x)
        .attr("y2", ([from]) => from.y).attr("opacity", 0).remove(),
    ).call((joined) => move(joined, transition)
      .attr("x1", ([from]) => from.x).attr("y1", ([from]) => from.y)
      .attr("x2", ([, to]) => to.x).attr("y2", ([, to]) => to.y).attr("opacity", 0.86));

    nodes.selectAll("circle").data(state.nodes, ({ id }) => id).join(
      (enter) => enter.append("circle")
        .attr("class", ({ group }) => "elastic-node--" + group)
        .attr("cx", center.x).attr("cy", center.y).attr("r", 0).attr("opacity", 0),
      (update) => update,
      (exit) => move(exit, transition).attr("cx", center.x).attr("cy", center.y)
        .attr("r", 0).attr("opacity", 0).remove(),
    ).call((joined) => move(joined, transition)
      .attr("cx", ({ x }) => x).attr("cy", ({ y }) => y)
      .attr("r", ({ r }) => r).attr("opacity", 1));

    archives.selectAll("g").data(state.archive ? [state.archive] : [], ({ id }) => id).join(
      (enter) => {
        const group = enter.append("g")
          .attr("transform", "translate(" + archive.x + "," + archive.y + ")")
          .attr("opacity", 0);
        group.append("rect").attr("x", -11).attr("y", -12).attr("width", 22)
          .attr("height", 24).attr("rx", 4);
        group.append("path").attr("d", "M-5,-3H5 M-5,3H2");
        return group;
      },
      (update) => update,
      (exit) => move(exit, transition).attr("opacity", 0).remove(),
    ).call((joined) => move(joined, transition).attr("opacity", 1));

    panel.attr("data-state", index);
    buttons.attr("aria-pressed", (_, i) => i === current ? "true" : "false");
    description.text(labels[current].description);
  }

  buttons.on("click", (_, label) => {
    const next = labels.indexOf(label);
    if (next !== current) render(next, true);
  });
  controls.on("keydown", (event) => {
    // Native button Enter/Space activation and Tab navigation stay intact.
    const from = buttons.nodes().indexOf(event.target);
    if (from === -1) return;
    const n = labels.length;
    const next = {
      ArrowLeft: (from + n - 1) % n,
      ArrowRight: (from + 1) % n,
      Home: 0,
      End: n - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    if (next !== current) render(next, true);
    buttons.nodes()[next].focus();
  });

  render(0, false);
  fallback.before(panel.node());
  fallback.hidden = true;
  figure.setAttribute("data-elastic-ready", "");
}

function mount() {
  const figure = document.querySelector("#asi-elastic");
  if (figure) enhance(figure);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
else mount();
document.addEventListener("astro:page-load", mount);
