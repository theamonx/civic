// Fetch location
window.onload = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      pos => {
        document.getElementById("locationField").value = `${pos.coords.latitude}, ${pos.coords.longitude}`;
      },
      () => {
        document.getElementById("locationField").value = "Unable to fetch location";
      }
    );
  }
};

// Voice recorder
let mediaRecorder;
let chunks = [];
const recordBtn = document.getElementById("recordBtn");
const recordStatus = document.getElementById("recordStatus");

if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
  recordBtn.addEventListener("click", async () => {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
      recordBtn.textContent = "🎙 Start Recording";
      recordStatus.textContent = "Recording stopped";
    } else {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.start();
      recordBtn.textContent = "⏹ Stop Recording";
      recordStatus.textContent = "Recording...";
      chunks = [];

      mediaRecorder.ondataavailable = e => chunks.push(e.data);
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/ogg; codecs=opus" });
        const audioURL = URL.createObjectURL(blob);
        recordStatus.innerHTML = `Saved 🎧 <a href="${audioURL}" target="_blank" class="text-blue-600 underline">Play</a>`;
      };
    }
  });
}

// Submit handler
document.getElementById("reportForm").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("reportForm").classList.add("hidden");
  document.getElementById("confirmation").classList.remove("hidden");
});
