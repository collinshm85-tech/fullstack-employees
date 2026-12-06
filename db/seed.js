import db from "#db/client";
import { createEmployee } from "#db/queries/employees";

await db.connect();
await seedEmployees();
await db.end();
console.log("🌱 Database seeded.");

async function seedEmployees() {
  const employees = [
    { name: "Ava Martin", birthday: "1992-03-14", salary: 54000 },
    { name: "Noah Lee", birthday: "1989-07-22", salary: 61000 },
    { name: "Mia Patel", birthday: "1995-11-03", salary: 58000 },
    { name: "Ethan Lopez", birthday: "1990-01-18", salary: 63000 },
    { name: "Zoe Kim", birthday: "1997-05-09", salary: 52000 },
    { name: "Liam Brown", birthday: "1987-12-27", salary: 68000 },
    { name: "Ella Wilson", birthday: "1993-08-11", salary: 57000 },
    { name: "Lucas Davis", birthday: "1991-06-06", salary: 60000 },
    { name: "Nora Clark", birthday: "1996-04-25", salary: 55000 },
    { name: "Owen Hall", birthday: "1988-10-15", salary: 65000 },
  ];

  for (const employee of employees) {
    await createEmployee(employee);
  }
}
