import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../dist/generated/prisma/client.js";

const adapter = new PrismaMariaDb({
      host: 'localhost',
      port: 3306,
      user: 'root',
      password: '1111',
      database: 'event-db',
      connectionLimit: 5,
    });
const prisma = new PrismaClient({ adapter });
async function main() {
    const result =
await prisma.event_categories.createMany({
  data: [
    { name: 'Corporate party' },
    { name: 'Birthday' },
    { name: 'Wedding' },
    { name: 'Gala' },
    { name: 'Funeral' },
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