export function isPaperOn() {
  return !document.documentElement.classList.contains("paper-off");
}

export function setPaper(next: boolean) {
  document.documentElement.classList.toggle("paper-off", !next);
  localStorage.setItem("paper", next ? "1" : "0");
}
