# Blog App — MERN

A full-stack blogging platform where authors register, write and edit posts with a cover image, and readers browse posts by category or by author. Auth state lives in Redux Toolkit on the client and a JWT on the server.

**Frontend:** React (Vite), Redux Toolkit, React Router, Tailwind CSS, Axios, React Toastify
**Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs, Multer, Cloudinary

## Features

**Reading**
- Home feed of posts and a single post page
- Browse posts by category (`/api/posts/categories/:category`) and by author (`/api/posts/users/:id`)
- Authors list and author profile pages

**Writing**
- Register and log in, with an avatar uploaded on sign-up
- Create a post with a thumbnail image, edit it, delete it
- Dashboard and "my posts" view per author
- Update your own profile and avatar

**Server**
- `/api/user`: register, login, logout, list authors, get user, update user
- `/api/posts`: create, list, get one, by category, by author, edit, delete
- `authMiddleware` accepts the JWT from an `Authorization: Bearer` header or a `token` cookie
- Passwords hashed with bcryptjs; images uploaded through Multer to Cloudinary

## Live demo

No deployed demo yet.

## Run locally

**Server**

```bash
cd Server
npm install
npm start                # nodemon index.js
```

The server listens on `PORT` (defaults to 4000). CORS reads `CLIENT_URL` and falls back to `http://localhost:5173`.

`Server/.env`

```
PORT=4000
DB_URL=                  # MongoDB connection string
JWT_PASS=                # JWT signing secret
JWT_EXPIRES_IN=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

**Client**

```bash
cd Client
npm install
npm run dev              # http://localhost:5173
```

`Client/.env`

```
VITE_BACKEND_URL=http://localhost:4000
```

## Project structure

```
Blog-App/
├── Client/                  # React + Redux Toolkit (Vite)
│   └── src/
│       ├── Pages/           # Home, Posts/, Authentication/, Author/, Dashboard/, Profile/
│       ├── components/      # Header, Footer, Layout, Posts, PostItem, PostAuthor
│       └── redux/           # store.js, userSlice.js
└── Server/
    ├── config/connectDB.js
    ├── controllers/         # userControllers.js, postControllers.js
    ├── middleware/          # authMiddleware.js
    ├── models/              # userModel.js, postModel.js
    ├── routes/              # userRoutes.js, postRoutes.js
    ├── utils/               # cloudinary.js, multer.js
    └── index.js
```

## Notes

- Auth is a JWT: the client sends it as a Bearer token, and the middleware also accepts a `token` cookie.
- Post thumbnails and avatars go to Cloudinary; MongoDB stores the returned URL.
