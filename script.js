const greetings = [
  "Hello",
  "Hola",
  "Bonjour",
  "Hallo",
  "Ciao",
  "Olá",
  "Привет",
  "こんにちは",
  "안녕하세요",
  "你好",
  "مرحبا",
  "नमस्ते",
  "Hej",
  "Hallo",
  "Merhaba",
];

const target = document.querySelector("#welcome");

target.textContent = greetings[Math.floor(Math.random() * greetings.length)];
