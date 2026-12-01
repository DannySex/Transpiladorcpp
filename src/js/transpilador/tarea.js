// Cambia los "+" fuera de comillas por "<<"
export function sumaAFlujo(cuadro) {
  return cuadro
    .split(/\s*\+\s*(?=(?:[^"]*"[^"]*")*[^"]*$)/)
    .join(' << ');
}

// Cambia los "<<" fuera de comillas por "+"
export function flujoASuma(cuadro) {
  return cuadro
    .split(/\s*<<\s*(?=(?:[^"]*"[^"]*")*[^"]*$)/)
    .join(' + ');
}

// Cambia palabras sueltas de C# por su equivalente en C++
export function csACpp(linea, pares) {
  for (let i = 0; i < pares.length; i++) {
    linea = linea.split(pares[i].cs).join(pares[i].cpp);
  }
  return linea;
}

// Lo mismo, en sentido contrario
export function cppACs(linea, pares) {
  for (let i = 0; i < pares.length; i++) {
    if (pares[i].cpp === '') continue;
    linea = linea.split(pares[i].cpp).join(pares[i].cs);
  }
  return linea;
}