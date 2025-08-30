import { Router } from "express";
import ProducstManager from "../data/productsManager.js";

const router = Router();
const gestorProductos = new ProducstManager();

router.get("/",(req, res)=>{
    res.render("home", {productos: gestorProductos.obtenerProductos() });
});

router.get("/realTimeProducts",(req, res)=>{
    res.render("realTimeProducts");
});

export default router;