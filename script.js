const productos = [
  {
    nombre: 'Osita Amorosa',
    descripcion: 'Nunca te dejara en tus peores dias, es muy calida.',
    precio: 500,
    imagen: 'osorosa.jpg'
  },
  {
    nombre: 'Osito Malvado',
    descripcion: 'Va a hacer que hagas muchas travesuras.',
    precio: 500,
    imagen: 'ositoroj.jpg'
  },
  {
    nombre: 'Osito Aventurero',
    descripcion: 'Nunca te vas a perder con el, tiene chip rastreador incluido.',
    precio: 1200.00,
    imagen: 'ositoblue.jpg'
  },
  {
    nombre: 'Osito Estudioso',
    descripcion: 'Te ayuda a hacer la tarea, te responde a cualquier cosa.',
    precio: 100000,
    imagen: 'ositomorad.jpg'
  }
];

const catalogo = document.getElementById('catalogo');

function crearTarjetaProducto(producto) {
  const card = document.createElement('div');
  card.className = 'producto-card';

  const imagen = document.createElement('img');
  imagen.src = producto.imagen;
  imagen.alt = producto.nombre;

  const titulo = document.createElement('h2');
  titulo.textContent = producto.nombre;

  const descripcion = document.createElement('p');
  descripcion.textContent = producto.descripcion;

  const precio = document.createElement('span');
  precio.className = 'precio';
  precio.textContent = `$${producto.precio.toFixed(2)}`;

  const boton = document.createElement('button');
  boton.className = 'btn-comprar';
  boton.textContent = 'Comprar';

  card.appendChild(imagen);
  card.appendChild(titulo);
  card.appendChild(descripcion);
  card.appendChild(precio);
  card.appendChild(boton);

  return card;
}

function renderizarCatalogo() {
  productos.forEach(producto => {
    const tarjeta = crearTarjetaProducto(producto);
    catalogo.appendChild(tarjeta);
  });
}

window.onload = renderizarCatalogo;