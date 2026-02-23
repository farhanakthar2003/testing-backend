// Service layer for pull request data operations.
const pullRequests = require('../data/pullRequests');

function getAllPRs(filters = {}) {
  const { repoId, status, targetBranch, author } = filters;

  return pullRequests.filter((pr) => {
    if (repoId && pr.repoId !== repoId) return false;
    if (status && pr.status !== status) return false;
    if (targetBranch && pr.targetBranch !== targetBranch) return false;
    if (author && pr.author !== author) return false;
    return true;
  });
}

function getPRById(id) {
  return pullRequests.find((pr) => pr.id === id) || null;
}

function createPR(data) {
  const now = new Date().toISOString();
  const pr = {
    id: data.id || `pr${Date.now()}`,
    repoId: data.repoId,
    title: data.title,
    description: data.description || '',
    author: data.author,
    targetBranch: data.targetBranch || 'main',
    sourceBranch: data.sourceBranch || 'feature/unknown',
    linesAdded: Number(data.linesAdded) || 0,
    linesDeleted: Number(data.linesDeleted) || 0,
    filesChanged: Number(data.filesChanged) || 0,
    hasConflicts: Boolean(data.hasConflicts),
    reviewers: Array.isArray(data.reviewers) ? data.reviewers : [],
    linkedIssues: Array.isArray(data.linkedIssues) ? data.linkedIssues : [],
    status: data.status || 'open',
    createdAt: now,
    updatedAt: now
  };

  pullRequests.push(pr);
  return pr;
}

function updatePR(id, data) {
  const index = pullRequests.findIndex((pr) => pr.id === id);
  if (index === -1) return null;

  const existing = pullRequests[index];
  const updated = {
    ...existing,
    ...data,
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString()
  };

  pullRequests[index] = updated;
  return updated;
}

function deletePR(id) {
  const index = pullRequests.findIndex((pr) => pr.id === id);
  if (index === -1) return null;

  return pullRequests.splice(index, 1)[0];
}

module.exports = {
  getAllPRs,
  getPRById,
  createPR,
  updatePR,
  deletePR
};
