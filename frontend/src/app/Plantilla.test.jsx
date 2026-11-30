import { act, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import Plantilla from './Plantilla';
import { useSesion } from '../features/auth/SesionContext';
import { marcarConexion } from '../services/conexion';

vi.mock('../features/auth/SesionContext', () => ({ useSesion: vi.fn() }));

function montar(idRol) {
  vi.mocked(useSesion).mockReturnValue({ sesion: { idRol }, cerrarSesion: vi.fn() });
  render(<MemoryRouter><Plantilla /></MemoryRouter>);
}
const enlaces = () => {
  const menu = screen.queryByRole('navigation', { name: 'Menú principal' });
  return menu ? within(menu).queryAllByRole('link').map((a) => a.textContent) : [];
};

describe('Menú por rol (RBAC en la navegación)', () => {
  it('el Administrador ve Monitoreo, Usuarios, Garita y Contingencias', () => {
    montar(4);
    expect(enlaces()).toEqual(['Monitoreo', 'Usuarios', 'Garita', 'Contingencias']);
  });
  it('el Supervisor no ve Usuarios', () => {
    montar(3);
    expect(enlaces()).toEqual(['Garita', 'Contingencias', 'Monitoreo']);
  });
  it('el Garitero no tiene menú', () => {
    montar(2);
    expect(enlaces()).toEqual([]);
  });
  it('el Estudiante ve Mi historial y Mi registro', () => {
    montar(1);
    expect(enlaces()).toEqual(['Mi historial', 'Mi registro']);
  });
});

describe('Estado de la conexión con el servidor (Nielsen H1)', () => {
  it('la garita muestra «En línea» y cambia a «Sin conexión» al perderla', () => {
    marcarConexion(true);
    montar(2);
    expect(screen.getByText('En línea')).toBeInTheDocument();
    act(() => marcarConexion(false));
    expect(screen.getByText('Sin conexión: use la plantilla de contingencia')).toBeInTheDocument();
    act(() => marcarConexion(true));
  });

  it('las demás pantallas solo muestran el indicador cuando no hay conexión', () => {
    marcarConexion(true);
    montar(3);
    expect(screen.queryByText('En línea')).not.toBeInTheDocument();
    act(() => marcarConexion(false));
    expect(screen.getByText('Sin conexión: use la plantilla de contingencia')).toBeInTheDocument();
    act(() => marcarConexion(true));
  });
});

describe('Ayuda y soporte en todas las pantallas (Nielsen H10; ITIL 4)', () => {
  it.each([[1], [2], [3], [4]])('el rol %i ve un único acceso «Ayuda y soporte»', (idRol) => {
    montar(idRol);
    const enlacesAyuda = screen.getAllByRole('link', { name: 'Ayuda y soporte' });
    expect(enlacesAyuda).toHaveLength(1);
    expect(enlacesAyuda[0]).toHaveAttribute('href', '/ayuda');
    expect(screen.queryByRole('link', { name: 'Soporte' })).not.toBeInTheDocument();
  });
});

describe('Título de la pestaña del navegador (WCAG 2.4.2)', () => {
  it('indica la pantalla actual', () => {
    vi.mocked(useSesion).mockReturnValue({ sesion: { idRol: 1 }, cerrarSesion: vi.fn() });
    render(<MemoryRouter initialEntries={['/estudiante/historial']}><Plantilla /></MemoryRouter>);
    expect(document.title).toBe('Mi Historial de Movimientos — Bicicletas UCSM');
  });
});

describe('Cerrar sesión siempre visible', () => {
  it.each([[1], [2], [3], [4]])('el rol %i tiene el botón «Cerrar sesión» en la barra', (idRol) => {
    montar(idRol);
    expect(screen.getByRole('button', { name: 'Cerrar sesión' })).toBeInTheDocument();
  });
});
