import React from 'react';
import { categoryConfig } from '../data/mockData';

export default function CategoryBadge({ category, size = 'sm' }) {
  const config = categoryConfig[category] || {};
  
  const sizeClasses = size === 'lg'
    ? 'px-4 py-1.5 text-sm gap-2'
    : 'px-3 py-1 text-xs gap-1.5';

  return (
    <span className={`inline-flex items-center font-semibold rounded-full border ${config.light} ${config.text} ${config.border} ${sizeClasses}`}>
      <span>{config.icon}</span>
      {category}
    </span>
  );
}
