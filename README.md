# Developer Portfolio 🔥 

## A clean, modern and responsive dev portfolio using Tailwind CSS & Next JS, customized for Eram Fatima.

<p align="center">
  <kbd>
    <img src="overview.gif" alt="Portfolio Overview"></img>
  </kbd>
</p>

### Simple and well-designed portfolio to showcase works and skills
- Useful for presenting your software engineering journey 🚀.
- Shows your skills, bio, and project works.   
- Highly customizable using Tailwind CSS and Next.js.     

---

## Live Demo 🚀
*Link to your deployed Vercel site (e.g. `https://your-username.vercel.app`)*

---

## Technologies Used 🖥️

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React](https://reactjs.org/)
- [Email JS](https://www.emailjs.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Iconify](https://iconify.design/)

---

## Getting Started

```bash
# Clone this repository
git clone https://github.com/Eramfatima2004/Eramfatima2004.git

# Go into the repository
cd dev-portfolio-main

# Setup default environment variables
# For Linux
cp env.example .env.local
# For Windows
copy env.example .env.local

# Install dependencies
npm install

# Start a local dev server
npm run dev
```

---

## Setup 

- Create an ENV File at the root of the project:

```env
EMAIL_SERVICE_ID="YOUR_EMAILJS_SERVICE_ID"
EMAIL_TEMPLATE_ID="YOUR_EMAILJS_TEMPLATE_ID"
PUBLIC_KEY="YOUR_EMAILJS_PUBLIC_KEY"
```

- Email JS - [Sign Up](https://dashboard.emailjs.com/sign-up)

---

## Personal Customization Settings

The mock data configurations used for this portfolio are located in the following files:

#### 1. Profile Information (`src/mock/profile.js`)
```javascript
export const SOCIAL_LINKS = [
  {
    link: 'https://github.com/Eramfatima2004/Eramfatima2004',
    icon: 'akar-icons:github-fill',
  },
  {
    link: 'https://www.linkedin.com/in/eram-fatima-1101b6331/',
    icon: 'akar-icons:linkedin-fill',
  },
];

export const HERO_TITLES = ['Eram Fatima', 'Full-stack Engineer', 'AI Enthusiast'];

export const aboutParagraph =
  'Highly motivated and enthusiastic Full Stack Engineer with experience in designing, developing and maintaining web applications using technologies such as Generative AI, Typescript, React, Next.js, Node.js, Java.';

export const contactEmail = '26eramfatima12@gmail.com';

export const documentTitle = 'Hello I am Eram Fatima | Full Stack Engineer | AI Enthusiast'
```

#### 2. Project List (`src/mock/projects.js`)
- Includes **Full-Stack E-Commerce Web Application (MERN)**, **Summarization Hub**, **EcoSense Monitor**, and **WriterNest ✍️** (Ongoing).
- Only displays GitHub icons and links, directing viewers to the source code repository.

#### 3. Tech Skills (`src/mock/tech-skills.js`)
- Contains frontend and backend skills lists, ratings, and category descriptions.

---

## Deploy on Vercel
The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new). Vercel automatically detects Next.js configurations and builds it for you.

---

##  👋 Get in Touch

[![linkedin](https://img.shields.io/badge/linkedin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/eram-fatima-1101b6331/) 
