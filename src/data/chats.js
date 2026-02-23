// In-memory dummy chat data for AI message/response testing.
const chats = [
  {
    id: 'c1',
    sessionId: 's1',
    userId: 'u1',
    message: 'Summarize the quarterly report.',
    response: 'The quarterly report shows 12% growth in revenue and stable operating costs.',
    model: 'gpt-4o-mini',
    timestamp: '2026-01-02T11:00:00.000Z'
  },
  {
    id: 'c2',
    sessionId: 's1',
    userId: 'u1',
    message: 'List action items from this summary.',
    response: '1) Expand APAC sales. 2) Improve onboarding. 3) Reduce support ticket backlog.',
    model: 'gpt-4o-mini',
    timestamp: '2026-01-02T11:02:00.000Z'
  },
  {
    id: 'c3',
    sessionId: 's2',
    userId: 'u2',
    message: 'Draft a welcome email for new users.',
    response: 'Subject: Welcome! We are glad to have you. Here is how to get started...',
    model: 'gpt-4o',
    timestamp: '2026-01-04T08:20:00.000Z'
  },
  {
    id: 'c4',
    sessionId: 's3',
    userId: 'u3',
    message: 'Create API test cases for login flow.',
    response: 'Include valid login, invalid password, missing fields, and token verification tests.',
    model: 'gpt-4o-mini',
    timestamp: '2026-01-08T13:45:00.000Z'
  }
];

module.exports = chats;
