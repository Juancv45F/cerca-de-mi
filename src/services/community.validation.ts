export function validateDisplayName(input: string) {
  const name = input.trim();
  if (name.length < 2 || name.length > 60)
    throw new Error('El nombre público debe tener entre 2 y 60 caracteres.');
  return name;
}

export function initialDisplayName(input: string) {
  const name = input.trim().slice(0, 60);
  return name.length >= 2 ? name : 'Explorador';
}

export function validateReview(rating: number, input: string) {
  if (!Number.isInteger(rating) || rating < 1 || rating > 5)
    throw new Error('Elige una calificación de 1 a 5 estrellas.');
  const comment = input.trim();
  if (comment.length < 3 || comment.length > 2000)
    throw new Error('Escribe un comentario de entre 3 y 2000 caracteres.');
  return { rating, comment };
}

export function validateGooglePlaceId(id: string) {
  if (!/^[A-Za-z0-9_-]{1,255}$/.test(id))
    throw new Error('El identificador del lugar no es válido.');
  return id;
}

export function communityError(error: unknown): Error {
  const code =
    typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : '';
  if (code === '23505') return new Error('Ya tienes una reseña para este lugar. Puedes editarla.');
  if (code === '23514')
    return new Error('Revisa el nombre, la calificación y la longitud del comentario.');
  if (['42501', 'PGRST301', 'PGRST302', 'PGRST303'].includes(code))
    return new Error(
      'No pudimos validar tu acceso a la comunidad. Vuelve a iniciar sesión e inténtalo de nuevo.',
    );
  return new Error(
    'No pudimos conectar con la comunidad. Revisa tu conexión e inténtalo de nuevo.',
  );
}
