import { db } from './db';
import { seedExercises } from './seed-data';

export async function initializeDatabase() {
  const exerciseCount = await db.exercises.count();
  
  if (exerciseCount === 0) {
    await db.exercises.bulkAdd(seedExercises);
  }
}
