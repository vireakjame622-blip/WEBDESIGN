function findCompanyById(companyId) {
  for (let company of COMPANIES) {
    if (company.id === companyId) {
      return company;
    }
  }
  return null;
}

function findJobById(jobId) {
  for (let job of JOBS) {
    if (job.id === jobId) {
      return job;
    }
  }
  return null;
}

function hasItem(list, value) {
  for (let item of list) {
    if (item === value) {
      return true;
    }
  }
  return false;
}

function countJobsInTrack(trackName) {
  let count = 0;
  for (let job of JOBS) {
    if (job.track === trackName) {
      count = count + 1;
    }
  }
  return count;
}

function calculateMatch(job, skillsList) {
  let earnedPoints = 0;
  let maxPoints = 0;
  let mandatoryMatched = 0;
  let preferredMatched = 0;
  const matched = [];
  const missingMandatory = [];
  const missingPreferred = [];

  for (let skill of job.mandatorySkills) {
    maxPoints = maxPoints + 2;
    if (hasItem(skillsList, skill)) {
      earnedPoints = earnedPoints + 2;
      mandatoryMatched = mandatoryMatched + 1;
      matched.push(skill + " (+2)");
    } else {
      missingMandatory.push(skill);
    }
  }

  for (let skill of job.preferredSkills) {
    maxPoints = maxPoints + 1;
    if (hasItem(skillsList, skill)) {
      earnedPoints = earnedPoints + 1;
      preferredMatched = preferredMatched + 1;
      matched.push(skill + " (+1)");
    } else {
      missingPreferred.push(skill);
    }
  }

  let percent = 0;
  if (maxPoints > 0) {
    percent = Math.round((earnedPoints / maxPoints) * 100);
  }

  return {
    percent: percent,
    earnedPoints: earnedPoints,
    maxPoints: maxPoints,
    mandatoryMatched: mandatoryMatched,
    preferredMatched: preferredMatched,
    matched: matched,
    missingMandatory: missingMandatory,
    missingPreferred: missingPreferred
  };
}
