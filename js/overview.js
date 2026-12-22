function goToExplorerWithSearch(text) {
  localStorage.setItem("pendingSearch", text);
  localStorage.setItem("pendingTrack", "All");
  window.location = "explorer.html";
}

function goToExplorerWithTrack(trackName) {
  localStorage.setItem("pendingTrack", trackName);
  localStorage.setItem("pendingSearch", "");
  window.location = "explorer.html";
}

function renderOverviewStats() {
  let paidCount = 0;
  let notStatedCount = 0;

  for (let job of JOBS) {
    if (job.paymentStatus === "Paid") {
      paidCount = paidCount + 1;
    } else {
      notStatedCount = notStatedCount + 1;
    }
  }

  const paidPercent = Math.round((paidCount / JOBS.length) * 100);
  document.getElementById("nav-summary").textContent = JOBS.length + " postings";
  document.getElementById("stat-postings").textContent = JOBS.length;
  document.getElementById("stat-paid-pct").textContent = paidPercent + "%";
  document.getElementById("stat-paid-sub").textContent =
    paidCount + " Paid · " + notStatedCount + " Not Stated";
}

function renderEmployers() {
  const list = document.getElementById("employer-list");
  list.innerHTML = "";

  for (let company of COMPANIES) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "employer-pill";

    const img = document.createElement("img");
    img.src = company.logo;
    img.alt = company.name + " logo";
    img.className = "employer-logo";

    const label = document.createElement("span");
    label.textContent = company.name;

    btn.appendChild(img);
    btn.appendChild(label);
    btn.addEventListener("click", function () {
      goToExplorerWithSearch(company.name);
    });
    list.appendChild(btn);
  }
}

function renderTracks() {
  const grid = document.getElementById("tracks-grid");
  grid.innerHTML = "";

  for (let track of TRACKS) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "track-card";

    const top = document.createElement("div");
    top.className = "track-top";

    const title = document.createElement("h3");
    title.textContent = track.name;

    const count = document.createElement("span");
    count.className = "track-count";
    const total = countJobsInTrack(track.name);
    count.textContent = total + " roles";

    top.appendChild(title);
    top.appendChild(count);

    const desc = document.createElement("p");
    desc.className = "muted";
    desc.textContent = track.description;

    const tagRow = document.createElement("div");
    tagRow.className = "tag-row";
    for (let skill of track.sampleSkills) {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = skill;
      tagRow.appendChild(tag);
    }

    card.appendChild(top);
    card.appendChild(desc);
    card.appendChild(tagRow);
    card.addEventListener("click", function () {
      goToExplorerWithTrack(track.name);
    });
    grid.appendChild(card);
  }
}

function setupOverviewEvents() {
  const form = document.getElementById("hero-search-form");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const keyword = document.getElementById("hero-search-input").value.trim();
    goToExplorerWithSearch(keyword);
  });

  document.getElementById("quick-sql").addEventListener("click", function () {
    goToExplorerWithSearch("SQL");
  });
  document.getElementById("quick-html").addEventListener("click", function () {
    goToExplorerWithSearch("HTML/CSS");
  });
  document.getElementById("quick-js").addEventListener("click", function () {
    goToExplorerWithSearch("JavaScript");
  });
  document.getElementById("quick-python").addEventListener("click", function () {
    goToExplorerWithSearch("Python");
  });
  document.getElementById("quick-node").addEventListener("click", function () {
    goToExplorerWithSearch("Node.js");
  });
}

renderOverviewStats();
renderEmployers();
renderTracks();
setupOverviewEvents();
