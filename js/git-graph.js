function initGitGraph() {
  const container = document.getElementById("gitGraph");
  if (!container) return;

  container.innerHTML = "";

  const myTemplate = GitgraphJS.templateExtend("metro", {
    colors: ["#00ffcc", "#9b59b6", "#f1c40f", "#ff4ddd"],
    branch: {
      spacing : 40,
      lineWidth: 4,
      label: { 
        display: false
      },
    },
    commit: {
      dot: { size: 7 },
      spacing : 33,
      message: {
        displayAuthor: false,
        displayHash: false,
        font: "12px monospace",
      },
    },
  });

  const gitgraph = GitgraphJS.createGitgraph(container, {
    orientation: "vertical", 
    template: myTemplate,
  });

  const master = gitgraph.branch("Years");
  master.commit("[Year] 2016");
  const company1 = gitgraph.branch("I2");
  company1.commit("[Indonesia Indicator] Freelance");
  master.commit("[Year] 2017").commit("[Year] 2018");
  const university = gitgraph.branch("uni"); 
  university.commit("[Pamulang University] IT");
  master.commit("[Year] 2019");
  company1.commit("[Indonesia Indicator] Data Engineer");
  master.commit("[Year] 2020");
  company1.commit("[Indonesia Indicator] QA Engineer");
  master.commit("[Year] 2021");
  master.merge(company1, "[Year] 2022");
  const company2 = gitgraph.branch("kw");
  company2.commit("[Koinworks] QA Engineer")
  master.merge(university, "[Year] 2023");
  master.commit("[Year] 2024").commit("[Year] 2025").commit("[Year] 2026");
  company2.commit("We're Here")

}

document.addEventListener("DOMContentLoaded", initGitGraph);