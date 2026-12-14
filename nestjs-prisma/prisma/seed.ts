import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../src/generated/prisma/client.js";
import { hash } from "bcrypt";
const adapter = new PrismaMariaDb({
  host: "localhost",
  port: 3306,
  user: "root",
  password: "1111",
  database: "event-db",
  connectionLimit: 5,
});
const prisma = new PrismaClient({ adapter });
async function main() {
  const result = await prisma.event_categories.createMany({
    data: [
      { name: "Corporate party" },
      { name: "Birthday" },
      { name: "Wedding" },
      { name: "Gala" },
      { name: "Funeral" },
    ],
    skipDuplicates: true,
  });

  await prisma.user.createMany({
    data: [
      {
        username: "SaranciucNichita",
        email: "saranciucnichita@gmail.com",
        password: await hash("saranciucnichita", 10),
        locationId: 2,
      },
      {
        username: "IonPopescu",
        email: "ionpopescu@usarb.md",
        password: await hash("ionpopescu", 10),
        locationId: 4,
        role: "coord",
      },
      {
        username: "Sergiu",
        email: "sergiu@gmail.com",
        password: await hash("sergiu123", 10),
        locationId: 3,
      },
      {
        username: "Ecaterina",
        email: "ecaterina@outlook.com",
        password: await hash("ecaterinaabc", 10),
        locationId: 4,
        role: "lead",
      },
    ],
    skipDuplicates: true,
  });

  await prisma.event.createMany({
    data: [
      {
        clientId: 1,
        name: "Intalnirea la USARB",
        address: "Universitarea USARB",
        locationId: 2,
        duration: 100,
        status: "in_progress",
        estimatedBudget: 3000,
        categoryId: 4,
        organizerId: 2,
      },
      {
        clientId: 1,
        name: 'Concert "Ziua nopții"',
        address: "Teatrul Vasile Alecsandri",
        locationId: 2,
        duration: 120,
        status: "cancelled",
        estimatedBudget: 4000,
        categoryId: 1,
        organizerId: 3,
      },
      {
        clientId: 1,
        name: "Felicitarea",
        address: "Acasa, str. Victoriei",
        locationId: 4,
        duration: 80,
        status: "completed",
        estimatedBudget: 5000,
        categoryId: 3,
        organizerId: 2,
      },
    ],
    skipDuplicates: true,
  });

  console.log({ result });
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
