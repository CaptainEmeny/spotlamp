import "dotenv/config";
import stylists from "../data/stylists.js";
import { hashPassword } from "./password.js";

import pkg from "@prisma/client";
const { PrismaClient } = pkg;
import { PrismaPg } from "@prisma/adapter-pg";

//points to a specific database that holds information about the session (session.db)
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL_POOLED ?? process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });
const publicStylistFields = {
  id: true,
  name: true,
  location: true,
  email: true,
  specialties: true,
  bio: true,
};

export async function reset() {
  await prisma.stylists.deleteMany();
  const seedData = await Promise.all(
    stylists.map(async ({ password, ...stylist }) => ({
      ...stylist,
      passwordHash: await hashPassword(password),
    })),
  );
  await prisma.stylists.createMany({ data: seedData });
}

export async function listStylists() {
  return prisma.stylists.findMany({
    orderBy: { id: "asc" },
    select: publicStylistFields,
  });
}

export async function getStylist(id) {
  if (id === null) return null;
  return prisma.stylists.findUnique({
    where: { id },
    select: publicStylistFields,
  });
}

export async function createStylist({
  name,
  location,
  email,
  password,
  specialties,
  bio,
}) {
  const passwordHash = await hashPassword(password);
  return prisma.stylists.create({
    data: { name, location, email, passwordHash, specialties, bio },
    select: publicStylistFields,
  });
}

export async function updateStylist(id, data) {
  return prisma.stylists.update({
    where: { id },
    data,
    select: publicStylistFields,
  });
}

export async function deleteStylist(id) {
  if (!(await getStylist(id))) return false;
  await prisma.stylists.delete({ where: { id } });
  return true;
}

export async function createUser({ username, email, password }) {
  const passwordHash = await hashPassword(password);

  return prisma.users.create({
    data: {
      username,
      email,
      passwordHash
    },
    select: {
      id: true,
      username: true,
      email: true
    }
  });
}

export async function getUserByEmail(email) {
  return prisma.users.findUnique({
    where: { email }
  });
}

export async function getUserById(id) {
  return prisma.users.findUnique({
    where: { id },
    select: {
      id: true,
      username: true
    }
  });
}



export async function disconnect() {
  await prisma.$disconnect();
}