let activeTrack = "All";
let currentView = "cards";

function loadPendingFilters() {
  const savedSearch = localStorage.getItem("pendingSearch");
  const savedTrack = localStorage.getItem("pendingTrack");

  if (savedSearch) {
    document.getElementById("search-input").value = savedSearch;
  }
  if (savedTrack) {
    activeTrack = savedTrack;
  }

  localStorage.setItem("pendingSearch", "");
  localStorage.setItem("pendingTrack", "");
  updateTrackButtons();
}

function setPillState(id, isActive) {
  const btn = document.getElementById(id);
  if (isActive) {
    btn.className = "pill-btn active";
  } else {
    btn.className = "pill-btn";
  }
}

function updateTrackButtons() {
  setPillState("track-all", activeTrack === "All");
  setPillState("track-data", activeTrack === "Data / BI");
  setPillState("track-frontend", activeTrack === "Frontend");
  setPillState("track-backend", activeTrack === "Backend / Full-Stack");
  setPillState("track-qa", activeTrack === "QA / IT Support");
}

function openCheckerForJob(jobId) {
  localStorage.setItem("pendingJobId", jobId);
  window.location = "checker.html";
}

function getFilteredJobs() {
  const search = document.getElementById("search-input").value.trim().toLowerCase();
  const payment = document.getElementById("payment-select").value;
  const results = [];

  for (let job of JOBS) {
    const company = findCompanyById(job.companyId);
    const companyName = company ? company.name : "";

    if (activeTrack !== "All" && job.track !== activeTrack) {
      continue;
    }
    if (payment !== "All" && job.paymentStatus !== payment) {
      continue;
    }
    if (search) {
      const combined = (
        job.title + " " +
        companyName + " " +
        job.track + " " +
        job.location + " " +
        job.mandatorySkills.join(" ") + " " +
        job.preferredSkills.join(" ")
      ).toLowerCase();

      if (combined.indexOf(search) === -1) {
        continue;
      }
    }
    results.push(job);
  }
  return results;
}

function createJobCard(job) {
  const company = findCompanyById(job.companyId);
  const card = document.createElement("div");
  card.className = "job-card";

  const head = document.createElement("div");
  head.className = "job-head";

  const logo = document.createElement("img");
  logo.src = company ? company.logo : "";
  logo.alt = (company ? company.name : "Company") + " logo";
  logo.className = "logo-box";

  const badges = document.createElement("div");
  badges.className = "badges";
  const trackBadge = document.createElement("span");
  trackBadge.className = "badge";
  trackBadge.textContent = job.track;
  const payBadge = document.createElement("span");
  payBadge.className = job.paymentStatus === "Paid" ? "badge badge-paid" : "badge badge-not-stated";
  payBadge.textContent = job.paymentStatus;
  badges.appendChild(trackBadge);
  badges.appendChild(payBadge);

  head.appendChild(logo);
  head.appendChild(badges);

  const titleBox = document.createElement("div");
  titleBox.className = "job-title-box";
  const title = document.createElement("h3");
  title.textContent = job.title;
  const compText = document.createElement("div");
  compText.className = "job-company";
  compText.textContent = (company ? company.name : "") + " • " + job.location;
  titleBox.appendChild(title);
  titleBox.appendChild(compText);

  const desc = document.createElement("p");
  desc.className = "job-desc";
  desc.textContent = job.description;

  const skillsGroup = document.createElement("div");
  skillsGroup.className = "skills-group";

  const mandatoryLine = document.createElement("div");
  mandatoryLine.className = "skill-line";
  const mandatoryLabel = document.createElement("span");
  mandatoryLabel.className = "skill-group-label skill-label-mandatory";
  mandatoryLabel.textContent = "Mandatory";
  const mandatoryRow = document.createElement("div");
  mandatoryRow.className = "tag-row";
  for (let skill of job.mandatorySkills) {
    const tag = document.createElement("span");
    tag.className = "tag tag-mandatory";
    tag.textContent = skill;
    mandatoryRow.appendChild(tag);
  }
  mandatoryLine.appendChild(mandatoryLabel);
  mandatoryLine.appendChild(mandatoryRow);

  const preferredLine = document.createElement("div");
  preferredLine.className = "skill-line";
  const preferredLabel = document.createElement("span");
  preferredLabel.className = "skill-group-label";
  preferredLabel.textContent = "Preferred";
  const preferredRow = document.createElement("div");
  preferredRow.className = "tag-row";
  for (let skill of job.preferredSkills) {
    const tag = document.createElement("span");
    tag.className = "tag tag-preferred";
    tag.textContent = skill;
    preferredRow.appendChild(tag);
  }
  preferredLine.appendChild(preferredLabel);
  preferredLine.appendChild(preferredRow);

  skillsGroup.appendChild(mandatoryLine);
  skillsGroup.appendChild(preferredLine);

  const detailsBox = document.createElement("div");
  detailsBox.className = "job-details";
  const respHeading = document.createElement("strong");
  respHeading.textContent = "Responsibilities";
  const respList = document.createElement("ul");
  for (let item of job.responsibilities) {
    const li = document.createElement("li");
    li.textContent = item;
    respList.appendChild(li);
  }
  const qualHeading = document.createElement("strong");
  qualHeading.textContent = "Qualifications";
  const qualList = document.createElement("ul");
  for (let item of job.qualifications) {
    const li = document.createElement("li");
    li.textContent = item;
    qualList.appendChild(li);
  }
  const posted = document.createElement("div");
  posted.className = "muted";
  posted.textContent = "Posted: " + job.postedDate + " • Type: " + job.jobType;

  detailsBox.appendChild(respHeading);
  detailsBox.appendChild(respList);
  detailsBox.appendChild(qualHeading);
  detailsBox.appendChild(qualList);
  detailsBox.appendChild(posted);

  const foot = document.createElement("div");
  foot.className = "job-foot";
  const salaryText = document.createElement("span");
  salaryText.className = job.salary ? "job-salary" : "muted";
  salaryText.textContent = job.salary ? job.salary : "Salary not stated";

  const actions = document.createElement("div");
  actions.className = "right-controls";

  const detailBtn = document.createElement("button");
  detailBtn.type = "button";
  detailBtn.className = "btn btn-sm";
  detailBtn.textContent = "Details";
  detailBtn.addEventListener("click", function () {
    if (detailsBox.style.display === "block") {
      detailsBox.style.display = "none";
      detailBtn.textContent = "Details";
    } else {
      detailsBox.style.display = "block";
      detailBtn.textContent = "Hide Details";
    }
  });

  const checkBtn = document.createElement("button");
  checkBtn.type = "button";
  checkBtn.className = "btn btn-primary btn-sm";
  checkBtn.textContent = "Check Skill Gap";
  checkBtn.addEventListener("click", function () {
    openCheckerForJob(job.id);
  });

  actions.appendChild(detailBtn);
  actions.appendChild(checkBtn);
  foot.appendChild(salaryText);
  foot.appendChild(actions);

  card.appendChild(head);
  card.appendChild(titleBox);
  card.appendChild(desc);
  card.appendChild(skillsGroup);
  card.appendChild(detailsBox);
  card.appendChild(foot);
  return card;
}

function renderTable(list) {
  const table = document.getElementById("jobs-table");
  table.innerHTML =
    "<tr><th>Role and Company</th><th>Track</th><th>Location</th><th>Payment</th><th>Mandatory Skills</th><th>Action</th></tr>";

  for (let job of list) {
    const company = findCompanyById(job.companyId);
    const tr = document.createElement("tr");

    const roleTd = document.createElement("td");
    const roleWrap = document.createElement("div");
    roleWrap.className = "table-role";
    const logo = document.createElement("img");
    logo.src = company ? company.logo : "";
    logo.alt = "";
    logo.className = "logo-box-sm";
    const textDiv = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = job.title;
    const compDiv = document.createElement("div");
    compDiv.className = "muted";
    compDiv.textContent = company ? company.name : "";
    textDiv.appendChild(strong);
    textDiv.appendChild(compDiv);
    roleWrap.appendChild(logo);
    roleWrap.appendChild(textDiv);
    roleTd.appendChild(roleWrap);

    const trackTd = document.createElement("td");
    trackTd.textContent = job.track;

    const locTd = document.createElement("td");
    locTd.textContent = job.location;

    const payTd = document.createElement("td");
    const paySpan = document.createElement("span");
    paySpan.className = job.paymentStatus === "Paid" ? "badge badge-paid" : "badge badge-not-stated";
    paySpan.textContent = job.paymentStatus;
    payTd.appendChild(paySpan);

    const skillsTd = document.createElement("td");
    skillsTd.textContent = job.mandatorySkills.join(", ");

    const actionTd = document.createElement("td");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-primary btn-sm";
    btn.textContent = "Check";
    btn.addEventListener("click", function () {
      openCheckerForJob(job.id);
    });
    actionTd.appendChild(btn);

    tr.appendChild(roleTd);
    tr.appendChild(trackTd);
    tr.appendChild(locTd);
    tr.appendChild(payTd);
    tr.appendChild(skillsTd);
    tr.appendChild(actionTd);
    table.appendChild(tr);
  }
}

function renderExplorer() {
  const list = getFilteredJobs();
  const grid = document.getElementById("jobs-grid");
  const tableCard = document.getElementById("table-card");
  const emptyBox = document.getElementById("empty-box");

  const label = list.length === 1 ? "posting" : "postings";
  document.getElementById("result-text").textContent = "Showing " + list.length + " " + label;
  document.getElementById("nav-count").textContent = list.length + " " + label;

  if (list.length === 0) {
    grid.style.display = "none";
    tableCard.style.display = "none";
    emptyBox.style.display = "block";
    return;
  }

  emptyBox.style.display = "none";
  if (currentView === "cards") {
    grid.innerHTML = "";
    for (let job of list) {
      grid.appendChild(createJobCard(job));
    }
    grid.style.display = "grid";
    tableCard.style.display = "none";
  } else {
    renderTable(list);
    grid.style.display = "none";
    tableCard.style.display = "block";
  }
}

function clearFilters() {
  activeTrack = "All";
  document.getElementById("search-input").value = "";
  document.getElementById("payment-select").value = "All";
  updateTrackButtons();
  renderExplorer();
}

function setTrack(trackName) {
  activeTrack = trackName;
  updateTrackButtons();
  renderExplorer();
}

function setView(viewName) {
  currentView = viewName;
  const cardsBtn = document.getElementById("btn-cards");
  const tableBtn = document.getElementById("btn-table");
  if (viewName === "cards") {
    cardsBtn.className = "btn btn-primary btn-sm";
    tableBtn.className = "btn btn-sm";
  } else {
    cardsBtn.className = "btn btn-sm";
    tableBtn.className = "btn btn-primary btn-sm";
  }
  renderExplorer();
}

document.getElementById("search-input").addEventListener("input", renderExplorer);
document.getElementById("payment-select").addEventListener("change", renderExplorer);
document.getElementById("track-all").addEventListener("click", function () { setTrack("All"); });
document.getElementById("track-data").addEventListener("click", function () { setTrack("Data / BI"); });
document.getElementById("track-frontend").addEventListener("click", function () { setTrack("Frontend"); });
document.getElementById("track-backend").addEventListener("click", function () { setTrack("Backend / Full-Stack"); });
document.getElementById("track-qa").addEventListener("click", function () { setTrack("QA / IT Support"); });
document.getElementById("btn-cards").addEventListener("click", function () { setView("cards"); });
document.getElementById("btn-table").addEventListener("click", function () { setView("table"); });
document.getElementById("btn-clear").addEventListener("click", clearFilters);
document.getElementById("btn-empty-clear").addEventListener("click", clearFilters);

loadPendingFilters();
renderExplorer();
