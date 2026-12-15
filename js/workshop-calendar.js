import { isGerman, translate } from "./site-i18n.js?v=workshop-calendar-2026-12-15.3";

const timeZone = "Europe/Berlin";
let refreshTimer;

function formatDateTime(start, end) {
  const locale = isGerman() ? "de-DE" : "en-GB";
  const date = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).format(start);
  const timeFormatter = new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  });

  return `${date} · ${timeFormatter.format(start)}–${timeFormatter.format(end)}`;
}

function toUtcCalendarDate(date) {
  return date.toISOString().replace(/[-:]|\.\d{3}/g, "");
}

function getCalendarDescription(event, registrationUrl) {
  const details = [
    event.querySelector(".calendar-event-description")?.innerText.trim(),
    event.querySelector(".calendar-event-price")?.innerText.trim(),
  ].filter(Boolean);

  if (details.length === 0) {
    throw new Error(`Workshop calendar event "${event.dataset.eventId}" has no description.`);
  }

  const registrationDetails = registrationUrl
    ? `${translate("Register")}: ${registrationUrl}`
    : translate("Full");

  return `${details.join("\n")}\n\n${registrationDetails}`;
}

function createGoogleCalendarUrl(event, start, end, title, description, location) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${toUtcCalendarDate(start)}/${toUtcCalendarDate(end)}`,
    details: description,
    location,
    ctz: timeZone,
  });

  return `https://calendar.google.com/calendar/render?${params}`;
}

export function setupWorkshopCalendar() {
  if (refreshTimer !== undefined) {
    window.clearTimeout(refreshTimer);
  }

  const dialog = document.querySelector("#upcoming-workshops");
  const emptyMessage = dialog?.querySelector(".upcoming-workshop-empty");
  const cards = dialog?.querySelectorAll(".upcoming-workshop-card");

  if (!dialog || !emptyMessage || !cards?.length) {
    throw new Error("The workshop calendar is missing its dialog, event cards, or empty state.");
  }

  const now = Date.now();
  let upcomingCount = 0;
  let nextEventStart = Number.POSITIVE_INFINITY;

  cards.forEach((card) => {
    const events = card.querySelectorAll(".calendar-event");
    let cardUpcomingCount = 0;

    events.forEach((event) => {
      const start = new Date(event.dataset.start);
      const end = new Date(event.dataset.end);
      const eventId = event.dataset.eventId;
      const location = event.dataset.location;
      const titleKey = event.dataset.eventTitle;
      const status = event.dataset.registrationStatus;
      const time = event.querySelector(".calendar-event-time");
      const statusBadge = event.querySelector(".calendar-event-status");
      const registrationLink = event.querySelector(".calendar-event-register");
      const calendarActions = event.querySelector(".calendar-actions");
      const googleCalendarLink = event.querySelector(".calendar-event-google");

      if (
        Number.isNaN(start.getTime())
        || Number.isNaN(end.getTime())
        || start >= end
        || !/^[a-z0-9-]+$/.test(eventId)
        || !location
        || !titleKey
        || !time
        || !statusBadge
        || !registrationLink
        || !registrationLink.getAttribute("href")
        || !calendarActions
        || !googleCalendarLink
        || !event.querySelector(".calendar-event-description")
      ) {
        throw new Error(`Workshop calendar event "${eventId || "unknown"}" has incomplete data.`);
      }

      if (status !== "open" && status !== "full") {
        throw new Error(`Workshop calendar event "${eventId}" has an invalid registration status.`);
      }

      if (start.getTime() <= now) {
        event.hidden = true;
        return;
      }

      event.hidden = false;
      cardUpcomingCount += 1;
      nextEventStart = Math.min(nextEventStart, start.getTime());
      const title = translate(titleKey);
      const registrationUrl = status === "open" ? registrationLink.href : "";
      const description = getCalendarDescription(event, registrationUrl);

      time.textContent = formatDateTime(start, end);
      time.dateTime = start.toISOString();
      statusBadge.dataset.status = status;
      statusBadge.textContent = translate(status === "open" ? "Open" : "Full");
      statusBadge.setAttribute(
        "aria-label",
        `${translate("Registration status")}: ${statusBadge.textContent}`,
      );
      registrationLink.hidden = status === "full";
      calendarActions.hidden = false;
      calendarActions.setAttribute("aria-label", translate("Calendar options"));
      googleCalendarLink.href = createGoogleCalendarUrl(
        event,
        start,
        end,
        title,
        description,
        location,
      );
      googleCalendarLink.setAttribute(
        "aria-label",
        `${translate("Add to Google Calendar")}: ${title}`,
      );
    });

    card.hidden = cardUpcomingCount === 0;
    upcomingCount += cardUpcomingCount;
  });

  emptyMessage.hidden = upcomingCount > 0;
  emptyMessage.textContent = translate("No upcoming workshops right now. Please check back soon.");

  if (Number.isFinite(nextEventStart)) {
    const delay = Math.min(
      Math.max(nextEventStart - Date.now() + 50, 0),
      2_147_483_647,
    );
    refreshTimer = window.setTimeout(setupWorkshopCalendar, delay);
  }
}
