// Express router keeps the stylist endpoints separate from the server setup.
import { Router } from "express";
import { requireAuth } from "../auth-middle/auth.js"; 

import {
    getAllStylists,
    getStylistById,
    createStylist,
    updateStylist,
    deleteStylist
} from "../controllers/stylistController.js";

const router = Router();

//test private endpoint
router.get("/test/protected", requireAuth, (req, res) => {
  res.json({
    message: "You successfully accessed a protected endpoint!",
    userId: req.session.userId
  });
});

//Public endpoints
//Creates a new stylist
router.post("/", createStylist);

//Private endpoints
//All stylists
router.get("/", requireAuth,  getAllStylists);

//Returns stylists by their ID
router.get("/:id", requireAuth, getStylistById);

//Updates an existing stylist
router.patch("/:id", requireAuth, updateStylist);

//Deletes a stylist
router.delete("/:id", requireAuth, deleteStylist);

export default router;
