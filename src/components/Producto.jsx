// Definimos el componente Producto y desestructuramos las props que recibe desde App
function Producto({nombre, precio, stock, imagen}) {
    // Retornamos la estructura JSX que representa una tarjeta de producto
    return(
        // Contenedor principal de la tarjeta con la clase CSS "card"
        <article className="card">
          {/* Muestra la imagen del producto usando la URL recibida y su nombre como texto alternativo */}
          <img src={imagen} alt={nombre} className="imagen-producto"/>
            {/* Muestra el nombre del producto como título de la tarjeta */}
            <h2>{nombre}</h2>
            {/* Muestra el precio del producto interpolado dentro del párrafo */}
            <p>Precio: ${precio}</p>
            {
                // Operador ternario: si stock es mayor a 0 muestra "Disponible", si no muestra "Sin stock"
                stock > 0 ? <p className="disponible">Disponible</p> : <p className="sin-stock">Sin stock</p>
            }
        </article>
    )
}

// Exportamos el componente por defecto para poder importarlo en App.jsx
export default Producto;