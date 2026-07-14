// Select elements
const input = document.getElementById("messageInput");
const button = document.getElementById("sendBtn");
const messages = document.getElementById("messages");

// Function to send a message
function sendMessage() {
  // Remove extra spaces
  const text = input.value.trim();

  // Don't send empty messages
  if (text === "") return;

  // Create a new message element
  const div = document.createElement("div");
  div.classList.add("message");
  div.textContent = text;

  // Add the message to the chat
  messages.appendChild(div);

  // Scroll to the newest message
  messages.scrollTop = messages.scrollHeight;

  // Clear the input box
  input.value = "";
}

// Send when button is clicked
button.addEventListener("click", sendMessage);

// Send when Enter is pressed
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});



















