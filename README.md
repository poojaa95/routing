# RouterApp — Client Side Routing Demo

A React application that demonstrates client-side routing using react-router-dom v6. Navigates between multiple pages without any full page reloads.

---

## Features

- Multiple pages: Home, About, Blog, Contact, 404
- Dynamic routes — each blog post has its own URL
- Active link highlighting in the navbar
- Redirect from `/home` to `/`
- Custom 404 page for unknown routes

---

## Tech Stack

- React 18
- react-router-dom v6
- Tailwind CSS (via CDN)

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the app

```bash
npm start
```

Opens at http://localhost:3000

---

## Pages

| Path | Page | Description |
|---|---|---|
| `/` | Home | Landing page with links to all sections |
| `/about` | About | Info about the app and tech stack |
| `/blog` | Blog | List of all blog posts |
| `/blog/:id` | Blog Post | Individual post loaded by ID from the URL |
| `/contact` | Contact | Simple contact form |
| `/home` | Redirect | Redirects to `/` |
| `*` | 404 | Shown for any unknown URL |

---

## Routing Concepts Demonstrated

| Concept | How it's used |
|---|---|
| `BrowserRouter` | Wraps the entire app in `App.js` |
| `Routes` + `Route` | Defines all page routes |
| `NavLink` | Navbar links with active styling |
| `Link` | Navigation inside pages without reload |
| `useParams` | Reads the `:id` from `/blog/:id` to load the correct post |
| `Navigate` | Redirects `/home` → `/` |
| Wildcard `*` | Catches all unknown routes and shows 404 |

---

## Project Structure

```
project3-routing/
├── public/
│   └── index.html
├── src/
│   ├── App.js              # Router setup and Navbar
│   ├── index.js            # React root render
│   └── pages/
│       ├── Home.jsx        # Home page
│       ├── About.jsx       # About page
│       ├── Blog.jsx        # Blog list page
│       ├── BlogPost.jsx    # Dynamic blog post page (uses useParams)
│       ├── Contact.jsx     # Contact form page
│       └── NotFound.jsx    # 404 page
├── package.json
└── README.md
```

---

## How Dynamic Routing Works

The Blog section shows how `useParams` works:

1. `/blog` lists all posts
2. Clicking a post navigates to `/blog/1`, `/blog/2` etc.
3. `BlogPost.jsx` reads the `id` from the URL using `useParams()`
4. It finds and displays the matching post from the data array
5. If the ID doesn't exist, it shows a "Post not found" message
