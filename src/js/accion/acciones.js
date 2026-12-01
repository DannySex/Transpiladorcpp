import { transpileCode } from '../transpilador/conversor.js';
import { reglas as csToCppReglas } from '../transpilador/cs_a_cpp.js';
import { reglas as cppToCsReglas } from '../transpilador/cpp_a_cs.js';
import { validar } from '../validacion/validar.js';
import { mostrarAlerta } from './alertas.js';

export function limpiar() {
  document.getElementById('input').value = '';
  document.getElementById('output').value = '';
}

export function transpilar() {
  const code = document.getElementById('input').value;
  const direction = document.getElementById('direction').value;

  const errores = validar(code, direction);
  if (errores.length > 0) {
    mostrarAlerta(errores[0], 'error');
    return;
  }

  const reglas = direction === 'cs-cpp' ? csToCppReglas : cppToCsReglas;
  document.getElementById('output').value = transpileCode(code, reglas);
  mostrarAlerta('Transpilado correctamente.', 'exito');
}

export function copiar() {
  const text = document.getElementById('output').value;
  navigator.clipboard.writeText(text);
  mostrarAlerta('Código copiado.', 'exito');
} 