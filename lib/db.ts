import Dexie, { Table } from 'dexie';
import {
  User,
  Exercise,
  WorkoutPlan,
  WorkoutLog,
  NutritionPlan,
  WaterLog,
  SleepLog,
  Achievement,
  UserProgress,
} from '@/types';

export class FitIntelDB extends Dexie {
  users!: Table<User>;
  exercises!: Table<Exercise>;
  workoutPlans!: Table<WorkoutPlan>;
  workoutLogs!: Table<WorkoutLog>;
  nutritionPlans!: Table<NutritionPlan>;
  waterLogs!: Table<WaterLog>;
  sleepLogs!: Table<SleepLog>;
  achievements!: Table<Achievement>;
  userProgress!: Table<UserProgress>;

  constructor() {
    super('FitIntelDB');
    this.version(1).stores({
      users: 'id, email',
      exercises: 'id, category, difficulty, *muscleGroup',
      workoutPlans: 'id, userId, difficulty',
      workoutLogs: 'id, userId, date',
      nutritionPlans: 'id, userId, date',
      waterLogs: 'id, userId, date',
      sleepLogs: 'id, userId, date',
      achievements: 'id, userId, type, unlockedAt',
      userProgress: 'id, userId, date',
    });
  }
}

export const db = new FitIntelDB();
