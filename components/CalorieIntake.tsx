
import React, { useState } from 'react';
import { FoodLogItem } from '../types';

interface CalorieIntakeProps {
  foodLog: FoodLogItem[];
  onAddFood: (foodText: string) => Promise<void>;
  totalCalories: number;
  targetCalories: number;
  isLoading: boolean;
}

const CalorieIntake: React.FC<CalorieIntakeProps> = ({ foodLog, onAddFood, totalCalories, targetCalories, isLoading }) => {
  const [foodInput, setFoodInput] = useState('');
  const progress = Math.min((totalCalories / (targetCalories || 2000)) * 100, 100);

  const handleAddClick = () => {
    if (foodInput.trim()) {
      onAddFood(foodInput);
      setFoodInput('');
    }
  };

  return (
    <div className="p-4 md:p-6 bg-neutral-100/60 rounded-xl">
      <h2 className="text-lg font-medium text-neutral-700 mb-4">今日摄入</h2>
      <div className="flex items-center space-x-2">
        <input
          type="text"
          value={foodInput}
          onChange={(e) => setFoodInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAddClick()}
          className="text-base bg-white/80 border border-neutral-300 rounded-md p-2 focus:outline-none focus:border-neutral-500 w-full"
          placeholder="例如: 一碗米饭, 一份番茄炒蛋"
          disabled={isLoading}
        />
        <button
          onClick={handleAddClick}
          className="px-4 py-2 text-neutral-600 bg-white border border-neutral-300 rounded-md hover:bg-neutral-50 transition-colors disabled:opacity-50"
          disabled={isLoading}
        >
          {isLoading ? '...' : '添加'}
        </button>
      </div>
      
      <div className="mt-4">
        <div className="flex justify-between items-baseline">
            <span className="text-2xl font-light text-neutral-800">{totalCalories}</span>
            <span className="text-neutral-400 text-base">/ {targetCalories} kcal</span>
        </div>
        <div className="mt-2 w-full bg-neutral-200/80 rounded-full h-2.5">
          <div 
            className="bg-neutral-500 h-2.5 rounded-full transition-all duration-300" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="mt-4 space-y-2 max-h-32 overflow-y-auto">
        {foodLog.map(item => (
            <div key={item.id} className="text-sm flex justify-between p-2 bg-white/50 rounded-md">
                <span className="text-neutral-600">{item.text}</span>
                <span className="font-medium text-neutral-700">{item.calories} kcal</span>
            </div>
        ))}
      </div>
    </div>
  );
};

export default CalorieIntake;
