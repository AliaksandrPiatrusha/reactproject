import EventCard from "./EventCard";

const CalendarView = ({ events, onRegister }) => {
  return (
    <div className="calendar">
      <h2>Календарь событий</h2>
      <div className="grid">
        {events.map((event) => (
          <EventCard key={event.id} event={event} onRegister={onRegister} />
        ))}
      </div>
    </div>
  );
};

export default CalendarView;
