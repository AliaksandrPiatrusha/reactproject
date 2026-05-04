import Card from "../ui/Card";

const LocationMap = ({ location }) => {
  return (
    <Card title="Место проведения (Карта)">
      <div
        style={{
          height: "150px",
          backgroundColor: "#e9ecef",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "4px",
          border: "2px dashed #adb5bd",
          color: "#666",
          marginTop: "10px",
        }}
      >
        <p>
          <strong>{location || "Локация не выбрана"}</strong>
        </p>
      </div>
    </Card>
  );
};

export default LocationMap;
