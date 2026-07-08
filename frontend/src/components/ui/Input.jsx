import React from 'react';

export default function Input({
  label,
  id,
  type = 'text',
  error,
  className = '',
  required = false,
  options = null, // If provided, renders a <select> element
  placeholder,
  value,
  onChange,
  name,
  ...props
}) {
  const inputClass = `w-full glass-input text-gray-200 rounded-xl px-4 py-2.5 text-sm font-primary focus:outline-none ${
    error ? 'border-red-500/50 focus:border-red-500 focus:shadow-red-500/10' : ''
  } ${className}`;

  return (
    <div className="w-full flex flex-col gap-1.5 mb-4">
      {label && (
        <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-gray-400 font-primary">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      
      {options ? (
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          className={inputClass}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-obsidian text-gray-200">
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={inputClass}
          {...props}
        />
      )}

      {error && (
        <span className="text-xs font-semibold text-red-500 mt-0.5">
          {error}
        </span>
      )}
    </div>
  );
}
