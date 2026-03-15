let modules = [];

function addModule() {
  modules.push({
    name: "",
    assignments: []
  });
  render();
}

function removeModule(index) {
  modules.splice(index, 1);
  render();
}

function addAssignment(moduleIndex) {
  modules[moduleIndex].assignments.push({
    name: "",
    grade: "",
    weight: ""
  });
  render();
}

function removeAssignment(moduleIndex, assignmentIndex) {
  modules[moduleIndex].assignments.splice(assignmentIndex, 1);
  render();
}

function calculateModuleGrade(module) {
  let total = 0;
  let totalWeight = 0;

  module.assignments.forEach(a => {
    total += a.grade * (a.weight / 100);
    totalWeight += a.weight;
  });

  if (totalWeight === 0) return 0;
  return total;
}

function calculateOverallGrade() {
  let grades = modules.map(m => calculateModuleGrade(m));

  if (document.getElementById("dropWorst").checked && grades.length > 1) {
    grades.sort((a, b) => a - b);
    grades.shift();
  }

  if (grades.length === 0) return 0;

  let sum = grades.reduce((a, b) => a + b, 0);
  return sum / grades.length;
}

function updateAll() {
  document.getElementById("overallGrade").textContent =
    calculateOverallGrade().toFixed(2) + "%";
}

function render() {
  const container = document.getElementById("modules");
  container.innerHTML = "";

  modules.forEach((module, moduleIndex) => {
    const moduleDiv = document.createElement("div");
    moduleDiv.className = "module";

    moduleDiv.innerHTML = `
      <div class="module-header">
        <input
          placeholder="Module name"
          value="${module.name}"
          oninput="modules[${moduleIndex}].name = this.value"
        />
        <button class="danger" onclick="removeModule(${moduleIndex})">✖</button>
      </div>

      <div class="assignments">
        ${module.assignments.map((a, aIndex) => `
          <div class="assignment">
            <input
              placeholder="Assignment name"
              value="${a.name || ""}"
              oninput="modules[${moduleIndex}].assignments[${aIndex}].name = this.value"
            />

            <input
              type="number"
              placeholder="Weight %"
              title="How much this assignment is worth"
              min="0"
              max="100"
              value="${a.weight}"
              oninput="modules[${moduleIndex}].assignments[${aIndex}].weight = Number(this.value); updateAll();"
            />
            <input 
              type="number" 
              placeholder="Grade %"
              title="Grade received for this assingment"
              min="0"
              max="100"
              value="${a.grade}"
              oninput="modules[${moduleIndex}].assignments[${aIndex}].grade = Number(this.value); updateAll();"
            />
            <button class="danger"
              onclick="removeAssignment(${moduleIndex}, ${aIndex})">✖</button>
          </div>
        `).join("")}
      </div>

      <button class="secondary" onclick="addAssignment(${moduleIndex})">
        ➕ Add Assignment
      </button>

      <div class="module-grade">
        Module Grade: ${calculateModuleGrade(module).toFixed(2)}%
      </div>
    `;

    container.appendChild(moduleDiv);
  });

  updateAll();
}

// start with one module
addModule();
