import express from "express";
import { registerUser, loginUser } from '../controllers/userController.js';
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

