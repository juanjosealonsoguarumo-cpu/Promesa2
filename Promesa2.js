function obtenerNumero() {
  return new Promise((resolve) => {
    setTimeout(() => {
    console.log("Obtenido número 10 - Promesa2.js:4");
      resolve(10);
    }, 2000);
  });
}

function multiplicarPorDos(numero) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Multiplicando ${numero} por 2 - Promesa2.js:13`);
      resolve(numero * 2);
    }, 2000);
  });
}

obtenerNumero()
  .then((num) => {
    return multiplicarPorDos(num);
  })
  .then((resultado) => {
    console.log("Resultado final Ejercicio 2: - Promesa2.js:24", resultado); 
  })
  .catch((error) => console.error(error));