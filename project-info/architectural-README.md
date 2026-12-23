# Architectural Analysis and Defense

In this document we go into some of the design choices we made. It serves as a final analysis/overview of our project after reaching a stopping point for the semester. 

## System Architecture Overview

Spotlight contains 2 main directories, one that holds the backend components(server) and one that holds all the frontend components(spotlamp). The project-info directory contains additional documentation that might be necessary for running and maintaining this project. A diagram of the file structure is provided below., Note that our database tier is also contained within the server directory. Our project currently contains 3 databases, one for stylists and their salons(Stylists), one for salon customers(Users), and one that holds session information such as the session token. when the session expires, session ID, etc.(sessions.db).  

#### Project Structure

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

## Technology Selections and their limitations / tradeoffs

The following technologies were used within this project:

#### Technologies Used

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
- Prisma
- Git
- GitHub

The majority of the technologies selected in this project were used simply because this is intended to be a small-scale project and because they were taught in class and most of the developers who worked on the project had no experience with other alternatives. That being said, we find that most of the technologies used were strong options that we can still defend as good choices for this project. The 2 "stars" of this project are Vite with React and Node.js with Express. As you might be able to tell in a project like ours which really has a lot of very similar components, the ability to break up aspects of the page into reusable components was incredibly helpful. React router also allows navigation without whole page reloads and helps us more easily create protected routes, while built-in state management helped us offer more interactivity for the user. 

Using Node.js and Express was a strong choice because Express provides a relatively lightweight way to create API endpoints to support CRUD and database operations while staying in the same JavaScript language. Node.js already has all the packages and tools you need to add further functionality later such as the scrypt authentication, express-session for session token generation, and connect-sqlite3 which is key in facilitating connection between the server and our database. Really one of the only downsides with it is single-threaded and really designed for I/O bound tasks. So when were serving different components through the server such as images or CSS, Express adds unnecessary processing and memory overhead that I would fix if I wanted to eventually scale, epecially with all the exernal components that is associated with a website like ours. In production we are using Vercel as a CDN, which largely removes this problem as it has its own dedicated reverse proxy. 

One architectural issue with this project is that the server is part of the application and not hosted on its own isolated environment. Only one layer needs to be affected by a spike in web-traffic or requests for both of them to be taken down. If I were rebuilding the application, I would likely keep the Vite + React frontend and host my server on some external platform so that a bottleneck in either one wouldn't collapse all operations. I really don't know what that alternative option might be but it will likely not be free and come with more maintenance and administration responsibilities. Obviously I wouldn't consider it for a small-scale application like ours, but it would be good to look into in a real-world project. 

We used Vitest, Supertest, and Playwright as our technologies for testing across the stack. These were excellent choices that have become really industry standards for testing (from what I can tell anyways), and given how relatively straightforward they are, it really made sense to use them in our project to ensure that each layer was working just as intended. 

SQLite was a good choice for our small application as this was just supposed to be a learning experience and we are not expecting many users to use the application. The 2 biggest downsides of SQLite is that all the information is stored directly in a local file and only one operation can be performed at a time. If more than one user tried to register at a time or tried to perform any basic CRUD operation, one of them would not be able to and it would create a poor user experience. This is immediately mitigated by a platform like PostgreSQL, it's also hosted on an independent server. Because of the bigger scale it would likely come with more setup and administration requirements, however, it does seem like the adequate choice. 

Overall, for this project we are happy with the technologies chosen. Even though there is always room for improvement with any of these technologies and really no consideration was made into alternatives as we wanted to be able to follow along in class, I think these are good choices for a small-scale web application.   
## Security Design Decisions

We use the Node.js package scrypt for password hashing, and the express-sessions package to create session tokens for user authorization as they move throughout the website. All passwords are hashed before they enter any of our systems so there is no way that we could know them, the input from the user is hashed and compared to a stored hash in the user database. This makes it impossible for man-in-the-middle attack to to intercept their password or for us to be hacked and someone to get access to a database with that login info. Their password must be 8 characters long, in the future we will have to include a more secure password policy because it really is quite insecure as it is right now. 

Once authenticated, express-sessions creates a session token for the user as they make HTTP requests across the website. This allows us to know that they are authenticated and understand they are a registered and authenticated user, without knowing needing to ask them to repeatedly register each time. Once the user logs out or their session token expires they must relog in and once again verify they are who they say they are.

While certain end point functionality was not implemented for the user on the front end, once authenticated, a user is able to see all salons/stylists registered on the website, update stylist information, and delete a stylist profile from our database. Right now, once any user is registered, they immediately can access those operations, in the future we would add account privileges for different types of users such as salons and users which is why there are currently 2 databases for each one. For obvious reasons you don't want any user to be able to delete any stylist, or for a user to edit a salon posting even though they don't own a salon. 

For the sake of the class project, a very simple authentication scheme was implemented using tools already existing within the node.js package. If were to keep working on this I would want to implement a stronger and more robust password policy as well as as JWT tokens instead of express-sessions since it is the standard at least for sign-in. Due to payload size and the stateless nature of JWT tokens, I think it would be far difficult to use to manage users compared to the stateful sessions database that is far more easily maintained, however for initial login and maybe some type of muti-step authentication that would eventually be added, I can see it being used.  

## Testing Strategy Rationale


## Lessons learned / reflection
