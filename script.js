function sendMessage() {
  let input = document.getElementById("user-input");
  let message = input.value.toLowerCase();
  
  if (message.trim() === "") return;

  addMessage(message, "user");

  let response = getBotResponse(message);
  setTimeout(() => addMessage(response, "bot"), 500);

  input.value = "";
}

function addMessage(text, sender) {
  let chatBox = document.getElementById("chat-box");
  let msg = document.createElement("div");
  msg.classList.add(sender);
  msg.innerText = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotResponse(input) {

  // RAM based suggestions
  if (input.includes("4gb")) {
    return "Try: GTA Vice City, Far Cry 2, Assassin’s Creed II";
  }

  if (input.includes("8gb")) {
    return "You can play: GTA V, Far Cry 3, Witcher 3";
  }

  if (input.includes("16gb")) {
    return "Go for: Cyberpunk 2077, Red Dead Redemption 2, Elden Ring";
  }

  // Genre based
  if (input.includes("story")) {
    return "Story games: Mafia II, The Last of Us, Witcher 3";
  }

  if (input.includes("open world")) {
    return "Open world: GTA V, Far Cry 3, Just Cause 3";
  }

  if (input.includes("fps")) {
    return "FPS games: Valorant, CS:GO, Call of Duty";
  }

  // Similar games
  if (input.includes("far cry 3")) {
    return "You might like: Far Cry 4, Just Cause 3";
  }

  if (input.includes("gta")) {
    return "Try: GTA IV, Watch Dogs 2";
  }

  // Tips
  if (input.includes("sekiro")) {
    return "Tip: Focus on parrying instead of dodging. Timing is everything!";
  }

  return "Tell me your RAM or type of game (story, fps, open world)";
}