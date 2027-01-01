// S-tog and metro line colours (approximate, as listed on Wikipedia, December 2026).
// Buses bring their colours with the timetable data; generic is the fallback.
window.LINE_COLORS = {
  rail: {
    A: ["#00A7E3", "#fff"], B: ["#55AB26", "#fff"], Bx: ["#AECD6B", "#000"], C: ["#F29400", "#000"],
    E: ["#857AB3", "#fff"], F: ["#FCC300", "#000"], H: ["#E64215", "#fff"],
    M1: ["#007756", "#fff"], M2: ["#FFCC00", "#000"], M3: ["#E40037", "#fff"], M4: ["#009CD3", "#fff"],
  },
  local: {},
  generic: { bus: ["#fdae00", "#000"] },
};
