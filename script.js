function sendMessage() {
    const messageInput = document.getElementById('message');
    const messageText = messageInput.value.trim();

    if (messageText) {
        const chatMessages = document.getElementById('chat-messages');

        // Create user message element
        const userMessage = document.createElement('div');
        userMessage.className = 'chat-message user';
        userMessage.textContent = messageText;
        chatMessages.appendChild(userMessage);

        // Clear input field
        messageInput.value = '';

        // Simulate bot response after a short delay
        setTimeout(() => {
            const botMessage = document.createElement('div');
            botMessage.className = 'chat-message bot';
            botMessage.textContent = "Bot: " + messageText; // Placeholder for bot response
            chatMessages.appendChild(botMessage);
            chatMessages.scrollTop = chatMessages.scrollHeight; // Auto scroll to latest message
        }, 500);

        chatMessages.scrollTop = chatMessages.scrollHeight; // Auto scroll to latest message
    }
}