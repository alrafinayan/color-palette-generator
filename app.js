function hslToHex(h,s,l){s/=100;l/=100;const k=n=>(n+h/30)%12;const a=s*Math.min(l,1-l);
 const f=n=>Math.round(255*(l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)))));
 return "#"+[f(0),f(8),f(4)].map(v=>v.toString(16).padStart(2,"0")).join("").toUpperCase();}
function generate(){const base=Math.floor(Math.random()*360);
 const hues=[base,(base+30)%360,(base+60)%360,(base+180)%360,(base+210)%360];
 const palette=document.getElementById("palette");palette.innerHTML="";
 hues.forEach((hue,i)=>{const hex=hslToHex(hue,65,45+i*6);const div=document.createElement("div");
  div.className="swatch";div.style.background=hex;div.textContent=hex;
  div.style.color=i>2?"#111827":"#ffffff";
  div.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(hex);
   document.getElementById("msg").textContent=`Copied ${hex}`;};
  palette.appendChild(div);});}
document.getElementById("generate").onclick=generate;
document.addEventListener("keydown",e=>{if(e.code==="Space"){e.preventDefault();generate();}});
generate();
