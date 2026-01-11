// Definición de la clase Libro
class Libro {
  constructor(titulo, autor, estado) {
    this.titulo = titulo;
    this.autor = autor;
    this.estado = estado;
  }

  mostrarInfo() {
    console.log(`El libro "${this.titulo}" de ${this.autor} se encuentra ${this.estado}.`);
  }
}

// Array para almacenar el inventario
const inventario = [];

// Carga interactiva de libros
let continuar = true;

while (continuar) {
  const titulo = prompt("Ingrese el título del libro:");
  const autor = prompt("Ingrese el autor del libro:");
  const estado = prompt("Ingrese el estado del libro (Disponible / Prestado):");

  const nuevoLibro = new Libro(titulo, autor, estado);
  inventario.push(nuevoLibro);

  continuar = confirm("¿Desea agregar otro libro?");
}

// Mostrar el inventario completo
console.log("--- Inventario de la Biblioteca ---");

for (const libro of inventario) {
  libro.mostrarInfo();
}
