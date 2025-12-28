import React, { useState, useEffect } from 'react';
import { OnboardingStep, type UserData, type Gender, type Goal } from '../types';

interface OnboardingProps {
  onComplete: (userData: UserData) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState<OnboardingStep>(OnboardingStep.AskHeight);
  const [userData, setUserData] = useState<UserData>({
    height: null,
    weight: null,
    gender: null,
    availableTime: null,
    goal: null,
  });
  const [currentValue, setCurrentValue] = useState('');
  const [error, setError] = useState('');

  const questions: Record<OnboardingStep, string> = {
    [OnboardingStep.AskHeight]: "你的身高是多少？ (cm)",
    [OnboardingStep.AskWeight]: "你现在的体重是？ (kg)",
    [OnboardingStep.AskGender]: "你的生理性别是？",
    [OnboardingStep.AskTime]: "你每天大概有多少分钟可以用来走路或运动？",
    [OnboardingStep.AskGoal]: "你更在意以下哪个目标？",
    [OnboardingStep.Completed]: "",
  };

  // FIX: Refactored handleNext to remove the incorrectly typed `processedValue` variable and fix state updates.
  const handleNext = () => {
    setError('');

    switch (step) {
      case OnboardingStep.AskHeight:
      case OnboardingStep.AskWeight:
      case OnboardingStep.AskTime:
        const numValue = parseFloat(currentValue);
        if (isNaN(numValue) || numValue <= 0) {
          setError('请输入一个有效的正数。');
          return;
        }
        setUserData(prev => ({ ...prev, [step === OnboardingStep.AskHeight ? 'height' : step === OnboardingStep.AskWeight ? 'weight' : 'availableTime']: numValue }));
        break;
      
      case OnboardingStep.AskGender:
        if (!['male', 'female', 'preferNotToSay'].includes(currentValue)) {
            // This case is handled by button clicks, so it's a fallback.
            return;
        }
        setUserData(prev => ({ ...prev, gender: currentValue as Gender }));
        break;

      case OnboardingStep.AskGoal:
        if (!['weightLoss', 'bodyShape', 'mentalState'].includes(currentValue)) {
            // This case is handled by button clicks, so it's a fallback.
            return;
        }
        setUserData(prev => ({ ...prev, goal: currentValue as Goal }));
        break;
    }
    
    const nextStep = step + 1;
    setStep(nextStep);
    setCurrentValue('');
  };

  useEffect(() => {
    if(step === OnboardingStep.AskGender || step === OnboardingStep.AskGoal) {
        if(currentValue) handleNext();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentValue]);


  useEffect(() => {
      if (step === OnboardingStep.Completed) {
        onComplete(userData);
      }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);


  const renderInput = () => {
    switch (step) {
      case OnboardingStep.AskHeight:
      case OnboardingStep.AskWeight:
      case OnboardingStep.AskTime:
        return (
          <div className="flex flex-col items-center">
            <input
              type="number"
              value={currentValue}
              onChange={(e) => setCurrentValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleNext()}
              className="mt-6 text-2xl text-center bg-transparent border-b-2 border-neutral-300 focus:border-neutral-500 focus:outline-none w-48 transition-colors"
              autoFocus
            />
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            <button
              onClick={handleNext}
              className="mt-8 px-6 py-2 text-neutral-600 border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors"
            >
              继续
            </button>
          </div>
        );
      case OnboardingStep.AskGender:
        return (
          <div className="mt-6 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button onClick={() => setCurrentValue('male')} className="px-6 py-2 text-neutral-600 border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors w-40">男</button>
            <button onClick={() => setCurrentValue('female')} className="px-6 py-2 text-neutral-600 border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors w-40">女</button>
            <button onClick={() => setCurrentValue('preferNotToSay')} className="px-6 py-2 text-neutral-600 border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors w-40">不愿意说</button>
          </div>
        );
      case OnboardingStep.AskGoal:
        return (
          <div className="mt-6 flex flex-col space-y-4">
            <button onClick={() => setCurrentValue('weightLoss')} className="px-6 py-3 text-neutral-600 border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors w-64 text-left">体重下降</button>
            <button onClick={() => setCurrentValue('bodyShape')} className="px-6 py-3 text-neutral-600 border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors w-64 text-left">体型变化</button>
            <button onClick={() => setCurrentValue('mentalState')} className="px-6 py-3 text-neutral-600 border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors w-64 text-left">精神状态</button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto text-center p-8 transition-opacity duration-500">
      <h1 className="text-3xl text-neutral-700">{questions[step]}</h1>
      {renderInput()}
    </div>
  );
};

export default Onboarding;