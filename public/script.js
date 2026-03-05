const chat = document.getElementById("chat");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

const endpoint = "https://atlas-ai-navy.vercel.app/ai";

let messages = [];

function addMessage(text, sender) {

  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.innerText = text;

  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
}

async function sendMessage() {

  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");

  messages.push({
    role: "user",
    content: text
  });

  input.value = "";

  try {

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        system: "You are a helpful assistant.",
        messages: messages
      })
    });

    const data = await res.json();

    addMessage(data.msg, "bot");

    messages.push({
      role: "assistant",
      content: data.msg
    });

  } catch (err) {
    addMessage("Error contacting AI", "bot");
    console.error(err);
  }

}

sendBtn.onclick = sendMessage;

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});