import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const creatorId = 2; // can also create it inside .env

const tasks = [1, 2, 3, 4].map((n) => ({
  title: `Task ${n}`,
  description: `Description for Task ${n}`,
  status: "PENDING",
  createdBy: creatorId,
}));

const seedTasks = async () => {
  console.log("Seeding tasks...");
  try {
    for (const task of tasks) {
      await prisma.task.create({ data: task });
    }
    console.log("Tasks seeded successfully.");
  } catch (error) {
    console.error("Error seeding tasks: ", error);
  } finally {
    await prisma.$disconnect();
  }
};

seedTasks().catch((error) => {
  console.error("Error in seedTasks: ", error);
  process.exit(1);
});