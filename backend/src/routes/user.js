import express from "express";
import { register, login, logout ,getUser} from "../controller/user.js";
import validate from "../middleware/validate.js";
import { userLogin, userRegister } from "../schema/user.js";
import wrapAsync from "../utils/wrapAsync.js";
import validateTokenAndFindUser from "../middleware/loginMiddleware.js"

const router = express.Router();



// Register
router.post("/register", validate(userRegister), wrapAsync(register));

// Login
router.post("/login", validate(userLogin), wrapAsync(login));

// Logout
router.post("/logout", wrapAsync(logout));


// Get logged-in user
router.get("/me",validateTokenAndFindUser,wrapAsync(getUser));

export default router;