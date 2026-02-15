
// Crea un array de objetos llamado inventario. Cada objeto debe representar un producto con: nombre, precio y stock. (Añade al menos 3 productos).Crea una función llamada agregarCarrito que reciba dos parámetros: el nombre del producto y la cantidad deseada.Dentro de la función:
// Busca el producto en el inventario.
// Si el producto existe y hay stock suficiente, imprime en consola el total a pagar (precio * cantidad).
// Si no hay stock, imprime un mensaje de advertencia.
// Extra: Usa un Template Literal para mostrar el mensaje final: "Has comprado [X] unidades de [Producto] por un total de $[Total]".

// Debes subirlo a un proyecto en tu Github (aprovechen para usar ramas)

const inventario = [
  { nombre: "Laptop", precio: 800, stock: 5 },
  { nombre: "Mouse", precio: 20, stock: 10 },
  { nombre: "Teclado", precio: 50, stock: 3 }
];
function AgregarCarrito(P, C) {
    const producto = inventario.find(prd => prd.nombre === P);
    if (producto && producto.stock >= C) {
        const total = producto.precio * C;
        console.log(`has comprado ${C} ${P}(s) por un total de $${total}`);
       
    }else {
      console.log(`No hay suficiente stock para ${P}`);
    }
  }

AgregarCarrito("Laptop", 2);
AgregarCarrito("Teclado", 5); 
AgregarCarrito("Mouse", 3);

