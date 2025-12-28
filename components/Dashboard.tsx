
import React, { useState, useEffect, useMemo } from 'react';
import BodySilhouette from './BodySilhouette';
import WeightTrendChart from './WeightTrendChart';
import CalorieIntake from './CalorieIntake';
import TodoList from './TodoList';
import Calendar from './Calendar';
import { generateTodos, estimateCalories } from '../services/geminiService';
import { type UserData, type Todo, type WeightDataPoint, type BodyMeasurements, type FoodLogItem } from '../types';

interface DashboardProps {
  userData: UserData;
}

const Dashboard: React.FC<DashboardProps> = ({ userData }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loadingTodos, setLoadingTodos] = useState(true);
  const [weightHistory, setWeightHistory] = useState<WeightDataPoint[]>([]);
  const [foodLog, setFoodLog] = useState<FoodLogItem[]>([]);
  const [isEstimatingCals, setIsEstimatingCals] = useState(false);
  const [completedDays, setCompletedDays] = useState<Set<string>>(new Set());

  const [bodyMeasurements, setBodyMeasurements] = useState<BodyMeasurements>({
    height: userData.height || 170,
    weight: userData.weight || 70,
    chest: userData.chest || 95,
    waist: userData.waist || 80,
    hips: userData.hips || 95,
  });

  const [plan, setPlan] = useState({
    intake: 2000, // kcal
    exercise: 30, // minutes
  });

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoadingTodos(true);
      const generatedTodos = await generateTodos(userData);
      const initialTodos = generatedTodos.map((item, index) => ({
        id: index + 1,
        text: item.todo,
        completed: false,
      }));
      setTodos(initialTodos);

      const today = new Date();
      const formattedDate = `${today.getMonth() + 1}/${today.getDate()}`;
      if (userData.weight) {
        setWeightHistory([{ date: formattedDate, weight: userData.weight }]);
      }
      setLoadingTodos(false);
    };

    fetchInitialData();
  }, [userData]);

  const handleMeasurementsChange = (newMeasurements: BodyMeasurements) => {
    setBodyMeasurements(newMeasurements);
  };

  const handleAddWeight = (newWeight: number) => {
    const today = new Date();
    const formattedDate = `${today.getMonth() + 1}/${today.getDate()}`;
    const newEntry: WeightDataPoint = { date: formattedDate, weight: newWeight };

    const todayIndex = weightHistory.findIndex(entry => entry.date === formattedDate);
    if (todayIndex !== -1) {
      const updatedHistory = [...weightHistory];
      updatedHistory[todayIndex] = newEntry;
      setWeightHistory(updatedHistory);
    } else {
      setWeightHistory(prev => [...prev, newEntry]);
    }
    
    // Sync weight back to the main body measurements state for predictions
    setBodyMeasurements(prev => ({ ...prev, weight: newWeight }));
  };

  const handleAddFood = async (foodText: string) => {
    setIsEstimatingCals(true);
    const calories = await estimateCalories(foodText);
    const newFoodItem: FoodLogItem = {
      id: new Date().toISOString(),
      text: foodText,
      calories,
    };
    setFoodLog(prev => [...prev, newFoodItem]);
    setIsEstimatingCals(false);
  };

  const handleToggleTodo = (id: number) => {
    const newTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(newTodos);

    const completedCount = newTodos.filter(t => t.completed).length;
    const today = new Date().toISOString().split('T')[0]; // "YYYY-MM-DD"

    setCompletedDays(prev => {
      const newCompletedDays = new Set(prev);
      if (completedCount === newTodos.length && newTodos.length > 0) {
        newCompletedDays.add(today);
      } else {
        newCompletedDays.delete(today);
      }
      return newCompletedDays;
    });
  };

  const totalCalories = useMemo(() => {
    return foodLog.reduce((sum, item) => sum + item.calories, 0);
  }, [foodLog]);

  return (
    <div className="w-full max-w-6xl mx-auto bg-white/50 rounded-2xl shadow-sm border border-neutral-200/80 p-6 md:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Left Column */}
        <div className="lg:col-span-1 flex flex-col items-center justify-start p-6 bg-neutral-100/60 rounded-xl space-y-4">
          <BodySilhouette measurements={bodyMeasurements} onMeasurementsChange={handleMeasurementsChange} />
          <Calendar completedDays={completedDays} />
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
          <WeightTrendChart 
            data={weightHistory} 
            onAddWeight={handleAddWeight} 
            plan={plan}
            setPlan={setPlan}
            bodyData={{...bodyMeasurements, gender: userData.gender, age: 30}} // age is assumed
          />
          <CalorieIntake 
            foodLog={foodLog} 
            onAddFood={handleAddFood}
            totalCalories={totalCalories}
            targetCalories={plan.intake}
            isLoading={isEstimatingCals}
          />
          <TodoList todos={todos} onToggleTodo={handleToggleTodo} loading={loadingTodos} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
