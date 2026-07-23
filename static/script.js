async function sendMessage() {

    let input = document.getElementById("userInput");
    let message = input.value;

    if (message == "")
        return;

    let chatBox = document.getElementById("chatBox");

    // Show user's message
    chatBox.innerHTML += "<p><b>You:</b> " + message + "</p>";

    // Send message to Flask
    let response = await fetch("/get", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: message })
    });

    let data = await response.json();

    // Show bot's reply
    chatBox.innerHTML += "<p><b>Bot:</b> " + data.reply + "</p>";

    input.value = "";
}