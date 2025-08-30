import express from 'express';
import {createServer} from 'http';
import { Server } from 'socket.io';
import { engine } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';


import vistasRouter from "./routers/vistaRouter.js"
import ProductsManager from "./data/productsManager.js"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const aplicacion = express();
const servidorHttp = createServer(aplicacion);
const io = new Server(servidorHttp);

const gestorProductos = new ProductsManager()

//middleware

aplicacion.use(express.json())
aplicacion.use(express.urlencoded({ extended: true }))
aplicacion.use(express.static(path.join(__dirname, "public")))

aplicacion.engine("handlebars", engine())
aplicacion.set("view engine", "handlebars")
aplicacion.set("views", path.join(__dirname,"views"))

aplicacion.set("io", io)
//rutas
aplicacion.use("/", vistasRouter);

// websocket
io.on("connection",(socket)=>{
    console.log("cliente conectado");

    //enviar escucha eliminar el producto

    //envio del producto a conectar
    socket.emit("productosActualizados",gestorProductos.obtenerProductos())

    //escucha cuando se crea producto
    socket.on("nuevoProducto",(producto) =>{
        gestorProductos.agregarProducto(producto)
        io.emit("productosActualizados",gestorProductos.obtenerProductos())
    })

    //se escucha cuando se elimina un producto
    socket.on("eliminarProducto",(idProducto)=>{
        gestorProductos.eliminarProducto(idProducto)
        io.emit("productosActualizados", gestorProductos.obtenerProductos())
    }) 

    socket.on("disconnect",()=>{
        console.log("cliente desconectado")
    })
})

const PUERTO = 8080;

servidorHttp.listen(PUERTO, ()=>{
    console.log(`https://localhost:${PUERTO}`)
})