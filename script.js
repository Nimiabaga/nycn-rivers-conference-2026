const eventLink = "https://www.nycnriversstate.com/events";
const eventStart = new Date("2026-02-26T09:00:00+01:00");
const eventEnd = new Date("2026-02-26T18:00:00+01:00");

const copyLinkBtn = document.getElementById("copyLinkBtn");
const shareBtn = document.getElementById("shareBtn");
const countdownTime = document.getElementById("countdownTime");
const eventLocalTime = document.getElementById("eventLocalTime");
const countdownStatus = document.getElementById("countdownStatus");

const setButtonText = (button, text) => {
  const original = button.dataset.originalText || button.textContent;
  if (!button.dataset.originalText) {
    button.dataset.originalText = original;
  }

  button.textContent = text;
  setTimeout(() => {
    button.textContent = button.dataset.originalText;
  }, 1800);
};

copyLinkBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(eventLink);
    setButtonText(copyLinkBtn, "Copied ✅");
  } catch {
    setButtonText(copyLinkBtn, "Copy failed");
  }
});

shareBtn?.addEventListener("click", async () => {
  const shareData = {
    title: "Rivers State Youth Annual Conference 2026",
    text: "Join the NYCN Rivers State Youth Annual Conference on 26th February 2026.",
    url: eventLink,
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      setButtonText(shareBtn, "Shared ✅");
      return;
    } catch {
    }
  }

  try {
    await navigator.clipboard.writeText(eventLink);
    setButtonText(shareBtn, "Link copied ✅");
  } catch {
    setButtonText(shareBtn, "Share not supported");
  }
});

const formatCountdown = (durationMs) => {
  const totalSeconds = Math.max(0, Math.floor(durationMs / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${days}d ${hours}h ${minutes}m ${seconds}s`;
};

const renderEventTimeLabels = () => {
  if (!eventLocalTime) {
    return;
  }

  const localFormatter = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });

  const watFormatter = new Intl.DateTimeFormat("en-NG", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Africa/Lagos",
  });

  const localTimeText = localFormatter.format(eventStart);
  const watTimeText = watFormatter.format(eventStart);

  eventLocalTime.textContent = `Your local time: ${localTimeText} • WAT: ${watTimeText}`;
};

const updateCountdown = () => {
  if (!countdownTime || !countdownStatus) {
    return;
  }

  const now = new Date();
  const msToStart = eventStart.getTime() - now.getTime();
  const msToEnd = eventEnd.getTime() - now.getTime();

  countdownStatus.classList.remove("live", "closed");

  if (msToStart > 0) {
    countdownTime.textContent = formatCountdown(msToStart);
    countdownStatus.textContent = "Time remaining until kickoff";
    return;
  }

  if (msToEnd > 0) {
    countdownTime.textContent = "Happening now";
    countdownStatus.textContent = "The conference is currently in session";
    countdownStatus.classList.add("live");
    return;
  }

  countdownTime.textContent = "Event ended";
  countdownStatus.textContent = "Thanks for your interest. See you at the next edition.";
  countdownStatus.classList.add("closed");
};

updateCountdown();
renderEventTimeLabels();
setInterval(updateCountdown, 1000);
