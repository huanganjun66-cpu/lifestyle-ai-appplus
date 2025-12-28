
import React from 'react';
import { type BodyMeasurements } from '../types';

interface BodySilhouetteProps {
  measurements: BodyMeasurements;
  onMeasurementsChange: (measurements: BodyMeasurements) => void;
}

const BodySilhouette: React.FC<BodySilhouetteProps> = ({ measurements, onMeasurementsChange }) => {

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onMeasurementsChange({
      ...measurements,
      [name]: value === '' ? 0 : parseFloat(value),
    });
  };
  
  // Normalize measurements to a 0-1 scale based on height for consistent proportions
  const height = measurements.height || 1;
  const chestWidth = (measurements.chest / height) * 50;
  const waistWidth = (measurements.waist / height) * 45;
  const hipsWidth = (measurements.hips / height) * 50;

  // Define SVG points based on normalized widths
  const shoulderY = 45;
  const waistY = 80;
  const hipsY = 100;

  const shoulderLeftX = 50 - chestWidth / 2;
  const shoulderRightX = 50 + chestWidth / 2;

  const waistLeftX = 50 - waistWidth / 2;
  const waistRightX = 50 + waistWidth / 2;

  const hipsLeftX = 50 - hipsWidth / 2;
  const hipsRightX = 50 + hipsWidth / 2;


  const renderInput = (name: keyof BodyMeasurements, label: string, unit: string) => (
    <div className="w-full">
        <label className="text-sm text-neutral-500">{label}</label>
        <div className="flex items-baseline">
            <input
            type="number"
            name={name}
            value={measurements[name] === 0 ? '' : measurements[name]}
            onChange={handleInputChange}
            className="text-lg bg-transparent border-b border-neutral-300 focus:outline-none focus:border-neutral-500 w-full"
            />
            <span className="text-sm text-neutral-400 ml-2">{unit}</span>
        </div>
    </div>
  );

  return (
    <>
      <div className="w-48 h-96">
        <svg viewBox="0 0 100 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transition-all duration-300">
          <g stroke="#D4D4D4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Head */}
            <circle cx="50" cy="25" r="15" />
             {/* Torso & Arms path */}
            <path d={`
              M ${shoulderLeftX-10},${shoulderY+10} 
              L ${shoulderLeftX},${shoulderY} 
              C ${shoulderLeftX},${shoulderY+10} ${waistLeftX},${waistY-10} ${waistLeftX},${waistY}
              C ${waistLeftX},${waistY+10} ${hipsLeftX},${hipsY-10} ${hipsLeftX},${hipsY}
              L 40,180
            `} />
             <path d={`
              M ${shoulderRightX+10},${shoulderY+10} 
              L ${shoulderRightX},${shoulderY} 
              C ${shoulderRightX},${shoulderY+10} ${waistRightX},${waistY-10} ${waistRightX},${waistY}
              C ${waistRightX},${waistY+10} ${hipsRightX},${hipsY-10} ${hipsRightX},${hipsY}
              L 60,180
            `} />
            {/* Legs connector */}
             <path d={`M 50, ${hipsY+2} L 50, 140`} strokeDasharray="2 2" />

          </g>
        </svg>
      </div>
      <div className="w-full max-w-xs space-y-4 mt-4">
        {renderInput('height', '身高', 'cm')}
        {renderInput('chest', '胸围', 'cm')}
        {renderInput('waist', '腰围', 'cm')}
        {renderInput('hips', '臀围', 'cm')}
      </div>
    </>
  );
};

export default BodySilhouette;
