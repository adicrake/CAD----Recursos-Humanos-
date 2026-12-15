import { protegerRota, logoutUsuario } from './auth.js';
import { obterModulosPermitidos } from './permissions.js';

export async function iniciarDashboard() {
  const dados = await protegerRota();
  if (!dados) return;

  const { perfil } = dados;

  const nomeEl = document.getElementById('user-nome');
  const cargoEl = document.getElementById('user-cargo');
  const gridEl = document.getElementById('modulos-grid');
  const btnSair = document.getElementById('btn-sair');

  if (nomeEl) nomeEl.textContent = perfil.nome || perfil.email;
  if (cargoEl) cargoEl.textContent = perfil.cargo.toUpperCase();

  if (btnSair) {
    btnSair.addEventListener('click', async () => {
      await logoutUsuario();
    });
  }

  if (gridEl) {
    const modulos = obterModulosPermitidos(perfil.cargo);
    gridEl.innerHTML = modulos
      .map(
        (m) => `
        <a href="${m.rota}" class="modulo-card">
          <h3>${m.nome}</h3>
          <span>Aceder ao módulo →</span>
        </a>
      `
      )
      .join('');
  }
}
