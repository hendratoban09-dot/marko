const loginBtn=document.getElementById('loginBtn');
const username=document.getElementById('username');
const password=document.getElementById('password');
const loginPage=document.getElementById('loginPage');
const menuPage=document.getElementById('menuPage');
const mainPage=document.getElementById('mainPage');
const errorMsg=document.getElementById('errorMsg');


loginBtn.onclick=()=>{
if(username.value==='HENTOP' && password.value==='HENTOP'){
loginPage.style.display='none';
menuPage.style.display='block';
errorMsg.innerText='';
} else {
errorMsg.innerText='Username atau password salah';
}
};


function openInspection(type){
menuPage.style.display='none';
mainPage.style.display='block';
console.log('Memulai inspeksi:', type);
}
// Canvas logic bisa ditambahkan sesuai demo sebelumnya