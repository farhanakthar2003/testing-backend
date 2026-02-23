// In-memory dummy history data for chat sessions.
const history = [
  {
    id: 'h1',
    userId: 'u1',
    sessionId: 's1',
    messages: [
      { role: 'user', content: 'Summarize the quarterly report.' },
      { role: 'assistant', content: 'The quarterly report shows 12% growth in revenue and stable operating costs.' },
      { role: 'user', content: 'List action items from this summary.' },
      { role: 'assistant', content: '1) Expand APAC sales. 2) Improve onboarding. 3) Reduce support ticket backlog.' }
    ],
    createdAt: '2026-01-02T11:00:00.000Z'
  },
  {
    id: 'h2',
    userId: 'u2',
    sessionId: 's2',
    messages: [
      { role: 'user', content: 'Draft a welcome email for new users.' },
      { role: 'assistant', content: 'Subject: Welcome! We are glad to have you. Here is how to get started...' }
    ],
    createdAt: '2026-01-04T08:20:00.000Z'
  },
  {
    id: 'h3',
    userId: 'u3',
    sessionId: 's3',
    messages: [
      { role: 'user', content: 'Create API test cases for login flow.' },
      { role: 'assistant', content: 'Include valid login, invalid password, missing fields, and token verification tests.' }
    ],
    createdAt: '2026-01-08T13:45:00.000Z'
  },
  {
    id: 'h4',
    userId: 'u4',
    sessionId: 's4',
    messages: [
      { role: 'user', content: 'Generate release notes from commit messages.' },
      { role: 'assistant', content: 'Release notes: feature updates, bug fixes, and performance improvements.' }
    ],
    createdAt: '2026-01-11T17:10:00.000Z'
  }
];

module.exports = history;
