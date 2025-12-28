import React, { useState } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import { type UserData, OnboardingStep } from './types';

const App: React.FC = () => {
  const [onboardingStep, setOnboardingStep] = useState<OnboardingStep>(OnboardingStep.AskHeight);
  const [userData, setUserData] = useState<UserData>({
    height: null,
    weight: null,
    gender: null,
    availableTime: null,
    goal: null,
  });

  const handleOnboardingComplete = (finalUserData: UserData) => {
    setUserData(finalUserData);
    setOnboardingStep(OnboardingStep.Completed);
  };
  
  const renderContent = () => {
    if (onboardingStep !== OnboardingStep.Completed) {
        return <Onboarding onComplete={handleOnboardingComplete} />;
    }
    return <Dashboard userData={userData} />;
  }

  return (
    <div className="min-h-screen font-sans text-neutral-800 flex items-center justify-center p-4">
      {renderContent()}
    </div>
  );
};

export default App;