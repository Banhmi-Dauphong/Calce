import express from "express";
import { 
    login, 
    logout, 
    signup, 
    updateProfile, 
    checkAuth, 
    key, 
    deletePublicKey, 
    savePublicKey 
} from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

router.put("/update-profile", protectRoute, updateProfile);

router.get("/check", protectRoute, checkAuth);

router.post("/save-public-key", savePublicKey);

router.get("/public-key/:userId", key);

router.delete("/public-key/:userId", deletePublicKey);


export default router;
