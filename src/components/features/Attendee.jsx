import Card from "../ui/Card";

// Добавляем onDelete в пропсы
const Attendee = ({ attendee, onDelete }) => {
  return (
    <Card>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h3 style={{ margin: 0, fontSize: "1.1rem" }}>{attendee.name}</h3>
          <p style={{ margin: "5px 0", color: "#666", fontSize: "0.9rem" }}>
            {attendee.role}
          </p>
          <span className={`badge ${attendee.ticketType.toLowerCase()}`}>
            {attendee.ticketType}
          </span>
        </div>

        {/* Кнопка удаления (крестик) */}
        <button
          onClick={() => onDelete(attendee.id)}
          style={{
            background: "#ff4d4d",
            color: "white",
            border: "none",
            borderRadius: "4px",
            width: "30px",
            height: "30px",
            cursor: "pointer",
            fontWeight: "bold",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.3s",
          }}
          title="Удалить заявку"
          onMouseOver={(e) => (e.target.style.background = "#cc0000")}
          onMouseOut={(e) => (e.target.style.background = "#ff4d4d")}
        >
          ✕
        </button>
      </div>
    </Card>
  );
};

export default Attendee;
