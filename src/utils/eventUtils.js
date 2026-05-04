export const formatEventDate = (dateString) => {
  if (!dateString) return "Дата не указана";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "Ошибка даты";

  return date.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export const checkAvailability = (ticketsCount) => {
  return ticketsCount > 0;
};
