(function(){
var b=document.querySelector(".burger"),n=document.getElementById("primary-nav");
if(b&&n){b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o?"true":"false");b.setAttribute("aria-label",o?"Close menu":"Open menu");});}
var bt=document.querySelectorAll(".ddbtn");
for(var i=0;i<bt.length;i++){(function(btn){btn.addEventListener("click",function(){var d=btn.parentNode;var o=d.classList.toggle("open");btn.setAttribute("aria-expanded",o?"true":"false");});})(bt[i]);}
})();
