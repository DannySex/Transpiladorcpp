import { flujoASuma, cppACs } from './tarea.js';
import { pares } from './pares.js';

const prepararContenido = (cuadro) =>
  cppACs(cuadro.includes('"') ? flujoASuma(cuadro) : cuadro, pares);

export const reglas = [
  // --- Impresión ---
  {
    name: 'impresion-endl',
    pattern: /^(\s*)std::cout\s*<<\s*(.*?)\s*<<\s*std::endl;\s*$/,
    reemplazar: (_comparar, indentificar, cuadro) =>
      `${indentificar}Console.WriteLine(${prepararContenido(cuadro)});`,
  },
  {
    name: 'impresion-sin-endl',
    pattern: /^(\s*)std::cout\s*<<\s*(.*?)\s*;\s*$/,
    reemplazar: (_comparar, indentificar, cuadro) =>
      `${indentificar}Console.Write(${prepararContenido(cuadro)});`,
  },

  // --- Variables ---
  {
    name: 'variable-string',
    pattern: /^(\s*)std::string\s+(\w+)\s*=\s*(.*);\s*$/,
    reemplazar: (_comparar, indentificar, nombre, valor) =>
      `${indentificar}string ${nombre} = ${valor};`,
  },

  // --- Arreglos ---
  {
    name: 'arreglo',
    pattern: /^(\s*)std::vector<([\w:]+)>\s+(\w+)\s*=\s*(.*);\s*$/,
    reemplazar: (_comparar, indentificar, tipo, nombre, valor) => {
      const tipoCs = tipo === 'std::string' ? 'string' : tipo;
      return `${indentificar}${tipoCs}[] ${nombre} = ${valor};`;
    },
  },

  // --- Ciclos ---
  {
    name: 'foreach',
    pattern: /^(\s*)for\s*\(auto\s+(\w+)\s*:\s*(\w+)\)(.*)$/,
    reemplazar: (_comparar, indentificar, elemento, lista, resto) =>
      `${indentificar}foreach (var ${elemento} in ${lista})${resto}`,
  },

  // --- Palabras sueltas (SIEMPRE AL FINAL) ---
  {
    name: 'pares',
    pattern: /^.*$/,
    reemplazar: (linea) => cppACs(linea, pares),
  },
];