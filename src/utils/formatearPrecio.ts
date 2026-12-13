// Formato único del precio en pantalla, por ejemplo 47.833 USD (lo usan la tarjeta y el detalle).
export const formatearPrecio = (precio: number) => `${precio.toLocaleString('es-AR')} USD`;
