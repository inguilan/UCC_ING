// filepath: src/components/MultiplicationTable.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import MultiplicationTable from "./MultiplicationTable";

test("renderiza el título principal", () => {
  render(<MultiplicationTable />);
  const titulo = screen.getByText("Tablas de Multiplicar");
  expect(titulo).toBeInTheDocument();
});

test("permite escribir en el input", () => {
  render(<MultiplicationTable />);
  const input = screen.getByPlaceholderText("Número");

  fireEvent.change(input, { target: { value: "7" } });

  expect(input).toHaveValue(7);
});

test("genera la tabla del número ingresado", () => {
  render(<MultiplicationTable />);
  const input = screen.getByPlaceholderText("Número");
  const button = screen.getByRole("button", { name: /Generar/i });

  fireEvent.change(input, { target: { value: "3" } });
  fireEvent.click(button);

  expect(screen.getByText("Tabla del 3")).toBeInTheDocument();
  expect(screen.getByText("3 × 1 = 3")).toBeInTheDocument();
  expect(screen.getByText("3 × 10 = 30")).toBeInTheDocument();
});

test("no genera tabla si no se escribe un número", () => {
  render(<MultiplicationTable />);
  const button = screen.getByRole("button", { name: /Generar/i });

  fireEvent.click(button);

  expect(screen.queryByText(/Tabla del/)).toBeNull();
});

test("la tabla siempre tiene 10 resultados", () => {
  render(<MultiplicationTable />);
  const input = screen.getByPlaceholderText("Número");
  const button = screen.getByRole("button", { name: /Generar/i });

  fireEvent.change(input, { target: { value: "4" } });
  fireEvent.click(button);

  const filas = screen.getAllByRole("listitem");
  expect(filas).toHaveLength(10);
});