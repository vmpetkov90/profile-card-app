# 📇 Profile Cards — React + Vite + Tailwind

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-563D7C?style=for-the-badge&logo=vite&logoColor=yellow)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-0EA5E9?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)

A responsive React application that displays a collection of profile cards and allows users to create new ones through an interactive form. Built with **React**, **Vite**, and **Tailwind CSS**, this project demonstrates component‑based UI design, controlled form inputs, and dynamic state management.

---

## 🌐 Live Demo

🔗 https://profile-card-app-ten.vercel.app/

---

## 🚀 Features

- **Dynamic Card Rendering**  
  Cards are generated from state and rendered through a reusable `<Card />` component.

- **Add New Profiles**  
  A floating button reveals a form where users can create new cards.

- **Reusable Form Components**  
  Each input is handled by a shared `<FormInput />` component for clean, scalable code.

- **Animated Form Toggle**  
  The form slides in/out using Tailwind transitions and DOM class toggling.

- **Automatic Number Formatting**  
  Large stats (followers, likes, photos) are converted to `K` format (e.g., `1500 → 1.5K`).

- **Fully Responsive Layout**  
  Cards wrap neatly and the form adapts to different screen sizes.

---

## 🧩 Component Structure

### **`App.jsx`**
- Holds the main state (`cards`, `newCard`)
- Renders all cards
- Controls form visibility
- Validates and submits new card data

### **`Card.jsx`**
- Displays:
  - Profile image  
  - Name, age, residence  
  - Stats (followers, likes, photos)  
- Formats large numbers into `K` notation

### **`Form.jsx`**
- Contains all input fields
- Uses `FormInput` for each field
- Calls `handleFormSubmit` on submit

### **`FormInput.jsx`**
- Reusable controlled input component
- Sends updated values back to the parent form

---

## 🛠️ Technologies Used

- **JavaScript (ES6+)**
- **React**
- **Vite**
- **Tailwind CSS**
- **Vercel**

---

## 📸 Screenshots

### 🖼️ Cards Layout  
<img width="100%" alt="Screenshot 2026-05-05 002242" src="https://github.com/user-attachments/assets/60acf4e0-6310-43de-8484-35e394d57462" />


### 🖼️ Add‑Card Form  
<img width="100%" alt="Screenshot 2026-05-05 002251" src="https://github.com/user-attachments/assets/787f8e86-38b2-4087-8b84-e5002ed22f30" />

---

## 📜 License

- This project was developed as part of an ongoing effort to sharpen my skills and explore modern frontend workflows.
- It is open‑source and freely accessible for anyone interested in learning from it or extending its functionality.
