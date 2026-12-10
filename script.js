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
  "Merhaba",
];

const activity = document.querySelector("#status");
const target = document.querySelector("#welcome");

const username = "alexpqbt";
let previous = null;

function showGreeting() {
  const options = greetings.filter((greeting) => greeting !== previous);
  previous = options[Math.floor(Math.random() * options.length)];
  target.textContent = previous;
}

async function showLatestRepo() {
  const response = await fetch(
    `https://api.github.com/users/${username}/repos?sort=pushed&per_page=5`
  );
  if (!response.ok) return; 

  const repos = await response.json();
  const hidden = [
    username,
    `${username}.github.io`,
  ].map((name) => name.toLowerCase());
  
  const repo = repos.find(
    (r) => !r.fork && !hidden.includes(r.name.toLowerCase())
  );
  if (!repo) return;

  const span = document.createElement("span");
  span.className = "pink-span";
  span.textContent = repo.name;
  
  const link = document.createElement("a");
  link.href = repo.html_url;
  link.append(span);
  
  activity.replaceChildren("Recently working on ", link, ".");
}

showGreeting();
target.addEventListener("click", showGreeting);

showLatestRepo().catch(console.error);

