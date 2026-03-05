const msgBox = document.createElement('div').classList.add("msg-box");

function response(res){
    const clone = document.importNode(msgBox, true)
    clone.classList.add('result');
    clone.textContent = res;
}


function sendPrompt() {
    const chatContainer = document.querySelector('.chat');
    

    chatContainer.scrollTop = chatContainer.scrollHeight;
}