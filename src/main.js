console.log("========================================");
console.log("Hola mundo desde src/main.js");
console.log("========================================");



import mongoose from "mongoose";

const DB_URL = "mongodb://localhost:27017";
const DB_NOMBRE = "MI_BASE_DE_PRACTICA";

async function conectarConMongo() {
  try {
    console.log("========================================");
    console.log("Intentando conectar a MongoDB...");
    await mongoose.connect(`${DB_URL}/${DB_NOMBRE}`);
    console.log(`Conectado correctamente a MongoDB (${DB_NOMBRE})`);
    console.log("========================================");
  } catch (error) {
    console.log("========================================");
    console.log("Error al conectar a MongoDB:");
    console.log(error.message);
    console.log("========================================");
  }
}

conectarConMongo();