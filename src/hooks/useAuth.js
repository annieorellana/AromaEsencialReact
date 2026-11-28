// ==========================================
// PUNTO DE ENTRADA ÚNICO A LA SESIÓN
// ==========================================
// La lógica vive en AuthContext: MainLayout, RutaProtegida,
// barras laterales y páginas comparten el mismo estado.

export {
  useAuthContext as default,
  useAuthContext
} from '../context/AuthContext';
