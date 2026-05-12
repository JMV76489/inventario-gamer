export function eliminarUltimoProducto(inventario) {
    const productoEliminado = inventario.pop();
    console.log("Producto eliminado: ", productoEliminado);
}