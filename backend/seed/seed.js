require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Interview = require('../models/Interview');

const users = [
  { name: 'Harsh', email: 'harsh@prepjournal.dev', password: 'password123' },
  { name: 'Kanishka', email: 'kanishka@prepjournal.dev', password: 'password123' },
  { name: 'Arjun', email: 'arjun@prepjournal.dev', password: 'password123' },
];

const buildInterviews = (userId) => [
  {
    user: userId,
    company: 'Google',
    role: 'Software Engineer Intern',
    interviewDate: new Date('2025-09-12'),
    difficulty: 'Hard',
    result: 'Offer',
    notes: 'Focused on clean code and edge cases. Interviewers were friendly and gave hints.',
    rounds: [
      {
        roundType: 'Online Assessment',
        difficulty: 'Medium',
        notes: 'Two DSA problems, 90 minutes.',
        questions: [
          {
            question: 'Find the longest substring without repeating characters',
            myAnswer: 'Used sliding window with a hash set to track seen characters.',
            topic: 'Arrays',
            difficulty: 'Medium',
            notes: 'Remember to update the window start pointer correctly.',
          },
        ],
      },
      {
        roundType: 'Technical',
        difficulty: 'Hard',
        notes: 'Focused on system thinking and optimization.',
        questions: [
          {
            question: 'Design a rate limiter',
            myAnswer: 'Explained token bucket and sliding window log approaches.',
            topic: 'System Design',
            difficulty: 'Hard',
            notes: 'Should have discussed distributed rate limiting earlier.',
          },
        ],
      },
    ],
  },
  {
    user: userId,
    company: 'Microsoft',
    role: 'SDE 1',
    interviewDate: new Date('2025-11-03'),
    difficulty: 'Medium',
    result: 'Rejected',
    notes: 'Struggled a bit with the behavioral round, technical rounds went well.',
    rounds: [
      {
        roundType: 'Technical',
        difficulty: 'Medium',
        notes: 'Tree and graph problems.',
        questions: [
          {
            question: 'Serialize and deserialize a binary tree',
            myAnswer: 'Used preorder traversal with null markers.',
            topic: 'Trees',
            difficulty: 'Medium',
            notes: '',
          },
        ],
      },
      {
        roundType: 'HR',
        difficulty: 'Easy',
        notes: 'Standard culture fit questions.',
        questions: [
          {
            question: 'Tell me about a time you disagreed with a teammate',
            myAnswer: 'Talked about a code review disagreement resolved through data.',
            topic: 'Behavioral',
            difficulty: 'Easy',
            notes: 'Keep answers more concise next time.',
          },
        ],
      },
    ],
  },
  {
    user: userId,
    company: 'Amazon',
    role: 'SDE 1',
    interviewDate: new Date('2026-01-20'),
    difficulty: 'Medium',
    result: 'In Progress',
    notes: 'Waiting on the final decision after the bar raiser round.',
    rounds: [
      {
        roundType: 'System Design',
        difficulty: 'Medium',
        notes: 'Discussed a URL shortener design.',
        questions: [
          {
            question: 'Design a URL shortening service',
            myAnswer: 'Covered hashing scheme, database schema, and caching layer.',
            topic: 'System Design',
            difficulty: 'Medium',
            notes: 'Forgot to mention analytics tracking.',
          },
        ],
      },
    ],
  },
];

const seedDatabase = async () => {
  await connectDB();

  console.log('Clearing existing data...');
  await Interview.deleteMany({});
  await User.deleteMany({ email: { $in: users.map((u) => u.email) } });

  console.log('Creating users and sample interviews...');
  for (const userData of users) {
    const user = await User.create(userData);
    const interviews = buildInterviews(user._id);
    await Interview.insertMany(interviews);
    console.log(`Seeded ${interviews.length} interviews for ${user.name}`);
  }

  console.log('Seeding complete.');
  await mongoose.connection.close();
  process.exit(0);
};

seedDatabase().catch((error) => {
  console.error('Seeding failed:', error);
  process.exit(1);
});
