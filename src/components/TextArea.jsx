import React from 'react'

export const TextArea = ({ id, name, rows, className, placeholder, required, onChange, value }) => {
  return (
      <textarea id={id} name={name} rows={rows} className={`block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 ${className}`} placeholder={placeholder} required={required} onChange={onChange} value={value}></textarea>
  )
}
