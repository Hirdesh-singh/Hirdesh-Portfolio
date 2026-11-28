# Hirdesh Singh — Developer Portfolio

A modern, dark-mode personal portfolio website for **Hirdesh Singh**, built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, combining a developer-centric aesthetic with Vercel/Linear-inspired glassmorphism, cursor-tracking spotlight borders, and crisp typography.

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion (scroll reveals, spring micro-interactions, cursor spotlight)
- **Icons:** Lucide React & custom SVG brand icons
- **Utilities:** `typewriter-effect`, `react-github-calendar`
- **Fonts:** Inter & JetBrains Mono

---

## Sections & Features

- **Navigation Bar (`Navbar.tsx`):** Sticky glassmorphic header with `<HS />` monogram, smooth-scrolling section links, direct GitHub/LinkedIn links, mobile drawer, and a downloadable PDF resume (`public/Hirdesh_Singh_Resume.pdf`).
- **Hero (`Hero.tsx`):** Dynamic typewriter role switcher, intro summary, `View Projects` / `Get in Touch` CTAs, social links, and an interactive `hirdesh.profile.json` terminal card (`CGPA: 8.54`).
- **About (`About.tsx`):** Split layout featuring an interactive Developer Card (`VIT Bhopal University · B.Tech CSE 2023–2027`, `8.54 / 10` CGPA, focus areas, internship availability) alongside engineering principles.
- **Technical Skills (`Skills.tsx`):** Categorized cards covering Programming Languages, Backend & Frameworks, AI & Computer Vision, Frontend Development, and Databases & Tools.
- **Featured Projects (`Projects.tsx`):** Responsive 6-card grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) showcasing:
  1. **MediCare** — Online Disease Prediction & Doctor Appointment System ([Live Demo](https://doctor-meds-frontend.onrender.com/) · [Source](http://tinyurl.com/2nr243ks))
  2. **Smart Navigation System for Visually Impaired** — YOLOv8 + OpenCV + Flask + pyttsx3 ([GitHub](https://github.com/Hirdesh-singh))
  3. **Employee Management System** — Spring Boot layered REST API ([Source](http://tinyurl.com/38rwxean))
  4. **NextGen-Ballot** — Secure digital voting & ballot management system ([GitHub](https://github.com/Hirdesh-singh/NextGen-Ballot))
  5. **LMSystem** — Enterprise Library / Learning Management System ([GitHub](https://github.com/Hirdesh-singh/LMSystem))
  6. **SewaSetu Portal** — Public Services & Citizen Grievance Portal ([GitHub](https://github.com/Hirdesh-singh/sewasetu-portal))
- **Achievements & Certifications (`Certifications.tsx`):** Key metrics (`250+ Problems Solved`, `8.54 / 10 CGPA`, `NSS Mega Volunteer`), live GitHub Contributions Calendar for `@Hirdesh-singh`, and verified IT/Networking certifications.
- **Contact & Footer (`Contact.tsx`):** Client-side validated message form, one-click email copy (`22hirdesh@gmail.com`), clickable phone link (`+91 9084130259`), and back-to-top button.

---

## Project Structure

```text
e:\Hirdesh-Portfolio
├── public/
│   ├── Hirdesh_Singh_Resume.pdf
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── SectionHeader.tsx
│   │   ├── Skills.tsx
│   │   ├── SocialIcons.tsx
│   │   └── SpotlightCard.tsx
│   ├── data/
│   │   └── portfolio.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- Node.js `>= 20`
- npm

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/Hirdesh-singh/Hirdesh-Portfolio.git
cd Hirdesh-Portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite local development server with HMR |
| `npm run lint` | Run Oxlint checks across `src/` |
| `npm run build` | Type-check (`tsc -b`) and build production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Connect

- **Email:** [22hirdesh@gmail.com](mailto:22hirdesh@gmail.com)
- **GitHub:** [github.com/Hirdesh-singh](https://github.com/Hirdesh-singh)
- **LinkedIn:** [linkedin.com/in/hirdesh-singh22](http://www.linkedin.com/in/hirdesh-singh22)
