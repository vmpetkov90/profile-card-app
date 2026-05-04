import React from 'react'
import { FormInput } from './FormInput'

// Form component for creating a new card
export const Form = ({
    name,
    imgUrl,
    age,
    residence,
    followers,
    likes,
    photos,
    handleFormInputs,
    handleFormSubmit
}) => {
    return (
        <form className="absolute -bottom-150 grid gap-4 rounded-3xl bg-black/85 p-5 duration-200 sm:grid-cols-2 lg:grid-cols-4">

            {/* Each FormInput updates a specific field */}
            <FormInput
                value={name}
                placeholder="Name"
                property="name"
                handleFormInputs={handleFormInputs}
            />

            <FormInput
                value={imgUrl}
                placeholder="Image URL"
                property="imgUrl"
                handleFormInputs={handleFormInputs}
            />

            <FormInput
                value={age}
                placeholder="Age"
                property="age"
                handleFormInputs={handleFormInputs}
            />

            <FormInput
                value={residence}
                placeholder="Residence"
                property="residence"
                handleFormInputs={handleFormInputs}
            />

            <FormInput
                value={followers}
                placeholder="Followers"
                property="followers"
                handleFormInputs={handleFormInputs}
            />

            <FormInput
                value={likes}
                placeholder="Likes"
                property="likes"
                handleFormInputs={handleFormInputs}
            />

            <FormInput
                value={photos}
                placeholder="Photos"
                property="photos"
                handleFormInputs={handleFormInputs}
            />
            
            {/* Submit button */}
            <button
                className="rounded-xl bg-blue-300 p-2 font-medium text-black outline-none duration-200 hover:bg-blue-500 cursor-pointer"
                onClick={(e) => handleFormSubmit(e)}
            >
                Add Card
            </button>
        </form>
    )
}
