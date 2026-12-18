export default (text: string) => {
  if (!("speechSynthesis" in window)) {
    console.error("Ваш браузер не поддерживает синтез речи.");
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ru-RU"; // Устанавливаем русский язык
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
};
