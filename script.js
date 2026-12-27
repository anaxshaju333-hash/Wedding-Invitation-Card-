// Wedding date: 17 January 2027 at 12:05 PM, India Standard Time.
const weddingDate = new Date("2027-01-17T12:05:00+05:30");
const $ = (id) => document.getElementById(id);
function updateCountdown(){
  const diff = weddingDate.getTime() - Date.now();
  if(diff <= 0){ $("countdown").innerHTML = "<p>Today is the wedding day. With love, Ringo & Annmary!</p>"; return; }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  $("days").textContent = days; $("hours").textContent = hours;
  $("minutes").textContent = minutes; $("seconds").textContent = seconds;
}
updateCountdown(); setInterval(updateCountdown, 1000);

const invitationText = "You are warmly invited to the wedding of Ringo (Appu) & Annmary (Aami) on Sunday, 17 January 2027 at 12:05 PM at St. Mary's Church, Madonna Nagar, Kachery, Thrissur. Lunch follows at St. Mary's Church Parish Hall, Kachery, Thrissur. We look forward to your prayers and blessings.";

$("share-button").addEventListener("click", () => {
  const url = window.location.href;
  const message = `${invitationText}\n\nView the invitation: ${url}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

$("rsvp-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "Wedding RSVP – Ringo & Annmary",
    `Name: ${data.get("guestName")}`,
    `Attendance: ${data.get("attendance")}`,
    `Number of guests: ${data.get("guestCount")}`,
    data.get("mobile") ? `Mobile: ${data.get("mobile")}` : "",
    data.get("message") ? `Message: ${data.get("message")}` : ""
  ].filter(Boolean).join("\n");
  $("rsvp-status").textContent = "Your RSVP message is ready. Choose the family contact in WhatsApp and send it. This website does not store your response.";
  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});