import React from 'react';

interface InputProps {
  variant?: 'default' | 'textarea';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  label?: string;
  rows?: number;
  maxLength?: number;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  variant = 'default',
  placeholder,
  value,
  onChange,
  label,
  rows = 3,
  maxLength,
  className = '',
}) => {
  const baseClasses = 'w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-150';

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-text">
          {label}
        </label>
      )}
      {variant === 'textarea' ? (
        <textarea
          className={`${baseClasses} resize-none`}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          maxLength={maxLength}
        />
      ) : (
        <input
          type="text"
          className={baseClasses}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          maxLength={maxLength}
        />
      )}
      {maxLength && (
        <div className="text-right text-xs text-gray-500">
          {value.length}/{maxLength}
        </div>
      )}
    </div>
  );
};