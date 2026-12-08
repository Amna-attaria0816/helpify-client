// Mirrors server/src/constants/index.js. Keep both in sync.
export const CATEGORIES = ["Plumbing", "Electrician", "AC Repair", "Cleaning", "Appointments", "Bill Payment Help"];
export const AREAS = ["Gulshan-e-Iqbal", "Gulistan-e-Johar", "North Nazimabad", "Saddar", "Clifton", "DHA", "Malir", "Korangi"];
export const STATUSES = ["Requested", "Accepted", "On the way", "In progress", "Completed", "Cancelled"];
export const FLOW = ["Requested", "Accepted", "On the way", "In progress", "Completed"];
// Next step a provider may take from each status.
export const NEXT_STEP = { Accepted: "On the way", "On the way": "In progress", "In progress": "Completed" };
export const PRICES = { Plumbing: 150000, Electrician: 120000, "AC Repair": 250000, Cleaning: 180000, Appointments: 50000, "Bill Payment Help": 30000 };
