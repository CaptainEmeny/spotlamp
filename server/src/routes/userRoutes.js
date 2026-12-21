import express from "express";
import { createUser, getUserByEmail } from "../services/stylistAccess.js";
import { verifyPassword } from "../services/password.js";

const router = express.Router();

// Registration Route
// username, email, and password input are validated. Password must be atleast 8 characters.
router.post("/register", async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    if (
      typeof username !== "string" || !username.trim() ||
      typeof email !== "string" || !email.trim() ||
      typeof password !== "string" || password.length < 8
    ) {
      return res.status(400).json({
        error: "Provide a username, email, and password of at least 8 characters"
      });
    }

    //creates user object that is returned with username, email, and password
    const user = await createUser({
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password
    });

    res.status(201).json({
      message: "Registration successful",
      userId: user.id
    });
  } catch (error) {
    //error code P2002 is a unique constraint violation, usernames must be unique in the user table
    if (error.code === "P2002") {
      return res.status(409).json({
        error: "Username or email already exists"
      });
    }
    next(error);
  }
});

// Login Route works very similar to above route. It creates object with email and passwordHash
// once the hash is verified a session token is created which authorizes the user permissions into their account
// once the user logs out, the session token expires and they must relog in to generate a new session token that enables
// them access to their account. 
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({ error: "Invalid input" });
    }

    const user = await getUserByEmail(email.trim().toLowerCase());

    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return res.status(401).json({
        error: "Invalid email or password"
      });
    }

    req.session.regenerate((err) => {
      if (err) return next(err);

      req.session.userId = user.id;
      // notice we specify  they are a user. Stylists/slon accounts would have different privelages if we were to keep
      // building it up
      req.session.accountType = "user";

      req.session.save((err) => {
        if (err) return next(err);

        res.json({ message: "Login successful" });
      });
    });
  } catch (error) {
    next(error);
  }
});

export default router;