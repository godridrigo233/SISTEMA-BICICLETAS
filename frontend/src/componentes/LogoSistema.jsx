/**
 * Logotipo del sistema: una bicicleta dentro del marco de escaneo (QR y verificación facial).
 * Se dibuja solo con trazos y sin fondo, para usarse dentro de los contenedores verdes de la barra y el login.
 * El mismo diseño, con fondo, es el ícono de la pestaña (public/favicon.svg).
 */
export default function LogoSistema({ size = 24, titulo }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="6 6 52 52"
      role={titulo ? 'img' : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : 'true'}
      focusable="false"
    >
      <g fill="none" stroke="#9be7b0" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19v-4a6 6 0 0 1 6-6h4" />
        <path d="M45 9h4a6 6 0 0 1 6 6v4" />
        <path d="M55 45v4a6 6 0 0 1-6 6h-4" />
        <path d="M19 55h-4a6 6 0 0 1-6-6v-4" />
      </g>
      <g fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="20" cy="39" r="7.5" />
        <circle cx="44" cy="39" r="7.5" />
        <path d="M20 39h11l-3.5-12zM27.5 27h12L31 39M39.5 27L44 39M27.5 27l-0.6-3.2M24 23.8h6M39.5 27l1.6-4.2h4" />
      </g>
    </svg>
  );
}
