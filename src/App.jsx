import { useState } from 'react'
import { Card } from './components/Card'
import { Form } from './components/Form'

function App() {
  // Initial card data displayed on load
  const [cards, setCards] = useState([
    {
      name: 'Victor Crest',
      imgUrl:
        'https://img.freepik.com/free-photo/outdoor-shot-young-caucasian-man-with-beard-relaxing-open-air-surrounded-by-beautiful-mountain-setting-rainforest_273609-1855.jpg?t=st=1776157681~exp=1776161281~hmac=ca09a3415e98e62827e055573fff73edeb4d96d24613407b624d878d0abe1d61&w=1480',
      age: 26,
      residence: 'London',
      followers: '80000',
      likes: '803000',
      photos: '1400'
    },
    {
      name: 'Arya Stark',
      imgUrl:
        'https://img.freepik.com/free-photo/portrait-beautiful-smiling-model-dressed-summer-clothes-trendy-girl-posing-street-funny-positive-woman-having-fun_158538-6278.jpg?t=st=1776157768~exp=1776161368~hmac=cbc0057c0bf5eaf9cb158f5ce6688050a5c748c6883d24f52e204fab1dd4b0d8&w=740',
      age: 31,
      residence: 'Edinburgh',
      followers: '70000',
      likes: '50100',
      photos: '2800'
    },
    {
      name: 'Draco Malfoy',
      imgUrl:
        'https://img.freepik.com/free-photo/business-man-by-skyscraper_1303-13655.jpg?ga=GA1.1.2027442558.1744650112&semt=ais_hybrid&w=740&q=80',
      age: 28,
      residence: 'Manchester',
      followers: '40700',
      likes: '32000',
      photos: '1100'
    }
  ])

  // Form state for creating a new card
  const [newCard, SetNewCard] = useState({
    name: '',
    imgUrl: '',
    age: '',
    residence: '',
    followers: '',
    likes: '',
    photos: ''
  })

  // Updates individual form fields
  function handleFormInputs(value, key) {
    SetNewCard({ ...newCard, [key]: value })
    console.log(newCard)
  }

  // Validates and submits the form
  function handleFormSubmit(e) {
    e.preventDefault()

    // Ensure all fields are filled
    if (
      newCard.name &&
      newCard.imgUrl &&
      newCard.age &&
      newCard.residence &&
      newCard.followers &&
      newCard.likes &&
      newCard.photos
    ) {
      // Ensure numeric fields are valid numbers
      if (
        !isNaN(newCard.age) &&
        !isNaN(newCard.followers) &&
        !isNaN(newCard.likes) &&
        !isNaN(newCard.photos)
      ) {
        setCards([...cards, newCard])
        toggleForm()
      }
    }
  }

  // Shows/hides the form using DOM class toggles
  function toggleForm() {
    document.querySelector('form').classList.toggle('bottom-30')
    document.querySelector('#form-container').classList.toggle('bg-black/50')
    document.querySelector('#show-form i').classList.toggle('rotate-135')
  }

  return (
    <>
      {/* Card list */}
      <div className="m-auto flex max-w-380 flex-wrap justify-center gap-15 p-15">
        {cards.map((card, index) => (
          <Card key={index} {...card} />
        ))}
      </div>

      {/* Form overlay */}
      <div
        id="form-container"
        className="fixed top-0 m-auto flex h-full w-full justify-center p-15 duration-200"
      >
        <Form
          {...newCard}
          handleFormInputs={handleFormInputs}
          handleFormSubmit={handleFormSubmit}
        />

        {/* Toggle button */}
        <button
          id="show-form"
          className="absolute -bottom-15 size-30 cursor-pointer rounded-full bg-black/85 text-2xl text-blue-300 duration-200 hover:-bottom-13 hover:bg-black"
          onClick={toggleForm}
        >
          <i className="fa-solid fa-plus mb-14 duration-200"></i>
        </button>
      </div>
    </>
  )
}

export default App
