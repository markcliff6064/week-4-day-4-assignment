# Week 4 Day 4 Assignment — React Router and Forms

A responsive React application built with Vite, React Router, and Tailwind CSS. It includes nested page layouts, dynamic user profiles loaded from JSONPlaceholder, a validated contact form, and URL-based search.

## Features

- Shared navigation and footer using a nested layout and `<Outlet />`.
- Home, About, Projects, Contact, Users, dynamic User Details, Search, and 404 routes.

![features home](https://github.com/markcliff6064/week-4-day-4-assignment/blob/10265dcb69c10f4ffdf2f3c1e72abfabdea5c456/Screenshot1.png)
![features about](https://github.com/markcliff6064/week-4-day-4-assignment/blob/10265dcb69c10f4ffdf2f3c1e72abfabdea5c456/Screenshot2.png)
![features projects](https://github.com/markcliff6064/week-4-day-4-assignment/blob/10265dcb69c10f4ffdf2f3c1e72abfabdea5c456/Screenshot3.png)
![features users](https://github.com/markcliff6064/week-4-day-4-assignment/blob/10265dcb69c10f4ffdf2f3c1e72abfabdea5c456/Screenshot4.png)
![features search](https://github.com/markcliff6064/week-4-day-4-assignment/blob/10265dcb69c10f4ffdf2f3c1e72abfabdea5c456/Screenshot5.png)
![features contact](https://github.com/markcliff6064/week-4-day-4-assignment/blob/10265dcb69c10f4ffdf2f3c1e72abfabdea5c456/Screenshot6.png)
- Active navigation links with `NavLink`.
- User directory and profile pages using `useEffect`, `fetch`, and `useParams`.
- Loading, request-error, and user-not-found states.
- Contact form with client-side validation, field feedback, success message, and form reset.
- Bonus search using `useSearchParams`; for example `/search?q=react`.
- Responsive layouts styled with Tailwind CSS.

## Requirements

- Node.js 20.19+ or 22.12+ recommended for current Vite releases.
- Internet connection for loading user data from JSONPlaceholder.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Create a production build

```bash
npm run build
npm run preview
```

The production files are generated in the `dist` folder.

## Main project structure

```text
week-4-day-4-assignment/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── index.css
    ├── components/
    │   └── Layout.jsx
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Projects.jsx
        ├── Contact.jsx
        ├── Users.jsx
        ├── UserDetails.jsx
        ├── Search.jsx
        └── NotFound.jsx
```

## Before submitting

1. Read each component and make sure you can explain what it does.
2. Personalise the About page and project descriptions to match your actual work.
3. Test the contact form with empty fields, an invalid email, a short message, and valid details.
4. Test `/users`, `/users/3`, and an invalid route such as `/this-page-does-not-exist`.
5. Test the bonus route directly with `/search?q=react`.
6. Push the project to a GitHub repository named `week-4-day-4-assignment`.
7. Deploy the repository to Vercel. Vercel detects Vite automatically; use `npm run build` as the build command and `dist` as the output directory.

## Author
Mark Mukami
