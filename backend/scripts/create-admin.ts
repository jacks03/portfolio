
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const prisma = new PrismaClient();

const rl = createInterface({
  input: stdin,
  output: stdout,
});

const createAdmin = async () => {
  try {
    console.log("\n=== CREAR ADMINISTRADOR ===\n");

    const name = (await rl.question("Nombre: ")).trim();
    const email = (await rl.question("Correo: "))
      .trim()
      .toLowerCase();

    const password = await rl.question("Contraseña: ");

    if (!name || !email || password.length < 8) {
      throw new Error(
        "Completa todos los campos. La contraseña debe tener al menos 8 caracteres."
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      console.log("\nYa existe un usuario con ese correo.");
      return;
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const admin = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: "ADMIN",
      },
    });

    console.log("\nAdministrador creado correctamente.");
    console.log({
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    });
  } catch (error) {
    console.error("\nError creando administrador:", error);
    process.exitCode = 1;
  } finally {
    rl.close();
    await prisma.$disconnect();
  }
};

createAdmin();
