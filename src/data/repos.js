// In-memory repository data used by repo and PR APIs.
const repos = [
  {
    id: 'r1',
    name: 'ai-deploy-core',
    owner: 'platform-team',
    defaultBranch: 'main',
    visibility: 'private',
    createdAt: '2026-01-10T09:00:00.000Z'
  },
  {
    id: 'r2',
    name: 'ai-risk-dashboard',
    owner: 'frontend-team',
    defaultBranch: 'develop',
    visibility: 'private',
    createdAt: '2026-01-12T11:30:00.000Z'
  },
  {
    id: 'r3',
    name: 'ai-webhook-bridge',
    owner: 'integrations-team',
    defaultBranch: 'main',
    visibility: 'public',
    createdAt: '2026-01-15T14:45:00.000Z'
  }
];

module.exports = repos;
