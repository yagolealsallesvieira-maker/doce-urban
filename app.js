const $=s=>document.querySelector(s),brl=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
let cat="all",cart=[];
const P=id=>CONFIG.produtos.find(p=>p.id===id);
function ph(p,label=true){
  if(p.img){
    return `<div class="ph"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>`;
  }
  const c=CONFIG.cores[p.cat];
  return `<div class="ph" style="--c:${c}"><svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><circle cx="50" cy="52" r="26" fill="#fff4e6" opacity=".9"/><circle cx="50" cy="52" r="15" fill="${c}"/><circle cx="62" cy="30" r="5" fill="#f7c6d0"/></svg>${label?"<small>foto provisória</small>":""}</div>`;
}
function priceOf(p,s){const sz=p.sizes.find(x=>x.n===s);return sz?sz.price:p.price}
function pTxt(p){const v=p.sizes.length?p.sizes.map(s=>s.price).filter(x=>x!=null)[0]:p.price;return v!=null?(p.sizes.length?"a partir de ":"")+brl(v):"Preço a definir"}
function render(){
  const q=$("#q").value.toLowerCase().trim();
  const l=CONFIG.produtos.filter(p=>(cat==="all"||p.cat===cat)&&(p.name+p.desc).toLowerCase().includes(q));
  $("#grid").innerHTML=l.length?l.map(p=>`<button class="card rv on" data-id="${p.id}">${ph(p)}<div class="b"><h3>${p.name}</h3><p>${p.desc}</p><span class="price">${pTxt(p)}</span></div></button>`).join(""):"<p>Nenhum produto encontrado.</p>";
}
function chips(){const all={all:"Todos",...CONFIG.categorias};$("#chips").innerHTML=Object.entries(all).map(([k,v])=>`<button class="chip" data-c="${k}" aria-pressed="${k===cat}">${v}</button>`).join("")}
$("#chips").onclick=e=>{const c=e.target.dataset.c;if(c){cat=c;chips();render()}};
$("#q").oninput=render;
$("#grid").onclick=e=>{const c=e.target.closest(".card");if(c)openP(+c.dataset.id)};
function openP(id){const p=P(id);
  $("#dbody").innerHTML=`${ph(p)}<div class="in"><span class="eyebrow">${CONFIG.categorias[p.cat]}</span><h3 style="font-size:2.2rem">${p.name}</h3><p>${p.desc}</p><p class="price">${pTxt(p)}</p>
  ${p.sizes.length?`<label for="sz">Tamanho</label><select id="sz">${p.sizes.map(s=>`<option>${s.n}</option>`).join("")}</select>`:""}
  <label for="qt">Quantidade</label><input id="qt" type="number" min="1" value="1" style="width:90px;border:1px solid var(--pink);border-radius:10px;padding:.4rem .6rem">
  <p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><button class="btn" id="add">Adicionar ao pedido</button><a class="btn ghost" id="one" target="_blank" rel="noopener">Pedir pelo WhatsApp</a><button class="btn ghost" id="cl">Fechar</button></p></div>`;
  const vals=()=>({id,q:Math.max(1,+$("#qt").value||1),s:$("#sz")?$("#sz").value:""});
  $("#add").onclick=()=>{const v=vals(),e=cart.find(x=>x.id===v.id&&x.s===v.s);e?e.q+=v.q:cart.push(v);upd();$("#dlg").close()};
  $("#one").onclick=()=>{const v=vals();$("#one").href=wa(`Olá, Doce Urban! Gostaria de encomendar:\n• ${v.q}x ${p.name}${v.s?" ("+v.s+")":""}`)};
  $("#cl").onclick=()=>$("#dlg").close();$("#dlg").showModal()}
$("#dlg").onclick=e=>{if(e.target.id==="dlg")e.target.close()};
function wa(t){return "https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(t)}
function sub(){let t=0,miss=0;cart.forEach(i=>{const v=priceOf(P(i.id),i.s);v==null?miss++:t+=v*i.q});return{t,miss}}
function upd(){
  $("#cc").textContent=cart.reduce((a,i)=>a+i.q,0);
  $("#lines").innerHTML=cart.length?cart.map((i,k)=>`<div class="line"><span>${P(i.id).name}${i.s?" · "+i.s:""}</span><span class="qty"><button data-k="${k}" data-d="-1" aria-label="Diminuir">−</button>${i.q}<button data-k="${k}" data-d="1" aria-label="Aumentar">+</button></span></div>`).join(""):'<p class="note">Seu carrinho está vazio. Escolha itens no cardápio.</p>';
  const s=sub();$("#sub").textContent=cart.length&&s.miss<cart.length?brl(s.t):"—";
  $("#subnote").textContent=s.miss&&cart.length?s.miss+" item(ns) sem preço definido ficam fora do subtotal.":"";
}
$("#lines").onclick=e=>{const k=e.target.dataset.k;if(k==null)return;cart[k].q+=+e.target.dataset.d;if(cart[k].q<1)cart.splice(k,1);upd()};
$("#send").onclick=()=>{
  const err=$("#err");err.textContent="";
  if(!cart.length)return err.textContent="Adicione ao menos um item.";
  if(!$("#nm").value.trim())return err.textContent="Informe seu nome.";
  if(!CONFIG.whatsapp)return err.textContent="Número do WhatsApp ainda não configurado (CONFIG.whatsapp).";
  const s=sub(),d=$("#dt").value?$("#dt").value.split("-").reverse().join("/"):"a combinar";
  let m=`Olá, Doce Urban! Sou ${$("#nm").value.trim()} e gostaria de fazer uma encomenda:\n\n`+cart.map(i=>`• ${i.q}x ${P(i.id).name}${i.s?" ("+i.s+")":""}`).join("\n")+`\n\nData desejada: ${d}`;
  if(s.t>0)m+=`\nSubtotal: ${brl(s.t)}${s.miss?" (+ itens a confirmar)":""}`;
  if($("#ob").value.trim())m+=`\nObservações: ${$("#ob").value.trim()}`;
  window.open(wa(m),"_blank","noopener");
};
$("#dt").min=new Date().toISOString().slice(0,10);
$("#mb").onclick=()=>{const o=$("#nav").classList.toggle("open");$("#mb").setAttribute("aria-expanded",o)};
$("#nav").onclick=()=>{$("#nav").classList.remove("open")};
$("#hrs").textContent=CONFIG.horarios;$("#loc").textContent=CONFIG.local;$("#yr").textContent=new Date().getFullYear();
$("#ig").href="https://instagram.com/"+CONFIG.instagram;
const wl=CONFIG.whatsapp?"https://wa.me/"+CONFIG.whatsapp:"#encomendas";
["#wa2","#wa3"].forEach(s=>$(s).href=wl);
chips();render();upd();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
