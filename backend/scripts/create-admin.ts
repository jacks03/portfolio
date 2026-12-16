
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

const readPassword = (): Promise<string> =>
  new Promise((resolve, reject) => {
    if (!stdin.isTTY) {
      reject(new Error("Se requiere una terminal interactiva."));
      return;
    }

    stdout.write("Contraseña: ");
    stdin.setRawMode(true);
    stdin.resume();

    let password = "";

    const cleanup = () => {
      stdin.setRawMode(false);
      stdin.removeListener("data", onData);
    };

    const onData = (data: Buffer) => {
      for (const char of data.toString()) {
        if (char === "\u0003") {
          cleanup();
          stdout.write("\n");
          reject(new Error("Operación cancelada."));
          return;
        }

        if (char === "\r" || char === "\n") {
          cleanup();
          stdout.write("\n");
          resolve(password);
          return;
        }

        if (char === "\u007f" || char === "\b") {
          password = password.slice(0, -1);
          continue;
        }

        password += char;
      }
    };

    stdin.on("data", onData);
  });

const createAdmin = async () => {
  try {
    console.log("\n=== CREAR ADMINISTRADOR ===\n");

    const name = (await rl.question("Nombre: ")).trim();
    const email = (await rl.question("Correo: "))
      .trim()
      .toLowerCase();

    rl.close();

    const password = await readPassword();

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
