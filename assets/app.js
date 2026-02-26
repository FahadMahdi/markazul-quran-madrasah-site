function copyText(text){
  navigator.clipboard.writeText(text).then(()=>{
    alert("কপি হয়েছে ✅");
  }).catch(()=>{
    prompt("কপি করতে এখানে Ctrl+C চাপুন:", text);
  });
}
document.addEventListener("DOMContentLoaded", ()=>{
  document.querySelectorAll("[data-copy]").forEach(btn=>{
    btn.addEventListener("click", ()=> copyText(btn.getAttribute("data-copy")));
  });
  const path = (location.pathname.split("/").pop() || "index.html");
  document.querySelectorAll(".menu a").forEach(a=>{
    if(a.getAttribute("href") === path) a.classList.add("active");
  });
});
