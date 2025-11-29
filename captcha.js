let submit=document.getElementById("submit");
let reload=document.getElementById("reload");
let ans=document.getElementById("ans");
let input=document.getElementById("input");
function generate(){
    let chars="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ@!#$%^&*";
    let length=6;
    let captcha="";
    for(let i=0;i<length;i++){
        let randomIndex=Math.floor(Math.random()*chars.length);
        captcha+=chars[randomIndex];
    }
    ans.innerText=captcha;
    navigator.clipboard.writeText(captcha);
}

function Check(){
    input=document.getElementById("input").value;

      if(input===""){
        alert("Please enter the captcha. It cannot be empty. It's Mandatory .");
    } 
 else{
    if(input===ans.innerText){
        alert("Captcha matched!");
    }
    else{
        alert("Captcha did not match. Please try again.");
    }
}
}