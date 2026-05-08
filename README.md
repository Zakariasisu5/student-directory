# 🎓 Student Profile Directory

A modern React application for managing and displaying student profiles with interactive features.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Technologies](#technologies)
- [Screenshots](#screenshots)

---

## 🌟 Overview

This application showcases a clean, interactive directory of student profiles. Built with React, it demonstrates core concepts like component composition, state management, props, and dynamic rendering.

---

## ✨ Features

### Core Functionality
- 📊 **Dynamic Student Cards** - Display 6 unique student profiles
- 🔄 **Toggle Status** - Switch between Active/Inactive states
- 📱 **Responsive Design** - Works seamlessly on all screen sizes
- 🎨 **Modern UI** - Beautiful gradient themes and smooth animations

### Technical Highlights
- ⚛️ **Reusable Components** - Modular architecture
- 🔗 **Props-Based Data Flow** - Clean parent-to-child communication
- 🗂️ **Array Mapping** - Dynamic rendering with `.map()`
- 🎭 **Conditional Rendering** - UI adapts to data state
- 🪝 **React Hooks** - State management with `useState`

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd student-directory
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

---

## 📁 Project Structure

```
student-directory/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── ProfileList.js
│   │   ├── ProfileList.css
│   │   ├── ProfileCard.js
│   │   ├── ProfileCard.css
│   │   ├── Footer.js
│   │   └── Footer.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

### Component Hierarchy

```
App (State Management)
 ├── Header (Title & Subtitle)
 ├── ProfileList (Maps Student Data)
 │    └── ProfileCard (Individual Student)
 └── Footer (Statistics)
```

---

## 🛠️ Technologies

| Technology | Purpose |
|------------|---------|
| **React 19.2.6** | UI Framework |
| **React Hooks** | State Management (`useState`) |
| **CSS3** | Styling (Flexbox & Grid) |
| **JavaScript ES6+** | Modern syntax |

---

## 📸 Screenshots

### Student Cards
Each card displays:
- 👤 Student Name
- 📚 Track (Area of Study)
- 📝 Bio
- 🎯 Skill Level (Beginner/Intermediate/Advanced)
- ✅ Status Badge (Active/Inactive)
- 🔘 Toggle Button

### Footer Statistics
- Total Students
- Active Students
- Inactive Students

---

## 🎯 Project Requirements

| Requirement | Status |
|-------------|--------|
| Display student profiles | ✅ |
| Reusable components | ✅ |
| Props-based data flow | ✅ |
| Dynamic array rendering | ✅ |
| Conditional rendering | ✅ |
| State management | ✅ |
| 6+ unique profiles | ✅ |
| Toggle functionality | ✅ |
| Clean, appealing UI | ✅ |

---

## 👥 Student Profiles

The app includes 6 diverse students:

1. **Amina Hassan** - Frontend Development
2. **Kofi Mensah** - Backend Development
3. **Fatima Okonkwo** - Full Stack Development
4. **Kwame Asante** - Mobile Development
5. **Zainab Musa** - Data Science
6. **Chidi Okafor** - DevOps Engineering

---

## 🎨 Design Features

- 🌈 Purple gradient theme
- 💳 Card-based layout
- ✨ Hover animations
- 🏷️ Color-coded badges
- 📐 Responsive grid system
- 🎭 Smooth transitions

---

## 📝 License

This project was created as an educational assignment.

---

## 🤝 Contributing

This is a learning project. Feel free to fork and experiment!

---

**Made with ❤️ using React**
