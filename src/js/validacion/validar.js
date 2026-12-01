// Cuenta cuántas veces aparece un carácter en el texto
const contar = (texto, caracter) => texto.split(caracter).length - 1;

export function validar(codigo, direccion) {
  const errores = [];

  // Campo vacío
  if (codigo.trim() === '') {
    errores.push('Escribe código antes de transpilar.');
    return errores;
  }

  // Llaves, paréntesis y comillas balanceados
  if (contar(codigo, '{') !== contar(codigo, '}')) {
    errores.push('Las llaves { } no coinciden.');
  }
  if (contar(codigo, '(') !== contar(codigo, ')')) {
    errores.push('Los paréntesis ( ) no coinciden.');
  }
  if (contar(codigo, '"') % 2 !== 0) {
    errores.push('Falta cerrar unas comillas.');
  }

  // Punto y coma en impresiones
  const faltaPuntoYComa = codigo
    .split('\n')
    .some((linea) => /^\s*(Console\.|std::cout)/.test(linea) && !/;\s*$/.test(linea));
  if (faltaPuntoYComa) {
    errores.push('Falta el ; al final de una impresión.');
  }

  // Dirección equivocada
  if (direccion === 'cs-cpp' && /std::/.test(codigo)) {
    errores.push('Parece código C++. Cambia la dirección.');
  }
  if (direccion === 'cpp-cs' && /Console\./.test(codigo)) {
    errores.push('Parece código C#. Cambia la dirección.');
  }

  return errores;
}