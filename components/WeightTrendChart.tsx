
import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { type WeightDataPoint, type Gender } from '../types';

interface WeightTrendChartProps {
    data: WeightDataPoint[];
    onAddWeight: (weight: number) => void;
    plan: { intake: number; exercise: number; };
    setPlan: (plan: { intake: number; exercise: number; }) => void;
    bodyData: { weight: number, height: number, gender: Gender | null, age: number };
}

const WeightTrendChart: React.FC<WeightTrendChartProps> = ({ data, onAddWeight, plan, setPlan, bodyData }) => {
  const [showInput, setShowInput] = useState(false);
  const [newWeight, setNewWeight] = useState('');

  const handleSaveWeight = () => {
    const weightValue = parseFloat(newWeight);
    if (!isNaN(weightValue) && weightValue > 0) {
      onAddWeight(weightValue);
      setNewWeight('');
      setShowInput(false);
    }
  };

  const handlePlanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPlan({
      ...plan,
      [name]: value === '' ? 0 : parseInt(value, 10)
    });
  };
  
  const predictionData = useMemo(() => {
    if (!bodyData.weight || !bodyData.height || !bodyData.gender) return [];
    
    // 1. Calculate BMR (Harris-Benedict Equation)
    let bmr;
    if (bodyData.gender === 'male') {
      bmr = 88.362 + (13.397 * bodyData.weight) + (4.799 * bodyData.height) - (5.677 * bodyData.age);
    } else {
      bmr = 447.593 + (9.247 * bodyData.weight) + (3.098 * bodyData.height) - (4.330 * bodyData.age);
    }

    // 2. Calculate TDEE (Total Daily Energy Expenditure)
    const exerciseLevel = plan.exercise < 30 ? 1.2 : plan.exercise < 60 ? 1.375 : 1.55;
    const tdee = bmr * exerciseLevel;

    // 3. Calculate daily deficit and predicted weight loss
    const dailyDeficit = tdee - plan.intake;
    const dailyWeightLossKg = dailyDeficit / 7700; // 7700 kcal per kg of fat

    // 4. Generate prediction for the next 30 days
    const prediction: WeightDataPoint[] = [];
    let currentWeight = bodyData.weight;
    
    const today = new Date();
    // Start prediction from the last known actual weight date if available
    if (data.length > 0) {
        currentWeight = data[data.length - 1].weight;
    }

    for (let i = 0; i < 30; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        const formattedDate = `${date.getMonth() + 1}/${date.getDate()}`;
        prediction.push({ date: formattedDate, weight: parseFloat(currentWeight.toFixed(2)) });
        currentWeight -= dailyWeightLossKg;
    }
    return prediction;

  }, [plan, bodyData, data]);


  return (
    <div className="p-4 md:p-6 bg-neutral-100/60 rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-medium text-neutral-700">体重趋势与预测</h2>
        <button 
          onClick={() => setShowInput(!showInput)}
          className="text-2xl text-neutral-500 hover:text-neutral-800 transition-colors px-2"
          aria-label="记录今日体重"
        >
          +
        </button>
      </div>
      
      {/* Plan Inputs */}
       <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm text-neutral-500">每日计划摄入 (kcal)</label>
            <input type="number" name="intake" value={plan.intake === 0 ? '' : plan.intake} onChange={handlePlanChange} className="w-full p-2 text-base bg-white/80 border border-neutral-300 rounded-md focus:outline-none focus:border-neutral-500"/>
          </div>
          <div>
            <label className="text-sm text-neutral-500">每日计划运动 (分钟)</label>
            <input type="number" name="exercise" value={plan.exercise === 0 ? '' : plan.exercise} onChange={handlePlanChange} className="w-full p-2 text-base bg-white/80 border border-neutral-300 rounded-md focus:outline-none focus:border-neutral-500"/>
          </div>
       </div>

      {showInput && (
        <div className="flex items-center space-x-2 mb-4">
          <input type="number" value={newWeight} onChange={(e) => setNewWeight(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSaveWeight()} className="w-full p-2 text-base bg-white/80 border border-neutral-300 rounded-md focus:outline-none focus:border-neutral-500" placeholder="输入今日体重 (kg)" autoFocus/>
          <button onClick={handleSaveWeight} className="px-4 py-2 text-neutral-600 bg-white border border-neutral-300 rounded-md hover:bg-neutral-50 transition-colors">保存</button>
        </div>
      )}

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
            <XAxis dataKey="date" stroke="#a3a3a3" />
            <YAxis domain={['dataMin - 3', 'dataMax + 3']} stroke="#a3a3a3" allowDecimals={true} />
            <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', borderColor: '#e5e5e5', borderRadius: '0.5rem' }} />
            <Legend />
            <Line name="实际体重" type="monotone" dataKey="weight" data={data} stroke="#525252" strokeWidth={2} dot={{ r: 4, fill: '#525252' }} activeDot={{ r: 6 }} />
            <Line name="预测趋势" type="monotone" dataKey="weight" data={predictionData} stroke="#a3a3a3" strokeDasharray="5 5" dot={false} activeDot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WeightTrendChart;
