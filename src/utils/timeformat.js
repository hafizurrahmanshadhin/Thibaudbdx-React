function formatOptionalDateTime({ isoDate = null, timeStr = null }) {
  let formattedDate = null;
  let formattedTime = null;

  // 👉 Format date if provided
  if (isoDate) {
    const date = new Date(isoDate);
    const day = date.getDate();
    const month = date.toLocaleString("en-US", { month: "short" }); // Jan, Feb, etc.
    const year = date.getFullYear();
    formattedDate = `${day} ${month} ${year}`;
  }

  // 👉 Format time if provided
  if (timeStr) {
    const [hours, minutes] = timeStr.split(":").map(Number);
    let period = "AM";
    let hour12 = hours;

    if (hours === 0) {
      hour12 = 12;
    } else if (hours >= 12) {
      period = "PM";
      if (hours > 12) hour12 = hours - 12;
    }

    formattedTime = `${hour12.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")} ${period}`;
  }

  return { date: formattedDate, time: formattedTime };
}

export default formatOptionalDateTime;

export function formatToDayMonth(dateStr) {
  if (!dateStr) return "N/A";

  const date = new Date(dateStr);
  const day = date.getUTCDate();
  const month = date.toLocaleString("en-US", {
    month: "long",
    timeZone: "UTC",
  });

  const getDaySuffix = (d) => {
    if (d > 3 && d < 21) return "th";
    switch (d % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  return `${day}${getDaySuffix(day)} ${month}`;
}

export function formatTo12Hour(input, timeZone = "Asia/Dhaka") {
  if (!input) return "N/A";

  let date;

  // ✅ Support both "HH:mm" and "HH:mm:ss"
  if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(input)) {
    const [hours, minutes] = input.split(":");
    date = new Date();
    date.setHours(+hours);
    date.setMinutes(+minutes);
  } else {
    // ISO format
    date = new Date(input);
    if (isNaN(date)) return "Invalid date";
  }

  return date
    .toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone,
    })
    .toLowerCase();
}
