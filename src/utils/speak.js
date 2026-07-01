let cachedVoices = [];

// Voices dimuat async oleh browser -- perlu listener 'voiceschanged'
function loadVoices() {
  return new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length) {
      cachedVoices = voices;
      resolve(voices);
      return;
    }
    window.speechSynthesis.onvoiceschanged = () => {
      cachedVoices = window.speechSynthesis.getVoices();
      resolve(cachedVoices);
    };
  });
}

function pickIndonesianVoice(voices) {
  // Cari voice yang benar-benar Bahasa Indonesia
  return (
    voices.find((v) => v.lang === "id-ID") ||
    voices.find((v) => v.lang?.toLowerCase().startsWith("id")) ||
    null // kalau tidak ada sama sekali, biarkan null -> pakai default browser
  );
}

export async function speakText(text, { lang = "id-ID", rate = 1, pitch = 1, onEnd } = {}) {
  if (!("speechSynthesis" in window)) {
    console.warn("Browser tidak mendukung Web Speech API (SpeechSynthesis).");
    onEnd?.();
    return null;
  }

  window.speechSynthesis.cancel();

  const voices = cachedVoices.length ? cachedVoices : await loadVoices();
  const idVoice = pickIndonesianVoice(voices);

  if (!idVoice) {
    console.warn(
      "Voice Bahasa Indonesia tidak ditemukan di browser/OS ini. " +
      "Suara akan memakai voice default (kemungkinan Bahasa Inggris)."
    );
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  if (idVoice) utterance.voice = idVoice; // paksa pakai voice ID kalau ketemu
  utterance.rate = rate;
  utterance.pitch = pitch;

  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();

  window.speechSynthesis.speak(utterance);
  return utterance;
}

export function stopSpeaking() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}