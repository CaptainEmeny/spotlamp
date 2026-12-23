# Spotlight

Spotlight is a social media website for hairstylists and customers. The goal of the website is to make it easier for customers to find hairstylists based on things such as name, location, and specialty.

Hairstylists will eventually be able to create profiles, list their specialties and services, and manage their information. Customers will be able to search through stylists and view their profiles.


## Technologies Used

- React
- Vite
- JavaScript
- HTML
- CSS
- Node.js
- Express
- Vitest
- Supertest
- Playwright
- SQLite3
- Git
- GitHub

## Project Structure

```text
spotlamp/
├── project-info/
│   ├── API-CONTRACT.md
│   ├── architectural-README.md
│   ├── HANDOVER.md
│   ├── README.md
│   └── WORKING-PRISMA.md
├── server/
│   ├── .env_example copy
│   ├── .gitignore
│   ├── controller.test.js
│   ├── package-lock.json
│   ├── package.json
│   ├── prisma/
│   │   └── schema.prisma
│   ├── prisma.config.ts
│   ├── schema.sql
│   ├── server.js
│   ├── sessions.db
│   ├── skills-lock.json
│   └── src/
│       ├── auth-middle/
│       │   └── auth.js
│       ├── controllers/
│       │   └── stylistController.js
│       ├── data/
│       │   └── stylists.js
│       ├── routes/
│       │   ├── stylistRoutes.js
│       │   └── userRoutes.js
│       ├── scripts/
│       │   └── reset-db.js
│       └── services/
│           ├── password.js
│           ├── stylistAccess.js
│           └── userAccess.js
└── spotlamp/
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package-lock.json
    ├── package.json
    ├── playwright.config.js
    ├── src/
    │   ├── App.jsx
    │   ├── assets/
    │   │   ├── book.svg
    │   │   ├── people.svg
    │   │   ├── scissors.svg
    │   │   └── wallet.svg
    │   ├── components/
    │   │   ├── Card.jsx
    │   │   ├── Footer.jsx
    │   │   ├── Navbar.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── index.css
    │   ├── main.jsx
    │   └── pages/
    │       ├── Account-landing.jsx
    │       ├── Landing.jsx
    │       ├── Login.jsx
    │       ├── Register.jsx
    │       ├── Services.jsx
    │       ├── StylistForm.jsx
    │       └── StylistPage.jsx
    ├── tests/
    │   └── login.test.js
    └── vite.config.js

```

## Frontend

The frontend is built with React and Vite. Its dependencies are isolated in `spotlamp`.

To install the frontend dependencies, run:

```bash
cd spotlamp
npm install 
```

To start the frontend development server, run:

```bash
npm run dev
```

Vite will display the local address for the frontend in the terminal.

## Spotlight API

The backend is built with Express and is located in `server`, with `prisma` and `SQLite`.

Then in a server terminal run
```bash
cd server
npm install
npx prisma generate
```

Optionally: run `npm run db:reset`, if you want to reset the database with 5 sample stylists. Use carefully, it will delete existing data.  

### Run the Backend

Move into the server folder:

```bash
cd server
```

Start the Express server:

```bash
npm start
```

The API runs at:

`http://localhost:3000`

## API Resource

The main API resource is a hairstylist.

A stylist contains information such as:

```json
{
  "id": 1,
  "name": "Berry Hands",
  "location": "Sharon, MA",
  "email": "email@mail.com", 
  "password": "password123", 
  "specialties": "Braids",
  "bio": "Protective styling and braiding services."
}
```

The full API contract can be found in:

`API-CONTRACT.md`

## API Routes

### Get All Stylists

```text
GET /api/stylists
```

Returns all stylist profiles.

### Get One Stylist

```text
GET /api/stylists/:id
```

Returns a stylist based on their ID.

Example:

```text
GET /api/stylists/1
```

### Create a Stylist

```text
POST /api/stylists
```

Creates a new stylist profile.

Example request:

```json
{
  "name": "Nia Styles",
  "location": "Boston, MA",
  "specialties": "Braids, Natural Hair",
  "bio": "Braiding and natural hair services."
}
```

### Update a Stylist

```text
PATCH /api/stylists/:id
```

Updates one or more fields for an existing stylist.

Example:

```json
{
  "location": "Cambridge, MA",
  "specialties": "Braids, Locs"
}
```

### Delete a Stylist

```text
DELETE /api/stylists/:id
```

Deletes a stylist based on their ID.

### Registration Route
```text
POST /register
```
Example:

```json
{
  "username": "testUsername_23",
  "email": "test@email.com",
  "password": "password23 (must be at least 8 characters)" 
}
```

### Login Route
```text
POST /login
```
Example:

```json
{
  "email": "test@email.com",
  "password": "password23 (must be at least 8 characters)" 
}
```

## HTTP Status Codes

The API uses status codes that match the result of the request.

- `200 OK` - Request was successful
- `201 Created` - A new stylist was successfully created
- `204 No Content` - A stylist was successfully deleted
- `400 Bad Request` - The request contains missing or invalid information
- `401 Unauthorized user` - Login details cannot be verifed
- `404 Not Found` - The requested stylist does not exist
- `409 Username or email already registered` - A stylist with this email already exists
- `500 Server Error` - The stylist request could not be completed

Errors are returned as structured JSON.

Example:

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Stylist not found."
  }
}
```

## Backend Tests

The backend uses Vitest for controller testing.

To run unit and integration testing:

```bash
cd server
npm test
```
To run end-to-end testing:

```bash
cd spotlamp
npx playwright test
```

The unit test checks that the controller returns all stylist data with a `200` response. The integration test checks that `GET /api/stylists` returns the expected response with id, name, location, etc. The playwright E2E test verifies that a user can log in and reach a private ndpoint after verified and checkds that if not logged in they cannot reach the endpoint. Note that the test only works locally and will not output expected results in the final production version. 


## Current Backend Features

The Express API currently supports full CRUD functionality for stylists:

- Create a stylist
- Read all stylists
- Read one stylist
- Update a stylist
- Delete a stylist
- Handle invalid requests
- Handle missing stylist IDs
- Return structured JSON responses

## Team

Spotlight is a team project for CSC3050 by Derrich Tawiah and Mahyrah Shamseddine, later taken over by Douglas Mata-Sanchez and Kevin Borges.

The project was started by Derrich and Mahyrah, and was inherited later to fulfil the database and JWT authentication requirements by Douglas and Kevin. 
