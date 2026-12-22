import express from "express"
import stylistRoutes from "./src/routes/stylistRoutes.js"
import session from "express-session";
import pgSession from "connect-pg-simple";
import userRoutes from "./src/routes/userRoutes.js";
import cors from "cors";
import { getUserById } from "./src/services/stylistAccess.js";

const SQLiteStore = SQLiteStoreFactory(session);
const app = express();
const PORT = 3000;

// Parse incoming requests

/*Vercel*/
app.use(
  cors({
    origin: [
      "https://projectborges.com",
      "https://www.projectborges.com",
      "http://localhost:5173",
    ],
    credentials: true,
  })
);

/*Express*/
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configure sessions

const PgStore = pgSession(session);
app.set("trust proxy", 1); // Required behind Vercel's proxy for secure cookies

app.use(
  session({
    store: new PgStore({
      conString: process.env.DATABASE_URL_POOLED ?? process.env.DATABASE_URL,
      createTableIfMissing: true,
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 1000 * 60 * 60 * 24,
    },
  })
);

app.use("/api/auth", userRoutes);

app.post("/login", async (req, res, next) => {
  try {

    // Retrieve the user from your database here.
    // This example assumes user has already been found.
    // Get credentials from the login form
    const { username, password } = req.body;

    // Validate input
    if (typeof username !== "string" ||
        typeof password !== "string" ||
        !username || !password) {
      return res.status(400).json({
        error: "Username and password are required"
      });
    }

    // Find user in database
    const user = await prisma.users.findUnique({
      where: { username }
    });


    if (!user) {
      return res.status(401).json({
        error: "Invalid credentials"
      });
    }

    const valid = await verifyPassword(
      password,
      user.passwordHash
    );

    if (!valid) {
      return res.status(401).json({
        error: "Invalid credentials"
      });
    }

    req.session.regenerate((err) => {
      if (err) return next(err);

      req.session.userId = user.id;
      req.session.accountType = "user";

      req.session.save((err) => {
        if (err) return next(err);

        res.json({
          message: "Login successful"
        });
      });
    });

  } catch (err) {
    next(err);
  }
});

app.get("/api/auth/me", async (req, res, next) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({
        authenticated: false
      });
    }

    const user = await getUserById(req.session.userId);

    if (!user) {
      return res.status(401).json({
        authenticated: false
      });
    }

    res.json({
      authenticated: true,
      userId: user.id,
      username: user.username
    });

  } catch (error) {
    next(error);
  }
});

app.use(express.json());
app.use("/api/stylists", stylistRoutes);

app.use((error, req, res, next) => {
  console.error("Request failed:", error);
  if (res.headersSent) return next(error);
  res.status(500).json({ error: "The request could not be completed." });
});

app.listen(PORT, () => {
  console.log("Express backend is running....")
})
