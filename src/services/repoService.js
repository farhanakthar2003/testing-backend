// Service layer for repository operations and risk summary views.
const repos = require('../data/repos');
const pullRequests = require('../data/pullRequests');
const predictions = require('../data/predictions');

function getAllRepos() {
  return repos;
}

function getRepoById(id) {
  return repos.find((repo) => repo.id === id) || null;
}

function addRepo(data) {
  const repo = {
    id: data.id || `r${Date.now()}`,
    name: data.name,
    owner: data.owner,
    defaultBranch: data.defaultBranch || 'main',
    visibility: data.visibility || 'private',
    createdAt: new Date().toISOString()
  };

  repos.push(repo);
  return repo;
}

function getRepoRiskSummary(id) {
  const repo = getRepoById(id);
  if (!repo) return null;

  const repoPRs = pullRequests.filter((pr) => pr.repoId === id);
  const prIds = new Set(repoPRs.map((pr) => pr.id));
  const repoPredictions = predictions.filter((pred) => prIds.has(pred.prId));

  const counts = { high: 0, medium: 0, low: 0 };
  repoPredictions.forEach((pred) => {
    if (counts[pred.riskLevel] !== undefined) {
      counts[pred.riskLevel] += 1;
    }
  });

  return {
    repoId: repo.id,
    repoName: repo.name,
    totalPRs: repoPRs.length,
    openPRs: repoPRs.filter((pr) => pr.status === 'open').length,
    mergedPRs: repoPRs.filter((pr) => pr.status === 'merged').length,
    riskBreakdown: counts,
    latestPrediction: repoPredictions[repoPredictions.length - 1] || null
  };
}

module.exports = {
  getAllRepos,
  getRepoById,
  addRepo,
  getRepoRiskSummary
};
