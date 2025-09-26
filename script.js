// Get DOM elements
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');

// Simple keyword-based responses
const recipeResponses = {
    'quick': "⚡ For quick meals, try 15-minute Stir Fry, Microwave Mac & Cheese, or Simple Scrambled Eggs with toast!",
    'vegetarian': "🥬 Delicious veggie options: Mediterranean Quinoa Bowl, Caprese Stuffed Portobello, or Veggie Pad Thai!",
    'dessert': "🍰 Sweet treats: Chocolate Mug Cake, No-Bake Cookies, or Fresh Fruit Parfait!",
    'healthy': "🥗 Healthy choices: Grilled Salmon with veggies, Buddha Bowl, or Greek Chicken Salad!"
};

// Function to get bot response
async function getBotResponse(userMessage) {
    const message = userMessage.toLowerCase();

    // Check predefined responses
    for (let keyword in recipeResponses) {
        if (message.includes(keyword)) {
            return recipeResponses[keyword];
        }
    }

    // Otherwise call Spoonacular API
    try {
        const data = await searchRecipes(message); // from config.js
        if (data.results && data.results.length > 0) {
            let reply = "🍴 Here are some recipes I found:\n";
            data.results.forEach((recipe, index) => {
                reply += `\n${index + 1}. ${recipe.title}`;
                if (recipe.image) {
                    reply += `\n   🖼️ ${recipe.image}`;
                }
            });
            reply += "\n\n👉 Type a dish name again if you want full ingredients & steps!";
            return reply;
        } else {
            return "😔 Sorry, I couldn't find recipes for that. Try another search!";
        }
    } catch (error) {
        console.error("API Error:", error);
        return "⚠️ Oops! I had trouble fetching recipes. Please try again later.";
    }
}

// Add a message to chat
function addMessage(message, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';

    const messageContent = document.createElement('div');
    messageContent.className = isUser ? 'user-message' : 'bot-message';
    messageContent.textContent = message;

    messageDiv.appendChild(messageContent);
    chatMessages.appendChild(messageDiv);
    smoothScrollToBottom();
}

// Smooth scroll
function smoothScrollToBottom() {
    chatMessages.scrollTo({
        top: chatMessages.scrollHeight,
        behavior: 'smooth'
    });
}

// Send message
async function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    addMessage(message, true);
    chatInput.value = '';

    const response = await getBotResponse(message);
    addMessage(response);
}

// Enter key handler
function handleKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

// Focus chat input
function focusChat() {
    chatInput.focus();
}

// Quick action
function quickAction(action) {
    chatInput.value = action;
    sendMessage();
}
