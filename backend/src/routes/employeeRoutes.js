import { Router } from "express";
import {
  createEmployee,
  deleteEmployee,
  getEmployeeById,
  getEmployees,
  updateEmployee
} from "../controllers/employeeController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const router = Router();

router.get("/", asyncHandler(getEmployees));
router.get("/:id", asyncHandler(getEmployeeById));
router.post("/", asyncHandler(createEmployee));
router.put("/:id", asyncHandler(updateEmployee));
router.delete("/:id", asyncHandler(deleteEmployee));

export default router;
