// console.log("EXUCUTED");

// import moment from "moment";

// const currentTime = moment().format("YYYY MM DD");
// console.log(currentTime);

// const person: string = "Martin";
// const count: number = 100;

//Arcgitectural patterns: MVC, DI (Dependency Injection), MVP

// MVC = MODEL VUEW CONTROLLER

//Design pattern: Middleware, Decotor

// import dotenv from "dotenv"
// dotenv.config();

// console.log("PORT: ",process.env.PORT)

// console.log("MONGO_URL: ", process.env.MONGO_URL)

//CLUSTER=>DATABASE=>COLLECTION=>D OCUMENT

import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import app from './app'

mongoose
  .connect(process.env.MONGO_URL as string, {})
  .then((data) => {
    console.log("MongoDB connection succeed");
    const PORT = process.env.PORT ?? 3003;
    app.listen(PORT, function () {
      console.log(`The server is running succesfully on port: ${PORT}`)
      console.log(`Admin project on http://localhost:${PORT}/admin \n`)
    })
  })
  .catch((err) => console.log("ERROR on connection MongoDB", err));
