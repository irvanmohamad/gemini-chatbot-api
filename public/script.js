const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

let conversation = [];

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const userMessage = input.value.trim();
    if (!userMessage) return;

    // Display user message
    appendMessage('user', userMessage);
    input.value = '';

    // Add to conversation history
    conversation.push({ role: 'user', text: userMessage });

    // Display placeholder for bot reply
    const botMessageElement = appendMessage('bot', 'Gemini is thinking...');

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ conversation })
        });

        const data = await response.json();

        if (data.result) {
            botMessageElement.textContent = data.result;
            // Add bot reply to conversation history (role 'model' for Gemini)
            conversation.push({ role: 'model', text: data.result });
        } else if (data.error) {
            botMessageElement.textContent = 'Error: ' + data.error;
        } else {
            botMessageElement.textContent = 'Sorry, no response received.';
        }
    } catch (error) {
        console.error('Error:', error);
        botMessageElement.textContent = 'Failed to get response from server.';
    }

    chatBox.scrollTop = chatBox.scrollHeight;
});

function appendMessage(role, text) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', role);
    msgDiv.textContent = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    return msgDiv;
}
