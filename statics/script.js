
// chatbot
document.addEventListener('DOMContentLoaded', () => {
    const chatToggle = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    if (!chatToggle || !chatForm || !chatWindow || !chatMessages) return;

    let greetingShown = false;

    chatToggle.addEventListener('click', () => {
        chatWindow.classList.toggle('hidden');
        chatWindow.classList.toggle('flex');

        // Display greeting when chatbot is opened for the first time
        if (!greetingShown && !chatWindow.classList.contains('hidden')) {
            appendMessage(
                "Hello! 👋 Welcome to my portfolio. I'm Mukesh Pandey, an AI and Django Backend Developer. Feel free to ask me about my technical skills, experience, education, and career interests. How can I help you today?",
                'bot'
            );

            greetingShown = true;
        }
    });

    function appendMessage(text, sender) {
        const wrapper = document.createElement('div');

        wrapper.className = sender === 'user'
            ? 'flex flex-col items-end ml-auto max-w-[75%]'
            : 'flex flex-col items-start mr-auto max-w-[75%]';

        const label = document.createElement('div');
        label.className = 'text-xs text-zinc-400 px-1 mb-0.5';
        label.textContent = sender === 'user' ? 'You' : 'Mukesh';

        const bubble = document.createElement('div');

        bubble.className = sender === 'user'
            ? 'bg-blue-600 text-white px-3 py-2 text-sm rounded-2xl rounded-br-md'
            : 'bg-zinc-600 text-white px-3 py-2 text-sm rounded-2xl rounded-bl-md';

        bubble.textContent = text;

        wrapper.appendChild(label);
        wrapper.appendChild(bubble);

        chatMessages.appendChild(wrapper);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const message = chatInput.value.trim();
        if (!message) return;

        appendMessage(message, 'user');
        chatInput.value = '';

        try {
            const res = await fetch(chatForm.dataset.apiUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ message })
            });

            const data = await res.json();

            appendMessage(
                data.reply || data.error || "Something went wrong.",
                'bot'
            );

        } catch (err) {
            appendMessage("Failed to reach the server.", 'bot');
        }
    });
});
