/**
 * ProductoResponse del backend entrega `categoriaNombre`.
 * El catálogo local y las pruebas antiguas usan `categoria`.
 * Esta función mantiene un único consumo de ambos formatos.
 */
export function categoriaProducto(producto) {
  return (
    producto?.categoriaNombre ||
    producto?.categoria ||
    ''
  );
}

export default categoriaProducto;
