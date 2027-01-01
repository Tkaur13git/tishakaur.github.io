const words = ["hi", "hallo", "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ", "नमस्ते"];
let count = 0;
let lastX = 0;
let lastY = 0;

document.addEventListener("mousemove", (event) => {
  const distance = Math.hypot(event.clientX - lastX, event.clientY - lastY);
  if (distance < 120) return;

  const word = document.createElement("span");
  word.className = "trail-word";
  word.textContent = words[count % words.length];
  word.style.left = event.clientX + "px";
  word.style.top = event.clientY + "px";
  document.body.append(word);
  setTimeout(() => word.remove(), 1000);

  count++;
  lastX = event.clientX;
  lastY = event.clientY;
});