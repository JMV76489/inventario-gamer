export function mostrarInventario(inventario) {
    console.log("Productos en inventario: ");
    inventario.forEach((producto, indice) => console.log(`${indice} - ${producto}`));
}