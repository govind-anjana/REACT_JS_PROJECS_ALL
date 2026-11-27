import express from 'express';
import { AddTodo, AllDataShow, DeleteTodo, UpdateTodo } from '../controller/TodoController.js';

const router=express.Router();

router.post("/AddTodo",AddTodo);
router.get("/AllData",AllDataShow);
router.put("/UpdateTodo/:id",UpdateTodo);
router.delete("/DeleteTodo/:id",DeleteTodo);

export default router