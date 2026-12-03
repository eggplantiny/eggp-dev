import { select } from "d3-selection";
import "d3-transition";

// The diagram is complete in HTML. Enhance the ink, not the reading order.
const plate = document.querySelector("#asi-elastic");
const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

if (plate && "IntersectionObserver" in window && !preference.matches) {
  const timeline = [];
  const ink = "elastic-ink";

  const finish = () => {
    for (const { edges, nodes } of timeline) {
      edges.interrupt(ink).attr("stroke-dasharray", null).attr("stroke-dashoffset", null);
      nodes.interrupt(ink).attr("opacity", null);
    }
  };

  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    if (preference.matches) return;
    select(plate).selectAll(".asi-elastic__scene").each(function (_, i) {
      const scene = select(this);
      const edges = scene.selectAll(".asi-elastic__edge");
      const nodes = scene.selectAll(".asi-elastic__node");
      timeline.push({ edges, nodes });

      // Start partly drawn, so an interrupted animation never hides the figure.
      const pause = i * 75;
      edges.attr("stroke-dasharray", "1 1").attr("stroke-dashoffset", 0.58)
        .transition(ink).delay(pause).duration(630)
        .attr("stroke-dashoffset", 0)
        .on("end", function () {
          select(this).attr("stroke-dasharray", null).attr("stroke-dashoffset", null);
        });
      nodes.attr("opacity", 0.56).transition(ink).delay(pause + 80).duration(570)
        .attr("opacity", 1).on("end", function () {
          select(this).attr("opacity", null);
        });
    });
  }, { threshold: 0.25 });

  preference.addEventListener("change", ({ matches }) => {
    if (matches) {
      observer.disconnect();
      finish();
    }
  }, { once: true });
  observer.observe(plate.querySelector(".asi-elastic__steps"));
}
