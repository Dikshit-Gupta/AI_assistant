async function sendQuery() {
    const inputElem = document.getElementById('chatbox');
    const userinput = inputElem.value;
    if (!userinput) return;

    inputElem.value = ""; // Clear input

    // document.getElementById('jarvishood').style.display = 'none';
    document.getElementById('chat-area').style.display = 'block';
    document.getElementById('jarvishood').classList.add('minimized');
    addMessage('user',userinput);

    // Call Python backend
    const response = await eel.get_ai_response(userinput)();
    console.log('AI response:', response);
    addMessage('ai', response);
}

// this function is created to get the display of chat on chat area
function addMessage(sender,message){
    const chat = document.getElementById('chat-area')
    const msgDiv = document.createElement('div');//here we creat div for our chat 
    msgDiv.className = sender === 'user' ? 'user-message' : 'ai-message';//here we assign them classes to give them styling 
    msgDiv.innerText = message;
    chat.appendChild(msgDiv);
    chat.scrollTop = chat.scrollHeight; // Auto-scroll to bottom
}

//from here we get an event listener for the send button
document.getElementById('micbtn').onclick = startListening;

function startListening() {
    // Hide input, enlarge Jarvis
    document.getElementById('textinput').classList.add('hidden');
    document.getElementById('jarvishood').classList.add('listening');

    // Start speech recognition
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    // what is this? this is a web api that allows us to use the microphone and convert speech to text
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = async function(event) {
        const transcript = event.results[0][0].transcript;
        document.getElementById('textinput').classList.remove('hidden');
        document.getElementById('jarvishood').classList.remove('listening');
        // document.getElementById('jarvishood').classList.add('minimized');
        // document.getElementById('chat-area').style.display = 'block';

        // addMessage('user', transcript);

        // Get AI response from backend
        const response = await eel.get_ai_response(transcript)();
        // addMessage('ai', response);

        // Speak the AI response
        speakResponse(response);
    };

    recognition.onerror = function(e) {
        document.getElementById('textinput').classList.remove('hidden');
        document.getElementById('jarvishood').classList.remove('listening');
        document.getElementById('jarvishood').classList.add('minimized');
        alert('Speech recognition error: ' + e.error);
    };

    recognition.start();
}

function speakResponse(text) {
    const synth = window.speechSynthesis;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    synth.speak(utter);
}