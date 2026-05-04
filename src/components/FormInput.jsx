import React from 'react'

// Reusable input component for the form
export const FormInput = ({
  value,
  placeholder,
  property,
  handleFormInputs
}) => {
  return (
    <input
      className="rounded-xl border-1 border-gray-700 p-2 text-gray-200 outline-none placeholder:text-gray-400"
      type="text"
      value={value}
      placeholder={placeholder}
      
      // Passes updated value + field name back to parent
      onChange={(e) => handleFormInputs(e.target.value, property)}
    />
  )
}
