const input = document.getElementById('prompt');
const chatContainer = document.querySelector('.chat');
const placeholder = document.querySelector('.placeholder');

input.addEventListener('keydown', (e)=>{
    if(e.key == 'Enter' && !e.shiftKey){
        e.preventDefault();
        sendPrompt();
    }

})

function response(res, sentimento='neutro'){
    const resp = document.createElement('div');
    resp.classList.add('msg-box', 'result', sentimento);
    resp.textContent = res;

    chatContainer.appendChild(resp);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}


function sendPrompt() {
    
    

    if(input.value.trim() === '') return;
    
  
    if(placeholder) placeholder.remove();

    const userMsg = document.createElement('div');
    userMsg.classList.add('msg-box', 'quest');
    userMsg.textContent = input.value;
    chatContainer.appendChild(userMsg);
    response('teste');

    input.value = '';
    chatContainer.scrollTop = chatContainer.scrollHeight;


}