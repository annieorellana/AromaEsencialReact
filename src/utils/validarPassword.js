// El backend de AromaEsencial exige BCrypt: 8 a 72 caracteres.
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 72;

export function validarLongitudPassword(password) {
  const valor = String(password || '');

  if (!valor) {
    return 'La contraseña es obligatoria.';
  }

  if (
    valor.length < PASSWORD_MIN ||
    valor.length > PASSWORD_MAX
  ) {
    return `La contraseña debe tener entre ${PASSWORD_MIN} y ${PASSWORD_MAX} caracteres.`;
  }

  return null;
}

export default validarLongitudPassword;
