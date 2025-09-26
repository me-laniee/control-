import { obtenerProductos } from "../footer/control/miLocalStorage.js";

export function listaCarrito() {
  let seccion = document.createElement('section');
  seccion.classList.add('lista-de-carrito');

  let recuperarProductos = obtenerProductos();

  recuperarProductos.forEach(producto => {
    // div item del producto
    let divGeneral = document.createElement('div');
    divGeneral.classList.add('producto-item');

    // div para la imagen
    let divImagen = document.createElement('div');
    divImagen.classList.add('producto-imagen-contenedor');
    let imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = `Imagen de ${producto.nombre}`;
    divImagen.appendChild(imagen);

    // Contenedor nombre y el precio
    let divInfo = document.createElement('div');
    divInfo.classList.add('producto-info');

    // p nombre
    let pNombre = document.createElement('p');
    pNombre.classList.add('producto-nombre');
    pNombre.textContent = producto.nombre;

    // p precio
    let pPrecio = document.createElement('p');
    pPrecio.classList.add('producto-precio');
    pPrecio.textContent = `$${producto.precio}`;

    divInfo.appendChild(pNombre);
    divInfo.appendChild(pPrecio);

    divGeneral.appendChild(divImagen);
    divGeneral.appendChild(divInfo);

    seccion.appendChild(divGeneral);
  });

  return seccion;
}