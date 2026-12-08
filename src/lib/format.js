// Amounts from the API are integers in paisa.
export const pkr = (paisa = 0) =>
  `PKR ${(paisa / 100).toLocaleString("en-PK", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

export const dateTime = (iso, lang = "en") =>
  new Date(iso).toLocaleString(lang === "ur" ? "ur-PK" : "en-GB", { dateStyle: "medium", timeStyle: "short" });

export const dateOnly = (iso, lang = "en") =>
  new Date(iso).toLocaleDateString(lang === "ur" ? "ur-PK" : "en-GB", { dateStyle: "medium" });

// Value for <input type="datetime-local"> one day from now.
export const tomorrowLocal = () => {
  const d = new Date(Date.now() + 24 * 3600 * 1000);
  d.setMinutes(0, 0, 0);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};
