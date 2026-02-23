// In-memory prediction records generated from PR risk analysis.
const predictions = [
  {
    id: 'pred1',
    prId: 'pr101',
    riskLevel: 'low',
    deploymentScore: 86,
    estimatedFixTimeHours: 2,
    reasons: ['Balanced PR size and reviewer coverage'],
    createdAt: '2026-02-10T10:05:00.000Z'
  },
  {
    id: 'pred2',
    prId: 'pr102',
    riskLevel: 'medium',
    deploymentScore: 72,
    estimatedFixTimeHours: 4,
    reasons: ['Targets main branch with only one reviewer'],
    createdAt: '2026-02-11T09:20:00.000Z'
  },
  {
    id: 'pred3',
    prId: 'pr103',
    riskLevel: 'low',
    deploymentScore: 84,
    estimatedFixTimeHours: 2,
    reasons: ['Good reviewer coverage and linked issue'],
    createdAt: '2026-02-12T13:35:00.000Z'
  }
];

module.exports = predictions;
