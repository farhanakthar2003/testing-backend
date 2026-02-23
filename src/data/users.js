// In-memory dummy users data for authentication and user management.
const users = [
  {
    id: 'u1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    password: 'password123',
    role: 'admin',
    createdAt: '2025-12-01T10:15:00.000Z'
  },
  {
    id: 'u2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    password: 'password123',
    role: 'user',
    createdAt: '2025-12-05T14:30:00.000Z'
  },
  {
    id: 'u3',
    name: 'Carla Mendes',
    email: 'carla@example.com',
    password: 'password123',
    role: 'user',
    createdAt: '2025-12-07T09:00:00.000Z'
  },
  {
    id: 'u4',
    name: 'Daniel Lee',
    email: 'daniel@example.com',
    password: 'password123',
    role: 'moderator',
    createdAt: '2025-12-10T16:45:00.000Z'
  }
];

module.exports = users;
