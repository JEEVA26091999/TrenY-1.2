import React from 'react';

interface VerifiedBadgeProps {
  tier?: 'Blue' | 'Gold' | 'Grey' | 'Pink' | 'Emerald' | 'Violet' | 'Ruby' | 'Cyan' | string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const VerifiedBadge: React.FC<VerifiedBadgeProps> = ({ tier = 'Blue', size = 'md' }) => {
  const getColor = () => {
    switch (tier) {
      case 'Gold': return '#f59e0b';
      case 'Grey': return '#64748b';
      case 'Pink': return '#ec4899';
      case 'Emerald': return '#10b981';
      case 'Violet': return '#9333ea';
      case 'Ruby': return '#dc2626';
      case 'Blue':
      default:
        return '#0095f6';
    }
  };

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-8 h-8',
  };

  const color = getColor();

  return (
    <div 
      className={`relative inline-flex items-center justify-center shrink-0 drop-shadow-sm hover:scale-110 transition cursor-pointer ${sizeClasses[size]}`}
      title={`Verified (${tier} Badge)`}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full" shapeRendering="geometricPrecision">
        {/* Starburst / rosette star badge shape with thick solid color fill */}
        <path
          d="M50 3 
             C53.5 3 56 6.5 59.5 7.5 
             C63 8.5 67 6.5 70 9 
             C73 11.5 73.5 16 77 19 
             C80.5 22 85 23 87.5 26.5 
             C90 30 89.5 35 91.5 39 
             C93.5 43 97 46.5 97 50 
             C97 53.5 93.5 57 91.5 61 
             C89.5 65 90 70 87.5 73.5 
             C85 77 80.5 78 77 81 
             C73.5 84 73 88.5 70 91 
             C67 93.5 63 91.5 59.5 92.5 
             C56 93.5 53.5 97 50 97 
             C46.5 97 44 93.5 40.5 92.5 
             C37 91.5 33 93.5 30 91 
             C27 88.5 26.5 84 23 81 
             C19.5 78 15 77 12.5 73.5 
             C10 70 10.5 65 8.5 61 
             C6.5 57 3 53.5 3 50 
             C3 46.5 6.5 43 8.5 39 
             C10.5 35 10 30 12.5 26.5 
             C15 23 19.5 22 23 19 
             C26.5 16 27 11.5 30 9 
             C33 6.5 37 8.5 40.5 7.5 
             C44 6.5 46.5 3 50 3 Z"
          fill={color}
        />

        {/* White checkmark tick inside */}
        <path
          d="M32 50 L45 63 L70 35"
          fill="none"
          stroke="#ffffff"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
