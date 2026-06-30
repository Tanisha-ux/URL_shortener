import express from "express";
import urlRoutes from "./routes/url.js";
import path from "path"
import staticRouter from "./routes/staticRouter.js";

const app=express();
const PORT=3000;

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));


app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/", staticRouter);
app.use("/", urlRoutes);


app.listen(PORT,()=>{
    console.log(`Server Running at PORT:${PORT}`)
})