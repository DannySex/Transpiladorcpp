export function mostrarAlerta(texto, tipo) {
  const contenedor = document.getElementById('alert-container');

  const alerta = document.createElement('div');
  alerta.textContent = texto;
  alerta.className = `alerta ${tipo}`;

  contenedor.appendChild(alerta);

  setTimeout(() => {
    alerta.remove();
  }, 3000);
}