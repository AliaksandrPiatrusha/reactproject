import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import EventCard from "../EventCard";

const mockEvent = {
  id: 1,
  title: "React Party",
  description: "Крутая вечеринка разработчиков",
  location: "Minsk",
};

describe("Компонент EventCard", () => {
  test("должен отображать заголовок и локацию события", () => {
    render(<EventCard event={mockEvent} onRegister={() => {}} />);

    expect(screen.getByText("React Party")).toBeInTheDocument();
    expect(screen.getByText(/Minsk/i)).toBeInTheDocument();
  });

  test("должен вызывать функцию onRegister при клике на кнопку", () => {
    const mockHandleRegister = jest.fn();
    render(<EventCard event={mockEvent} onRegister={mockHandleRegister} />);

    const button = screen.getByText(/Зарегистрироваться/i);
    fireEvent.click(button);

    expect(mockHandleRegister).toHaveBeenCalled();
  });
});
