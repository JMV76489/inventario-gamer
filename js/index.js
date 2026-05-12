import { agregarProducto } from "./agregar-producto.js";
import { buscarProducto } from "./buscar-producto.js";
import { eliminarUltimoProducto } from "./eliminar-ultimo-producto.js";
import { mostrarCantidad } from "./mostrar-cantidad.js";
import { mostrarInventario } from "./mostrar-inventario.js";
import { ordenarInventario } from "./ordenar-inventario.js";
import { reemplazarProducto } from "./reemplazar-producto.js";
import { solicitarPrompt } from "./solicitar-prompt.js";

const productos = ["Mouse", "Teclado", "Monitor", "Audifonos"];


while(true){
    let opcion = parseInt(prompt("Elige la acción a realizar:\n1.-Mostrar inventario\n2.-Agregar producto\n3.-Eliminar último producto\n4.-Reemplazar producto\n5.-Buscar producto\n6.-Ordenar inventario\n7.-Mostrar cantidad de productos"));
    let producto;
    switch(opcion){
        case 1:{
            mostrarInventario(productos);
            break;
        }
        case 2: {
            const producto = prompt("Ingrese producto a agregar")
            agregarProducto(productos,producto);
            break;
        }
        case 3: {
            eliminarUltimoProducto(productos);
            break;
        }
        case 4: {
            const indice = parseInt(prompt("Ingrese índice del producto a reemplazar"));
            const producto = prompt("Ingrese nuevo producto");
            reemplazarProducto(productos,indice,producto);
            break;
        }
        case 4: {
            const indice = parseInt(prompt("Ingrese índice del producto a reemplazar"));
            const producto = prompt("Ingrese nuevo producto");
            reemplazarProducto(productos, indice, producto);
            break;
        }
        case 5: {
            const producto = prompt("Ingrese producto a buscar");
            buscarProducto(productos,producto);
            break;
        }
        case 6: {
            ordenarInventario(productos);
            break;
        }
        case 7: {
            mostrarCantidad(productos);
            break;
        }
        default:{
            console.log("Opción invalida");
            break;
        }
    }
}