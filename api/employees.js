import express from "express";
import {
  createEmployee,
  deleteEmployee,
  getEmployee,
  getEmployees,
  updateEmployee,
} from "#db/queries/employees";

const router = express.Router();

router.get("/", async (req, res) => {
  const employees = await getEmployees();
  res.json(employees);
});

router.post("/", async (req, res) => {
  const { name, birthday, salary } = req.body || {};
  if (!name || !birthday || salary == null) {
    return res.status(400).send("Name, birthday, and salary are required.");
  }

  const employee = await createEmployee({ name, birthday, salary });
  res.status(201).json(employee);
});

router.get("/:id", async (req, res) => {
  const employee = await getEmployee(req.params.id);
  if (!employee) {
    return res.status(404).send("Employee not found.");
  }

  res.json(employee);
});

router.delete("/:id", async (req, res) => {
  const employee = await deleteEmployee(req.params.id);
  if (!employee) {
    return res.status(404).send("Employee not found.");
  }

  res.sendStatus(204);
});

router.put("/:id", async (req, res) => {
  const { name, birthday, salary } = req.body || {};
  if (!name || !birthday || salary == null) {
    return res.status(400).send("Name, birthday, and salary are required.");
  }

  const id = req.params.id;
  const employee = await updateEmployee({ id, name, birthday, salary });
  if (!employee) {
    return res.status(404).send("Employee not found.");
  }

  res.json(employee);
});

export default router;
