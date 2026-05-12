export function agregarProducto(inventario, producto) {
    if (inventario.includes(producto)) {
        console.log("Este producto ya existe");
        return;
    }
    console.log("Producto agregado: ",producto);
    inventario.push(producto);
}