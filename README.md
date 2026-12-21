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

## Live Link
https://week-4-day-4-assignment-three.vercel.app
## Author
Mark Mukami
