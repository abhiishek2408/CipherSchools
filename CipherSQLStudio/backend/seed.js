const mongoose = require('mongoose');
const Assignment = require('./src/models/Assignment');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI;

const seedAssignments = [
  {
    title: 'Simple SELECT',
    description: 'Easy',
    question: 'Write a query to select all users.',
    sampleTables: [
      {
        tableName: 'users',
        columns: [
          { columnName: 'id', dataType: 'INTEGER' },
          { columnName: 'name', dataType: 'TEXT' }
        ],
        rows: [
          { id: 1, name: 'Alice' },
          { id: 2, name: 'Bob' }
        ]
      }
    ],
    expectedOutput: {
      type: 'table',
      value: [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' }
      ]
    }
  }
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  await Assignment.deleteMany({});
  await Assignment.insertMany(seedAssignments);
  console.log('Seeded assignments!');
  await mongoose.disconnect();
}

seed();
