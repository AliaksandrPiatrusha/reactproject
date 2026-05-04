import Card from "../ui/Card";
import Button from "../ui/Button";

const EventCard = ({ event, onRegister }) => {
  const date = new Date(event.date).toLocaleDateString();

  return (
    <Card title={event.title}>
      <p>
        <strong>Дата:</strong> {date}
      </p>
      <p>
        <strong>Локация:</strong> {event.location}
      </p>
      <p>{event.description}</p>
      <Button onClick={() => onRegister(event)}>Зарегистрироваться</Button>
    </Card>
  );
};
export default EventCard;
