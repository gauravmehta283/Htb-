async function sendMessage(){
const input=document.getElementById("user-input");
const message=input.value;
if(!message)return;
input.value="";
const response=await fetch("/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:message})});
const data=await response.json();
document.getElementById("chat-box").innerHTML+="<div>"+data.response+"</div>";
}
