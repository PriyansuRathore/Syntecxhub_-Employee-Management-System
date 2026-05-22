import { Employee } from "../models/Employee.js";

const sanitizePayload = (body) => ({
  name: body.name?.trim(),
  role: body.role?.trim(),
  email: body.email?.trim(),
  department: body.department?.trim(),
  salary: Number(body.salary)
});

export const getEmployees = async (_req, res) => {
  const employees = await Employee.find().sort({ createdAt: -1 });
  res.json(employees);
};

export const getEmployeeById = async (req, res) => {
  const employee = await Employee.findById(req.params.id);

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  return res.json(employee);
};

export const createEmployee = async (req, res) => {
  const employee = await Employee.create(sanitizePayload(req.body));
  res.status(201).json(employee);
};

export const updateEmployee = async (req, res) => {
  const employee = await Employee.findByIdAndUpdate(
    req.params.id,
    sanitizePayload(req.body),
    {
      new: true,
      runValidators: true
    }
  );

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  return res.json(employee);
};

export const deleteEmployee = async (req, res) => {
  const employee = await Employee.findByIdAndDelete(req.params.id);

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  return res.json({ message: "Employee deleted successfully" });
};
