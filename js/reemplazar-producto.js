export function reemplazarProducto(inventario, indice, nuevoProducto) {
    inventario.splice(indice, 1, nuevoProducto);
}