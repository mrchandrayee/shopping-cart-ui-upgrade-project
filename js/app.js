const toast=document.querySelector("#toast");
let toastTimer;
const state={basic:{qty:1,unit:49.99},premium:{qty:1,unit:49.99,shipping:5}};
function money(value){return "$"+value.toFixed(2);}
function notify(message){
  toast.textContent=message;toast.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),1800);
}
function renderBasic(){
  const item=state.basic,cart=document.querySelector(".basic-cart");
  document.querySelector(".basic-count").textContent=item.qty;
  document.querySelector(".basic-quantity").textContent=item.qty;
  document.querySelector(".basic-total-value").textContent=money(item.qty*item.unit);
  if(item.qty===0){
    cart.classList.add("empty");
    if(!cart.querySelector(".empty-message"))cart.insertAdjacentHTML("beforeend",'<div class="empty-message">Your cart is empty.</div>');
  }else{
    cart.classList.remove("empty");
    cart.querySelector(".empty-message")?.remove();
  }
}
function renderPremium(){
  const item=state.premium,cart=document.querySelector(".premium-box");
  const subtotal=item.qty*item.unit;
  const shipping=item.qty===0?0:(subtotal>=60?0:item.shipping);
  document.querySelector(".premium-count").textContent=item.qty;
  document.querySelector(".premium-quantity").textContent=item.qty;
  document.querySelector(".subtotal").textContent=money(subtotal);
  document.querySelector(".shipping").textContent=shipping===0?(item.qty===0?"$0.00":"FREE"):money(shipping);
  document.querySelector(".total").textContent=money(subtotal+shipping);
  const remaining=Math.max(0,60-subtotal);
  const copy=document.querySelector(".progress-copy strong");
  copy.textContent=item.qty===0?"Add an item to unlock FREE shipping":remaining===0?"You've unlocked FREE shipping!":`You save $${remaining.toFixed(2)} more from FREE shipping!`;
  document.querySelector(".progress-track span").style.width=Math.min(100,subtotal/60*100)+"%";
  if(item.qty===0){
    cart.classList.add("empty");
    if(!cart.querySelector(".empty-message"))cart.querySelector(".product").insertAdjacentHTML("afterend",'<div class="empty-message">Your cart is empty.</div>');
  }else{
    cart.classList.remove("empty");
    cart.querySelector(".empty-message")?.remove();
  }
}
document.querySelectorAll("[data-step]").forEach(button=>{
  button.addEventListener("click",()=>{
    const key=button.dataset.cart||"premium";
    state[key].qty=Math.max(0,Math.min(99,state[key].qty+Number(button.dataset.step)));
    key==="basic"?renderBasic():renderPremium();
  });
});
document.querySelector(".basic-cart .remove-cart").addEventListener("click",()=>{
  state.basic.qty=0;renderBasic();notify("Item removed from basic cart");
});
document.querySelector(".remove-btn").addEventListener("click",()=>{
  state.premium.qty=0;renderPremium();notify("Item removed from your cart");
});
document.querySelectorAll(".wish-btn,.wishlist-btn").forEach(button=>{
  button.addEventListener("click",()=>{
    const active=button.classList.toggle("active");
    button.setAttribute("aria-pressed",String(active));
    notify(active?"Added to wishlist":"Removed from wishlist");
  });
});
document.querySelectorAll("[data-checkout]").forEach(button=>{
  button.addEventListener("click",()=>{
    const key=button.dataset.checkout.toLowerCase();
    if(state[key].qty===0){notify("Your cart is empty");return;}
    notify(`${button.dataset.checkout} checkout selected · ${money(state[key].qty*state[key].unit)}`);
  });
});
renderBasic();renderPremium();
