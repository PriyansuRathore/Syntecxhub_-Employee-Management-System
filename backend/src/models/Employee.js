import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters long"],
      maxlength: [60, "Name must be at most 60 characters long"]
    },
    role: {
      type: String,
      required: [true, "Role is required"],
      trim: true,
      minlength: [2, "Role must be at least 2 characters long"],
      maxlength: [50, "Role must be at most 50 characters long"]
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      unique: true,
      match: [/^\S+@\S+\.\S+$/, "Enter a valid email address"]
    },
    department: {
      type: String,
      required: [true, "Department is required"],
      trim: true,
      minlength: [2, "Department must be at least 2 characters long"],
      maxlength: [50, "Department must be at most 50 characters long"]
    },
    salary: {
      type: Number,
      required: [true, "Salary is required"],
      min: [0, "Salary cannot be negative"]
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

export const Employee = mongoose.model("Employee", employeeSchema);
