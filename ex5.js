const login="user";
const pw="1234";

let nom=prompt("Enter your login:");
let mp=prompt("Enter your password:");
if(login==nom && pw==mp){
    alert("Bienvenue "+nom);
}
else 
    alert("Login ou mot de passe incorrect");