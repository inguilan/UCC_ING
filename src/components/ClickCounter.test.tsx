import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ClickCounter from './ClickCounter';

describe('ClickCounter', () => {
  beforeEach(() => {
    // Limpiar localStorage antes de cada prueba
    localStorage.clear();
  });

  test('renderiza correctamente el contador y el botón', () => {
    render(<ClickCounter />);
    // Verificar que el contador se muestra correctamente
    expect(screen.getByText(/Has hecho clic \d veces./)).toBeInTheDocument();
    // Verificar que el botón de incrementar está presente
    expect(screen.getByText("Incrementar")).toBeInTheDocument();
  });

  test('incrementa el contador cuando se hace clic en el botón', () => {
    render(<ClickCounter />);
    const button = screen.getByText("Incrementar");
    // Simular clic en el botón
    fireEvent.click(button);
    // Verificar que el contador se ha incrementado
    expect(screen.getByText(/Has hecho clic 1 veces./)).toBeInTheDocument();
    // Hacer clic de nuevo
    fireEvent.click(button);
    // Verificar que el contador se ha incrementado otra vez
    expect(screen.getByText(/Has hecho clic 2 veces./)).toBeInTheDocument();
  });

  test('mantiene el contador entre sesiones utilizando localStorage', () => {
    // Establecer un valor inicial en localStorage
    localStorage.setItem("clickCount", "5");
    render(<ClickCounter />);
    // Verificar que el contador se inicia con el valor de localStorage
    expect(screen.getByText(/Has hecho clic 5 veces./)).toBeInTheDocument();
  });

  test('actualiza el localStorage cuando se incrementa el contador', async () => {
    render(<ClickCounter />);
    const button = screen.getByText("Incrementar");

    // Hacer clic en el botón para incrementar
    fireEvent.click(button);

    // Esperar a que el contador se haya actualizado en el DOM
    await waitFor(() => expect(screen.getByText(/Has hecho clic 1 veces./)).toBeInTheDocument(), { timeout: 10000 });

    // Esperar a que el localStorage se haya actualizado
    await waitFor(() => expect(localStorage.getItem("clickCount")).toBe("1"), { timeout: 10000 });
  });
});
