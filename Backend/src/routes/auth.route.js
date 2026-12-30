import { Router } from "express";
import authController from "../controllers/auth.controller.js";
import authmiddleware from "../middleware/auth.middleware.js";
const authRouter = Router();

authRouter.post('/register', authController.register );
authRouter.post('/login', authController.login);
authRouter.get('/logout', authController.logout);
authRouter.get('/getme', authmiddleware.getme, authController.getme);


export default authRouter;
