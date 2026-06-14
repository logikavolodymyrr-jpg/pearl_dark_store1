const cart=document.getElementById('cart');
document.getElementById('cartBtn').onclick=()=>{
cart.style.display=cart.style.display==='block'?'none':'block';
};
const list=document.getElementById('cartItems');
document.querySelectorAll('.add').forEach(btn=>{
btn.onclick=()=>{
const li=document.createElement('li');
li.textContent=btn.parentElement.querySelector('h3').textContent;
list.appendChild(li);
};
});
