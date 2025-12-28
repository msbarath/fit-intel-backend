import { User } from '@/types';

export function calculateBMI(weight: number, height: number): number {
  return Number((weight / Math.pow(height / 100, 2)).toFixed(1));
}

export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

export function calculateBMR(user: User): number {
  const { weight, height, age, gender } = user;
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
}

export function calculateTDEE(bmr: number, activityLevel: User['activityLevel']): number {
  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };
  return Math.round(bmr * multipliers[activityLevel]);
}

export function calculateMacros(calories: number, goal: User['goal']) {
  let proteinPercent = 0.3;
  let carbsPercent = 0.4;
  let fatPercent = 0.3;

  if (goal === 'gain_muscle') {
    proteinPercent = 0.35;
    carbsPercent = 0.45;
    fatPercent = 0.2;
  } else if (goal === 'lose_weight') {
    proteinPercent = 0.4;
    carbsPercent = 0.3;
    fatPercent = 0.3;
  }

  return {
    protein: Math.round((calories * proteinPercent) / 4),
    carbs: Math.round((calories * carbsPercent) / 4),
    fat: Math.round((calories * fatPercent) / 9),
  };
}

export function calculateTargetCalories(tdee: number, goal: User['goal']): number {
  if (goal === 'lose_weight') return Math.round(tdee - 500);
  if (goal === 'gain_muscle') return Math.round(tdee + 300);
  return tdee;
}

export function calculateWaterIntake(weight: number): number {
  return Math.round(weight * 35);
}
