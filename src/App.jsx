import { useState, useEffect } from "react";
import { events, attendees as initialAttendees } from "./data/mockData";
import CalendarView from "./components/features/CalendarView";
import RegistrationForm from "./components/features/RegistrationForm";
import Attendee from "./components/features/Attendee";
import LocationMap from "./components/features/LocationMap";
import Header from "./components/layout/Header";
import "./App.css";

function App() {
  const [attendeeList, setAttendeeList] = useState(() => {
    const saved = localStorage.getItem("event_orders");
    try {
      return saved ? JSON.parse(saved) : initialAttendees;
    } catch (error) {
      console.error("Ошибка парсинга LocalStorage", error);
      return initialAttendees;
    }
  });

  const [selectedEventTitle, setSelectedEventTitle] = useState(events[0].title);

  useEffect(() => {
    localStorage.setItem("event_orders", JSON.stringify(attendeeList));
  }, [attendeeList]);

  const handleRegisterClick = (event) => {
    setSelectedEventTitle(event.title);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleFormSubmit = (data) => {
    const newAttendee = {
      id: Date.now(),
      name: data.name,
      role: data.eventTitle,
      ticketType: data.ticketType,
    };

    setAttendeeList((prevList) => [...prevList, newAttendee]);

    alert(`Отлично! Вы успешно записаны на мероприятие: ${data.eventTitle}`);
  };

  const handleDelete = (id) => {
    if (
      window.confirm("Вы действительно хотите удалить эту заявку из списка?")
    ) {
      setAttendeeList((prevList) => prevList.filter((item) => item.id !== id));
    }
  };

  const selectedEventData = events.find((e) => e.title === selectedEventTitle);
  const currentLocation = selectedEventData
    ? selectedEventData.location
    : "Локация не определена";

  return (
    <div className="container">
      <header className="header">
        <h1>EventManager 2026</h1>
        <p className="subtitle">Система управления регистрациями</p>
      </header>

      <main className="main-content">
        <section className="left-column">
          <CalendarView events={events} onRegister={handleRegisterClick} />
        </section>

        <aside className="right-column">
          <RegistrationForm
            onSubmit={handleFormSubmit}
            events={events}
            selectedEvent={selectedEventTitle}
            onEventChange={setSelectedEventTitle}
          />

          <div style={{ marginTop: "20px" }}>
            <LocationMap location={currentLocation} />
          </div>

          <div className="attendees-list">
            <h2 style={{ marginBottom: "15px", fontSize: "1.5rem" }}>
              Список заявок
            </h2>
            <div className="grid-1">
              {attendeeList.length > 0 ? (
                attendeeList.map((person) => (
                  <Attendee
                    key={person.id}
                    attendee={person}
                    onDelete={handleDelete}
                  />
                ))
              ) : (
                <p
                  style={{
                    color: "#666",
                    textAlign: "center",
                    padding: "20px",
                  }}
                >
                  Заявок пока нет. Будьте первым!
                </p>
              )}
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default App;
