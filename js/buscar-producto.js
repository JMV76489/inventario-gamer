export function buscarProducto(inventario, producto) {
    const indice = inventario.indexOf(producto);
    console.log(`Producto ${producto} ${indice != -1 ? `encontrado en el índice ${indice}`: `no se encuentra en inventario`}`);
}