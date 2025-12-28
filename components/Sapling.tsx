
import React from 'react';

interface SaplingProps {
  growthStage: number; // 0 to 3
}

const Sapling: React.FC<SaplingProps> = ({ growthStage }) => {
  return (
    <div className="w-12 h-12 flex items-end justify-center">
      <svg viewBox="0 0 50 50" className="w-full h-full">
        {/* Soil */}
        <path d="M 5 45 Q 25 40 45 45" stroke="#a3a3a3" strokeWidth="2" fill="none" strokeLinecap="round" />
        
        {/* Stem Stage 0 (Sprout) */}
        <path
          d="M 25 44 C 25 44 28 40 25 38"
          stroke="#525252"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          className="transition-all duration-500"
          style={{ opacity: growthStage >= 0 ? 1 : 0 }}
        />

        {/* Stem Stage 1 */}
        <path
          d="M 25 38 C 25 38 22 34 25 30"
          stroke="#525252"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          className="transition-all duration-500"
          style={{ opacity: growthStage >= 1 ? 1 : 0 }}
        />
        
        {/* Leaf 1 */}
        <path
          d="M 25 35 C 20 35 20 30 25 30"
          stroke="#525252"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          className="transition-all duration-500"
          style={{ opacity: growthStage >= 1 ? 1 : 0, transformOrigin: '25px 30px', transform: growthStage >= 1 ? 'scale(1)' : 'scale(0)' }}
        />

        {/* Stem Stage 2 */}
         <path
          d="M 25 30 C 25 30 28 26 25 22"
          stroke="#525252"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          className="transition-all duration-500"
          style={{ opacity: growthStage >= 2 ? 1 : 0 }}
        />
        
        {/* Leaf 2 */}
        <path
          d="M 25 28 C 30 28 30 23 25 22"
          stroke="#525252"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          className="transition-all duration-500"
          style={{ opacity: growthStage >= 2 ? 1 : 0, transformOrigin: '25px 22px', transform: growthStage >= 2 ? 'scale(1)' : 'scale(0)' }}
        />

        {/* Fruit */}
        <circle
          cx="25"
          cy="18"
          r="4"
          fill="#ef4444"
          className="transition-all duration-500"
          style={{ opacity: growthStage >= 3 ? 1 : 0, transformOrigin: 'center', transform: growthStage >= 3 ? 'scale(1)' : 'scale(0)' }}
        />

      </svg>
    </div>
  );
};

export default Sapling;
