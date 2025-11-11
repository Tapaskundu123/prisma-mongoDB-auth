import express from "express";
import { signUp } from "../controllers/userController.js";

export const router = express.Router();

router.route('/signup').post(signUp)