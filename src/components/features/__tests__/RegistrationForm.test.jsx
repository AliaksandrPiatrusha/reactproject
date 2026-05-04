import React from "react";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import RegistrationForm from "../RegistrationForm";

afterEach(cleanup);

const mockEvents = [
  { id: 1, title: "React Conf 2026" },
  { id: 2, title: "Design Meetup" },
];

describe("RegistrationForm Final Coverage Fix", () => {
  const mockSubmit = jest.fn();
  const mockEventChange = jest.fn();
  const props = {
    onSubmit: mockSubmit,
    events: mockEvents,
    selectedEvent: "React Conf 2026",
    onEventChange: mockEventChange,
  };

  test("закрашивает все ветки валидации и событий", async () => {
    render(<RegistrationForm {...props} />);

    const nameInput = screen.getByLabelText(/Ваше имя:/i);
    const emailInput = screen.getByLabelText(/Ваш Email:/i);
    const submitBtn = screen.getByRole("button", { name: /Записаться/i });

    const eventSelect = screen.getByLabelText(/Выберите мероприятие:/i);
    fireEvent.change(eventSelect, { target: { value: "Design Meetup" } });
    expect(mockEventChange).toHaveBeenCalledWith("Design Meetup");

    fireEvent.click(submitBtn);
    expect(
      await screen.findByText(/Имя не может быть пустым/i),
    ).toBeInTheDocument();

    fireEvent.change(nameInput, { target: { value: "Ivan" } });
    fireEvent.change(emailInput, { target: { value: "test-error-email" } }); // Тут нет точки и @
    fireEvent.click(submitBtn);
    expect(await screen.findByText(/Некорректный Email/i)).toBeInTheDocument();

    fireEvent.change(emailInput, { target: { value: "test@mail.com" } });
    fireEvent.click(submitBtn);
    expect(mockSubmit).toHaveBeenCalled();
  });

  test("изменение типа билета", () => {
    render(<RegistrationForm {...props} />);
    const select = screen.getByLabelText(/Тип билета:/i);
    fireEvent.change(select, { target: { value: "VIP" } });
    expect(select.value).toBe("VIP");
  });
});
