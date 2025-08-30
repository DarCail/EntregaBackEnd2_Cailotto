export default class ProducstManager{
    constructor(){
        this.productos = [];
        this.contadorId = 1;
    }

    obtenerProductos(){
        return this.productos;
    }

    agregarProducto(producto){
        const nuevoProducto = {
            id: this.contadorId++,
            ...producto,
        };
        this.productos.push(nuevoProducto)
        return nuevoProducto
    }

    eliminarProducto(id){
        this.productos = this.productos.filter((p)=> p.id !== parseInt(id));
    }
}