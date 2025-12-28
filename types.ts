export enum OnboardingStep {
  AskHeight,
  AskWeight,
  AskGender,
  AskTime,
  AskGoal,
  Completed,
}

export type Gender = 'male' | 'female' | 'preferNotToSay';
export type Goal = 'weightLoss' | 'bodyShape' | 'mentalState';

export interface BodyMeasurements {
  height: number;
  weight: number;
  chest: number;
  waist: number;
  hips: number;
}

export interface UserData {
  height: number | null;
  weight: number | null;
  gender: Gender | null;
  availableTime: number | null;
  goal: Goal | null;
  chest?: number | null;
  waist?: number | null;
  hips?: number | null;
}

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export interface WeightDataPoint {
    date: string;
    weight: number;
}

export interface FoodLogItem {
  id: string;
  text: string;
  calories: number;
}