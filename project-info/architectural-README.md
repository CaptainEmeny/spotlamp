# Architectural Analysis and Defense

In this document we go into the design choices chosen for this project. It serves as a final analysis/overview of our project after reaching a stopping point for the semester. 

## System Architecture Overview

Spotlight contains 2 main directories, one that holds the backend components(server) and one that holds all the frontend components(spotlamp). The project-info directory contains additional documentation that might be necessary for running and maintaining this project. A diagram of the file structure is provided below. Note that our database tier is also contained within the server directory. Our project currently contains 3 databases, one for stylists and their salons(Stylists), one for salon customers(Users), and one that holds session information such as the session token. when the session expires, session ID, etc.(sessions.db).  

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

The majority of the technologies selected in this project were used simply because this is intended to be a small-scale project and because they were taught in class and most of the developers who worked on the project had no experience with other alternatives. That being said, we find that most of the technologies used were strong options that we can still defend as good choices for this project. The 2 "stars" of this project are Vite with React and Node.js with Express. As you might be able to tell in a project like ours which incorporated many similar frontend components, the ability to break up aspects of the page into reusable components was incredibly helpful, making React a strong choice for this project. React router also allows navigation without whole page reloads and helps us more easily create protected routes, while built-in state management helped us offer more interactivity for the user. We felt there was no downside to this for our frontend, it likely would have been what we used had this been a personal project.

Using Node.js and Express was a strong choice because Express provides a relatively lightweight way to create API endpoints to support CRUD and database operations while staying in the same JavaScript language. Node.js already has all the packages and tools you need to add further functionality later such as the scrypt hashing for authentication, express-session for session token generation, and connect-sqlite3 for facilitating connection between the server and our database. One of the only downsides with an express server is that it is single-threaded and really designed for I/O bound tasks. So when we are serving different components through the server such as images or CSS, Express adds unnecessary processing and memory overhead that I would fix if I wanted to eventually scale, especially with the amount of external components associated with a website like ours. In production we are using Vercel as a CDN, which largely removes this problem as it has its own dedicated reverse proxy. 

One architectural issue with this project is that the server is part of the application and not hosted on its own isolated environment. Only one layer needs to be affected by a spike in web-traffic or requests for both of them to be taken down. If I were rebuilding the application, I would likely keep the Vite + React frontend and host my server on some external platform so that a bottleneck in either one wouldn't collapse all operations. I really don't know what that alternative option might be but it will likely not be free and come with more maintenance and administration responsibilities. Obviously I wouldn't consider it for a small-scale application like ours, but it would be good to look into in a real-world project. 

We used Vitest, Supertest, and Playwright as our technologies for testing across the stack. These were excellent choices that have become really industry standards for testing (from what I can tell anyways), and given how relatively straightforward they are, it really made sense to use them in our project to ensure that each layer was working just as intended. 

SQLite was a good choice for our small application as this was just supposed to be a learning experience and we are not expecting many users to use the application. The 2 biggest downsides of SQLite is that all the information is stored directly in a local file and only one operation can be performed at a time. If more than one user tried to register at a time or tried to perform any basic CRUD operation, one of them would not be able to and it would create a poor user experience. This is immediately mitigated by a platform like PostgreSQL, it's also hosted on an independent server. Because of the bigger scale it would likely come with more setup and administration requirements, however, it does seem like the adequate choice. 

Overall, for this project we are happy with the technologies chosen. Even though there is always room for improvement with any of these technologies and really no consideration was made into alternatives as we wanted to be able to follow along in class, I think these are good choices for a small-scale web application.   
## Security Design Decisions

We use the Node.js package scrypt for password hashing, and the express-sessions package to create session tokens for user authorization as they move throughout the website. All passwords are hashed before they enter any of our systems so there is no way that we could know them, the input from the user is hashed and compared to a stored hash in the user database. This makes it impossible for man-in-the-middle attack to to intercept their password or for us to be hacked and someone to get access to a database with that login info. Their password must be 8 characters long, in the future we will have to include a more secure password policy because it really is quite insecure as it is right now. 

Once authenticated, express-sessions creates a session token for the user as they make HTTP requests across the website. This allows us to know that they are  registered and authenticated user, without needing to ask them to repeatedly register each time. Once the user logs out or their session token expires after a certain amount of time, they must relog in and once again verify they are who they say they are.

While certain end point functionality was not implemented for the user on the front end, once authenticated, a user is able to see all salons/stylists registered on the website, update stylist information, and delete a stylist profile from our database. Right now, once any user is registered, they immediately can access those operations, in the future we would add account privileges for different types of users such as salons and users which is why there are currently 2 databases for each one. For obvious reasons you don't want any user to be able to delete any stylist, or for a user to edit a salon posting even though they don't own a salon. The only public end point available is being able to sign up as a stylist or user, all other services are protected and exclusive to registered users.  

For the sake of the class project, a very simple authentication scheme was implemented using tools already existing within the node.js package. If were to keep working on this I would want to implement a stronger and more robust password policy as well as as JWT tokens instead of express-sessions since it is the standard at least for sign-in. Due to payload size and the stateless nature of JWT tokens, I think it would be far difficult to use to manage users compared to the stateful sessions database that is far more easily maintained, however for initial login and maybe some type of muti-step authentication that would eventually be added, it would likely be used.  

## Testing Strategy Rationale

For testing, we used Vitest, Supertest, and Playwright to conduct testing across all three tiers in the stack. When we received this project all API calls and end points seemed to be functional so it really made more sense to test whether things were working once more inter-layer communication was involved as there was a higher chance of it breaking. For unit testing, we examine the following: if a stylist can be returned from the database service, if a stylist can be created through the database service, and if a short password is rejected upon a registration attempt. These all require communication from the user to the backend across various layers and are really crucial to other website operations. These really are the main components that are currently working, and that testing felt sufficient given that they are really only operating at their most basic level. 

For integration testing, we tested the format for a single HTTP request, the GET /api/stylists endpoint, which is supposed to return specified information about the stylist for every single stylist in our database as specified in the API contract. We did this really more for the sake of the assignment, like we said, we tested all CRUD endpoints when we first inherited the project and there is really is no way for the user to actually perform any of these operations from the frontend so it was almost not worth testing since they wouldn't be included in the production model.

For E2E testing, we used Playwright to test an authenticated and unauthenticated login attempt creating fake credentials for it to attempt. The response was successful when we tested the login route locally, and we were not able to test it once we deployed the website. We did verify that its functional, but unfortunately due to lack of time, that will be the best we'll get for our production model. Nonetheless, even if the test does only work locally, it is good to know that the test came back successful and that one of the core functionality necessary for the project is functional locally, and to some extent, in production. 

## Lessons learned / reflection

Overall I felt that working on both this inherited project and our original one allowed us to immerse ourselves in the software development work cycle for a web application. Prior to beginning either project, we really had limited experience with the technologies used in this project. While we both had some experience with web-development and could more or less understand some of the initial aspects of this project, building this project along with in-class lectures and minilabs certainly helped us better understand what we were doing at a more technical level. It was great being able to apply the theory we were learning both in class and outside into a functional project. 

This is also one of the first times that we are working on a long-term project as part of team so we were also navigating the challenges of GitHub workflows and communication/project management within a team. Overall it was enjoyable, and while our projects were likely not interesting enough for us to continue development outside of this class, we look forward to applying what we've learned both in future web applications, and as collaborative software developers. 

#### Future Work / Shortcomings

This project is far from complete. Here are some suggestions for future work that could be done on this project: 

- Add CRUD functionality so users can perform all 4 operations based on their account privileges through the frontend
- Implement JWT authentication for SSO and update password policy for login
- Update search bar algorithm. It seems to have not been working once the database was more populated and doesn't work at all in production so it was likely broken by a subsequent feature update
- We currently created a mock user dashboard for when when a user logs in, a functional dashboard should eventually be created for accounts with different privilages
- Our current database model is very simple, as we expand, it makes more sense to hold different information in separate databases. This is a proposed model:

  [![spotlamp-database-model.png](https://i.postimg.cc/P5LsZ2f7/spotlamp.png)](https://postimg.cc/pmt6MQFQ)
