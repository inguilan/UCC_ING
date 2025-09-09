import { render, screen, fireEvent } from "@testing-library/react";
import TodoList from "./TodoList";

test("renderiza el título y el input", () => {
  render(<TodoList />);
  expect(screen.getByText("Lista de Tareas")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Nueva tarea")).toBeInTheDocument();
});

test("permite agregar una tarea", () => {
  render(<TodoList />);
  const input = screen.getByPlaceholderText("Nueva tarea");
  const button = screen.getByText("Agregar");

  fireEvent.change(input, { target: { value: "Comprar leche" } });
  fireEvent.click(button);

  expect(screen.getByText("Comprar leche")).toBeInTheDocument();
});

test("permite eliminar una tarea", () => {
  render(<TodoList />);
  const input = screen.getByPlaceholderText("Nueva tarea");
  const button = screen.getByText("Agregar");

  fireEvent.change(input, { target: { value: "Comprar leche" } });
  fireEvent.click(button);

  const deleteButton = screen.getByText("Eliminar");
  fireEvent.click(deleteButton);

  expect(screen.queryByText("Comprar leche")).toBeNull();
});

test("no agrega tareas vacías", () => {
  render(<TodoList />);
  const button = screen.getByText("Agregar");

  fireEvent.click(button);

  expect(screen.queryByRole("listitem")).toBeNull();
});