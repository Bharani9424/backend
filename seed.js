require('dotenv').config();

const mongoose = require('mongoose');
const Note = require('./models/note.model');

const sampleNotes = [
  {
    title: 'Welcome',
    content: 'This is your first note.',
    category: 'General',
  },
  {
    title: 'Project planning',
    content: 'Break the next release into small milestones.',
    category: 'Work',
  },
  {
    title: 'Shopping list',
    content: 'Milk, bread, and coffee.',
    category: 'Personal',
  },
  {
    title: 'API improvement',
    content: 'Add pagination to the notes endpoint.',
    category: 'Ideas',
  },
  {
    title: 'Weekly review',
    content: 'Review completed tasks and plan the coming week.',
    category: 'Personal',
  },
];

async function seed() {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is not configured');
  }

  await mongoose.connect(process.env.MONGO_URI);
  const insertedNotes = await Note.insertMany(sampleNotes);
  console.log(`Seeded ${insertedNotes.length} notes`);
}

seed()
  .catch((error) => {
    console.error('Failed to seed notes:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
