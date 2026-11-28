export const getAvatarData = (name) => {
  const initials = name?.split(" ")
    .map(word => word[0])
    .join("")
    .toUpperCase();

  const color = stringToColor(name);

  return { initials, color };
}

function stringToColor(str) {
  let hash = 0;

  for (let i = 0; i < str?.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = "#";

  for (let i = 0; i < 3; i++) {
    const value = (hash >> (i * 8)) & 0xff;
    color += value.toString(16).padStart(2, "0");
  }
  return color;
}

export const formatDate1 = (date) => {
  if (!date) return "—";
  const parsed = new Date(String(date).length === 10 ? `${date}T00:00:00` : date);
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

export const getId = (value) => {
  if (!value) return "";
  return typeof value === "object" ? value._id || "" : value;
};

export const formatLabel = (value) => {
  return value
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (char) => char.toUpperCase())
    .trim();
};