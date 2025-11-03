import express from 'express'
import {registerUser ,loginUser , dashboard , verifyUser }  from '../CONTROLLERS/userController.js'
const router = express.Router();

router.post('/register', registerUser );
router.post('/login', loginUser)
router.get('/dashboard', verifyUser, dashboard);

export default router;

