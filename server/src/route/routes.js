import express from 'express';
import { addTask, getTask } from '../controller/todoController.js'

const route = express.Router();

route.post("/add", addTask);
route.get("/get", getTask);

export default route;