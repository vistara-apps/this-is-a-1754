import React from 'react';

interface ExpirySelectorProps {
  selected: number;
  onChange: (hours: number) => void;
}

const EXPIRY_OPTIONS = [
  { label: '1 hour', value: 1 },
  { label: '4 hours', value: 4 },
  { label: '24 hours', value: 24 },
  { label: '7 days', value: 168 },
];

export const ExpirySelector: React.FC<ExpirySelectorProps> = ({
  selected,
  onChange,
}) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-text">
        Expires after:
      </label>
      <div className="grid grid-cols-2 gap-2">
        {EXPIRY_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`
              px-3 py-2 text-sm rounded-md border transition-all duration-150
              ${selected === option.value
                ? 'bg-accent text-white border-accent'
                : 'bg-surface text-text border-gray-300 hover:bg-gray-50'
              }
            `}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};