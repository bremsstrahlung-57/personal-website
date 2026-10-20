export const CRT_EVENT = "crt:change";

export function isCrtOn() {
  return document.documentElement.classList.contains("crt");
}

export function setCrt(next: boolean) {
  document.documentElement.classList.toggle("crt", next);
  localStorage.setItem("crt", next ? "1" : "0");
  window.dispatchEvent(new CustomEvent(CRT_EVENT, { detail: next }));
}
