import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function PaymentStatusBadge({ paid, size = 'sm' }) {
  const sizeClasses = size === 'lg' ? 'px-4 py-1.5 text-sm gap-2' : 'px-3 py-1 text-xs gap-1.5';

  if (paid) {
    return (
      <span className={`inline-flex items-center font-semibold rounded-full bg-green-50 text-green-700 border border-green-200 ${sizeClasses}`}>
        <CheckCircle2 size={size === 'lg' ? 15 : 12} className="flex-shrink-0" />
        Paid
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center font-semibold rounded-full bg-red-50 text-red-700 border border-red-200 ${sizeClasses}`}>
      <XCircle size={size === 'lg' ? 15 : 12} className="flex-shrink-0" />
      Not Paid
    </span>
  );
}
