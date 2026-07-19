# 📖 Geek Grimoire

Geek Grimoire is a website I built for my Web Front-end Development class. The idea of the project is to be a kind of "geek library" where users can browse, search, and favorite creators (authors) from the comic, book, and movie worlds — along with the works they've produced.

## ✨ Features

- **Author catalog** — browse authors of comics, books, and movies, with search and filtering
- **Author detail pages** — bio, nationality, birth/death dates, and a list of their works
- **User accounts** — sign up and log in (data persisted with LocalStorage, no backend required)
- **Favorites** — logged-in users can favorite authors and view them on a dedicated page
- **Admin area** — an admin account can create, edit, and delete authors from the catalog
- **Access-restricted popups** — guests are prompted to create an account when trying to use features that require login
- **Animated UI** — floating particles background, scroll-reveal animations, animated stat counters, and an image carousel on the homepage

## 🛠️ Tech Stack

- HTML5 / CSS3
- Vanilla JavaScript (no frameworks)
- [Bootstrap 5](https://getbootstrap.com/) for layout and components
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- Google Fonts (MedievalSharp, Cinzel, Raleway)
- `localStorage` for data persistence (users, authors, favorites, session)

## 📁 Project Structure

```
geek-grimoire/
├── index.html              # Homepage (hero, stats, carousel, catalog, about)
├── login.html               # Login page
├── cadastro-usuario.html    # User signup page
├── cadastro-itens.html      # Admin CRUD page for managing authors
├── detalhe.html              # Author detail page
├── favoritos.html            # User's favorited authors page
├── style.css                  # All project styles
├── app.js                     # App logic (rendering, storage, auth, favorites, etc.)
└── resources/
    ├── main-image.jpg         # Hero background image
    └── web-logo.png            # Site logo
```

## ▶️ Running the Project

No build step or server is required — it's a static site.

1. Download/clone this repository.
2. Open `index.html` directly in your browser, **or** serve the folder with a local dev server (e.g. the *Live Server* extension in VS Code) for the best experience.

> ⚠️ Keep the `resources/` folder in the same directory as `style.css` and the HTML files — all image paths are relative to that structure.

## 🔑 Test Credentials

An admin account comes pre-seeded so you can test the CRUD features:

| Login | Password |
|-------|----------|
| `admin` | `123` |

You can also create a regular account through the signup page to test the favorites feature.
