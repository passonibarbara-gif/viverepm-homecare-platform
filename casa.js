const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Rome'})
const pretty=d=>d.split('-').reverse().join('/')
const events=[
 ['12 dic','Visita settimanale','terrace','Abbiamo arieggiato le stanze e controllato infissi e impianti. Nessuna anomalia visibile.'],
 ['9 dic','Manutenzione caldaia','clean','Il tecnico ha concluso la manutenzione e verificato il funzionamento della caldaia.'],
 ['5 dic','Cura delle piante','photo','Abbiamo annaffiato i gerani e riordinato la terrazza.'],
 ['30 nov','Report di novembre','terrace','Quattro visite, il 7, 14, 21 e 28 novembre. Nessuna infiltrazione visibile. Abbiamo programmato per dicembre la manutenzione della caldaia.']]
const checks=['Impianto elettrico','Impianto idrico','Porte e finestre','Umidità e aria','Terrazzo e piante','Stato generale']
const health=()=>'<div class="health">'+checks.map(c=>'<span><b aria-label="Regolare">✓</b>'+c+'</span>').join('')+'</div>'
function panel(title,body){
 m.innerHTML='<div class="row"><small>Villa Gelsomino · Demo</small>'+btn('Chiudi','m.close()')+'</div><h2>'+title+'</h2>'+body
 if(!m.open)m.showModal()
 m.scrollTop=0
}
function report(i){
 const [date,name,img,desc]=events[i]
 panel(name,'<small>'+date+' 2026</small><p>'+desc+'</p>'+(i===0||i===3?health():'')+'<small>Foto illustrative</small><div class="cover '+img+'"></div>'+(i===0||i===3?'<div class="cover photo"></div>':'')+btn('Chiedi a Giulia','chat()'))
}
function chat(){
 panel('Giulia · Referente','<p>Conversazione dimostrativa, visibile solo su questo dispositivo.</p><div id="thread">'+(data.messages||[]).map(x=>'<div class="bubble">'+esc(x)+'</div>').join('')+'</div><form onsubmit="sendLocal(event)"><label>Il tuo messaggio<textarea required maxlength="1000" rows="3"></textarea></label><button class="primary">Invia nella demo</button></form>')
 m.scrollTop=m.scrollHeight
}
function sendLocal(e){
 e.preventDefault()
 const x=m.querySelector('textarea').value.trim()
 if(x){(data.messages??=[]).push(x);save();chat()}
}
function stay(e){
 e.preventDefault()
 data.arrive=$('#inDate').value;data.leave=$('#outDate').value;data.date=data.arrive;save();go(1)
}
function home(){
 const n=data.orders.filter(o=>!o.status).length
 const arrival=data.arrive>=today()?data.arrive:''
 return `<section class="hero welcome"><small>Villa Gelsomino · Noto, Sicilia</small>
 <h1>Bentornata, Barbara,<br><em>la tua casa sta bene.</em></h1>
 <p>Ultima visita il 12 dicembre<br>Prossima visita il 19 dicembre</p>
 ${btn('Apri il report fotografico →','report(0)','on')}</section>
 ${n?'<article class="card pending row"><div><small>Abbiamo bisogno di te</small><h3>Ordini da pagare · '+n+'</h3></div>'+btn('Vedi ordini','go(2)')+'</article>':''}
 <div class="dashboard"><div>
 <article class="card"><small>Keep Live · 12 dicembre</small><h3>Come sta la tua casa?</h3>
 ${health()}<div class="row">${btn('Report settimanale','report(0)')}${btn('Report mensile','report(3)')}</div></article>
 <form class="card mint" onsubmit="stay(event)"><small>Fatti coccolare</small><h3>Quando torni a casa?</h3><p>Indicaci le date e scegli cosa trovare al tuo arrivo.</p>
 <div class="dates"><label>Arrivo<input id="inDate" required type="date" min="${today()}" value="${arrival}" onchange="document.getElementById('outDate').min=this.value"></label>
 <label>Partenza<input id="outDate" required type="date" min="${arrival||today()}" value="${arrival?data.leave:''}"></label></div>
 <button class="primary">Salva e scegli le coccole →</button></form></div>
 <div><article class="card"><small>Dicembre 2026</small><h3>Il diario della tua casa</h3>
 ${events.map(([d,title,img],i)=>`<button class="event" onclick="report(${i})"><i class="thumb ${img}"></i><span><small>${d}</small>${title}</span>›</button>`).join('')}</article>
 <article class="card row"><div class="row"><div class="avatar">G</div><div><small>La tua referente</small><h3>Giulia</h3></div></div>${btn('Scrivimi','chat()')}</article></div></div>`
}
function ownerNav(){
 const paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M12 21L3 12C-2 5 7 0 12 7C17 0 26 5 21 12Z','M5 3H19V21L15 19L12 21L9 19L5 21ZM9 8H15M9 12H15','M2 4H5L8 16H19L22 7H6M9 20H10M17 20H18','M3 4H21V17H10L4 21V17H3ZM7 9H17M7 13H14']
 return ['Casa','Coccole','Ordini','Carrello '+count(),'Messaggi'].map((name,i)=>btn('<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[i]+'"/></svg>'+name,i===4?'chat()':'go('+i+')',i===page?'on':'')).join('')
}
