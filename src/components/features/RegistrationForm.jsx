import React, { useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";

const RegistrationForm = ({
  onSubmit,
  events,
  selectedEvent,
  onEventChange,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [ticketType, setTicketType] = useState("Standard");
  const [error, setError] = useState("");

  const validateEmail = (val) => {
    return val.includes("@") && val.includes(".");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Имя не может быть пустым");
      return;
    }

    if (!validateEmail(email)) {
      setError("Некорректный Email");
      return;
    }

    setError("");
    onSubmit({
      name: name.trim(),
      email,
      ticketType,
      eventTitle: selectedEvent,
    });

    setName("");
    setEmail("");
  };

  return (
    <Card title="Регистрация на событие">
      <form onSubmit={handleSubmit} className="form" noValidate>
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label htmlFor="event-select">Выберите мероприятие:</label>
          <select
            id="event-select"
            className="input"
            value={selectedEvent}
            onChange={(e) => onEventChange(e.target.value)}
          >
            {events.map((ev) => (
              <option key={ev.id} value={ev.title}>
                {ev.title}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label htmlFor="user-name">Ваше имя:</label>
          <input
            id="user-name"
            placeholder="Иван Иванов"
            className="input"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label htmlFor="user-email">Ваш Email:</label>
          <input
            id="user-email"
            placeholder="example@mail.com"
            className="input"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label htmlFor="ticket-select">Тип билета:</label>
          <select
            id="ticket-select"
            className="input"
            value={ticketType}
            onChange={(e) => setTicketType(e.target.value)}
          >
            <option value="Standard">Standard</option>
            <option value="VIP">VIP</option>
          </select>
        </div>

        {error && (
          <span style={{ color: "red", fontWeight: "bold" }}>{error}</span>
        )}
        <Button type="submit" variant="success">
          Записаться на событие
        </Button>
      </form>
    </Card>
  );
};

export default RegistrationForm;
