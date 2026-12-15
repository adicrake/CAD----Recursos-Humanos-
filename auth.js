import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const SUPABASE_URL = 'https://pzctqsnyzEQzuVhupv9hkw.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_PZctqsnyzEQzuVhupv9hkw_xBqwCGFa';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export async function loginUsuario(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function logoutUsuario() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
  window.location.href = 'login.html';
}

export async function obterSessaoEPerfil() {
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error || !session) return null;

  const { data: perfil, error: perfilErro } = await supabase
    .from('perfis')
    .select('*')
    .eq('id', session.user.id)
    .single();

  if (perfilErro || !perfil) return null;

  return { session, perfil };
}

export async function protegerRota(cargosPermitidos = []) {
  const dados = await obterSessaoEPerfil();
  if (!dados) {
    window.location.href = 'login.html';
    return null;
  }

  const cargo = dados.perfil.cargo;
  if (cargosPermitidos.length > 0 && !cargosPermitidos.includes(cargo) && cargo !== 'admin') {
    window.location.href = 'index.html';
    return null;
  }

  return dados;
}
