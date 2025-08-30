//front con socket io

const lista = document.getElementById("listaProductos")
const form = document.getElementById("formProducto")

form.addEventListener("submit",(e)=>{
    e.preventDefault()
    const nombre= document.getElementById("nombre").value
    const precio= document.getElementById("precio").value

    socket.emit("nuevoProducto",(nombre,precio))
    form.reset()
})

socket.on("productosActualizados",(productos)=>{
    lista.innerHTML= ""

    productos.forEach((p) => {
        const item = document.createElement("li")
        item.innerHTML = `<strong>${p.nombre}</strong> - $${p.precio}
        <button onclick = "eliminarProductos(${p.id})> ❌ </button>
        `
        lista.appendChild(item)  
    });

})

function eliminarProducto(id){
    Socket.emit("eliminarProducto", id)
}

function eliminarProducto(id){
    Socket.emit("eliminarProducto", id)
}