let activeJob = null;
let currentSkills = [];

function fillJobSelect() {
  const select = document.getElementById("job-select");
  for (let job of JOBS) {
    const company = findCompanyById(job.companyId);
    const option = document.createElement("option");
    option.value = job.id;
    option.textContent = job.title + " — " + (company ? company.name : "");
    select.appendChild(option);
  }
}

function renderTagRow(containerId, items, tagClass, emptyText) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  if (items.length === 0) {
    const span = document.createElement("span");
    span.className = "muted";
    span.textContent = emptyText;
    container.appendChild(span);
    return;
  }

  for (let item of items) {
    const tag = document.createElement("span");
    tag.className = "tag " + tagClass;
    tag.textContent = item;
    container.appendChild(tag);
  }
}

function toggleSkill(skillName) {
  const index = currentSkills.indexOf(skillName);
  if (index === -1) {
    currentSkills.push(skillName);
  } else {
    currentSkills.splice(index, 1);
  }
  renderChecklist();
  renderSummary();
}

function renderSkillRow(container, skillName, pointLabel) {
  const label = document.createElement("label");
  const isChecked = hasItem(currentSkills, skillName);
  label.className = isChecked ? "skill-item checked" : "skill-item";

  const left = document.createElement("span");
  left.className = "skill-left";

  const input = document.createElement("input");
  input.type = "checkbox";
  input.checked = isChecked;
  input.addEventListener("change", function () {
    toggleSkill(skillName);
  });

  const text = document.createElement("span");
  text.textContent = skillName;

  left.appendChild(input);
  left.appendChild(text);

  const pts = document.createElement("span");
  pts.className = "skill-pts";
  pts.textContent = pointLabel;

  label.appendChild(left);
  label.appendChild(pts);
  container.appendChild(label);
}

function renderChecklist() {
  const container = document.getElementById("skills-checklist");
  container.innerHTML = "";

  for (let skill of activeJob.mandatorySkills) {
    renderSkillRow(container, skill, "2pt");
  }
  for (let skill of activeJob.preferredSkills) {
    renderSkillRow(container, skill, "1pt");
  }
}

function renderSummary() {
  const company = findCompanyById(activeJob.companyId);
  const result = calculateMatch(activeJob, currentSkills);

  const countText = currentSkills.length === 1 ? "1 skill active" : currentSkills.length + " skills active";
  document.getElementById("nav-skills-badge").textContent = countText;
  document.getElementById("score-percent").textContent = result.percent + "%";
  document.getElementById("summary-role").textContent =
    activeJob.title + " — " + (company ? company.name : "");
  document.getElementById("score-bar").style.width = result.percent + "%";

  const advice = document.getElementById("summary-advice");
  if (result.missingMandatory.length === 0) {
    advice.textContent = "All mandatory skills are checked off for this role.";
  } else {
    advice.textContent = "Focus on missing mandatory skills first.";
  }

  const mPts = result.mandatoryMatched * 2;
  const pPts = result.preferredMatched * 1;
  document.getElementById("mandatory-math").textContent =
    result.mandatoryMatched + " / " + activeJob.mandatorySkills.length + " = " + mPts + " pts";
  document.getElementById("preferred-math").textContent =
    result.preferredMatched + " / " + activeJob.preferredSkills.length + " = " + pPts + " pts";
  document.getElementById("total-math").textContent =
    result.earnedPoints + " / " + result.maxPoints + " pts (" + result.percent + "%)";

  document.getElementById("missing-m-count").textContent = result.missingMandatory.length;
  document.getElementById("missing-p-count").textContent = result.missingPreferred.length;
  document.getElementById("matched-count").textContent = result.matched.length;

  renderTagRow("missing-m-tags", result.missingMandatory, "tag-mandatory", "None");
  renderTagRow("missing-p-tags", result.missingPreferred, "tag-preferred", "None");
  renderTagRow("matched-tags", result.matched, "tag-matched", "No skills checked yet");
}

function selectJob(jobId) {
  activeJob = findJobById(jobId) || JOBS[0];
  currentSkills = [];
  document.getElementById("job-select").value = activeJob.id;
  renderChecklist();
  renderSummary();
}

function applyBaseline() {
  currentSkills = [];
  for (let skill of activeJob.mandatorySkills) {
    if (hasItem(BASELINE_SKILLS, skill)) {
      currentSkills.push(skill);
    }
  }
  for (let skill of activeJob.preferredSkills) {
    if (hasItem(BASELINE_SKILLS, skill)) {
      currentSkills.push(skill);
    }
  }
  renderChecklist();
  renderSummary();
}

fillJobSelect();

const pendingJobId = localStorage.getItem("pendingJobId");
localStorage.setItem("pendingJobId", "");
selectJob(pendingJobId);

document.getElementById("job-select").addEventListener("change", function (event) {
  selectJob(event.target.value);
});
document.getElementById("btn-baseline").addEventListener("click", applyBaseline);
document.getElementById("btn-uncheck").addEventListener("click", function () {
  currentSkills = [];
  renderChecklist();
  renderSummary();
});
