import { sumaAFlujo, csACpp } from './tarea.js';
import { pares } from './pares.js';

const prepararContenido = (cuadro) =>
  csACpp(cuadro.includes('"') ? sumaAFlujo(cuadro) : cuadro, pares);

export const reglas = [
  // --- Impresión ---
  {
    name: 'impresion-writeline',
    pattern: /^(\s*)Console\.WriteLine\((.*)\);\s*$/,
    reemplazar: (_comparar, indentificar, cuadro) =>
      `${indentificar}std::cout << ${prepararContenido(cuadro)} << std::endl;`,
  },
  {
    name: 'impresion-write',
    pattern: /^(\s*)Console\.Write\((.*)\);\s*$/,
    reemplazar: (_comparar, indentificar, cuadro) =>
      `${indentificar}std::cout << ${prepararContenido(cuadro)};`,
  },

  // --- Variables ---
  {
    name: 'variable-string',
    pattern: /^(\s*)string\s+(\w+)\s*=\s*(.*);\s*$/,
    reemplazar: (_comparar, indentificar, nombre, valor) =>
      `${indentificar}std::string ${nombre} = ${valor};`,
  },

  // --- Arreglos ---
  {
    name: 'arreglo',
    pattern: /^(\s*)(\w+)\[\]\s+(\w+)\s*=\s*(.*);\s*$/,
    reemplazar: (_comparar, indentificar, tipo, nombre, valor) => {
      const tipoCpp = tipo === 'string' ? 'std::string' : tipo;
      return `${indentificar}std::vector<${tipoCpp}> ${nombre} = ${valor};`;
    },
  },

  // --- Ciclos ---
  {
    name: 'foreach',
    pattern: /^(\s*)foreach\s*\(var\s+(\w+)\s+in\s+(\w+)\)(.*)$/,
    reemplazar: (_comparar, indentificar, elemento, lista, resto) =>
      `${indentificar}for (auto ${elemento} : ${lista})${resto}`,
  },

  // --- Palabras sueltas (SIEMPRE AL FINAL) ---
  {
    name: 'pares',
    pattern: /^.*$/,
    reemplazar: (linea) => csACpp(linea, pares),
  },
];