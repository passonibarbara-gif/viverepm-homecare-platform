const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Rome'})
const pretty=d=>d.split('-').reverse().join('/')
const villaEvents=[
 ['12 dic','Visita settimanale','terrace','Abbiamo arieggiato le stanze e controllato infissi e impianti. Nessuna anomalia visibile.'],
 ['9 dic','Manutenzione caldaia','clean','Il tecnico ha concluso la manutenzione e verificato il funzionamento della caldaia.'],
 ['5 dic','Cura delle piante','photo','Abbiamo annaffiato i gerani e riordinato la terrazza.'],
 ['30 nov','Report di novembre','terrace','Quattro visite, il 7, 14, 21 e 28 novembre. Nessuna infiltrazione visibile. Abbiamo programmato per dicembre la manutenzione della caldaia.']]
const checks=['Impianto elettrico','Impianto idrico','Porte e finestre','Umidità e aria','Terrazzo e piante','Stato generale']
const health=()=>'<div class="health">'+checks.map(c=>'<span><b aria-label="Regolare">✓</b>'+c+'</span>').join('')+'</div>'
function panel(title,body){
 m.classList.remove('wide')
 m.innerHTML='<div class="row"><small>'+placeName()+' · Demo</small>'+btn('Chiudi','m.close()')+'</div><h2>'+title+'</h2>'+body
 if(!m.open)m.showModal()
 m.scrollTop=0
}
function report(i){
 const [date,name,img,desc]=events[i]
 panel(name,'<small>'+date+' 2026</small><p>'+desc+'</p>'+(i===0||i===3?health():'')+'<small>Foto illustrative</small><button aria-label="Ingrandisci foto" class="cover '+img+'" onclick="zoom('+i+',0)"></button>'+(i===0||i===3?'<button aria-label="Ingrandisci seconda foto" class="cover clean" onclick="zoom('+i+',1)"></button>':'')+btn('Chiedi a Giulia','chat()'))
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
function stay(){
 const a=$('#inDate'),d=$('#outDate'),error=$('#stayError')
 let message=''
 if(a.validity.badInput||d.validity.badInput)message='Completa la data oppure cancella il campo.'
 else if(d.value&&!a.value)message='Indica anche la data di arrivo oppure cancella la partenza.'
 else if(a.value&&a.value<today())message='Scegli una data di arrivo da oggi in poi.'
 else if(d.value&&d.value<a.value)message='La partenza non può precedere l’arrivo.'
 error.textContent=message
 if(message)return
 if(a.value||data.arrive){
  if(a.value||data.date===data.arrive)data.date=a.value
  data.arrive=a.value;data.leave=d.value;save()
 }
 go(1)
}
function home(){
 const n=data.orders.filter(o=>!o.status).length
 const arrival=data.arrive>=today()?data.arrive:''
 return `${switcher()}<section class="hero welcome ${place?"photo":""}"><small>${placeName()}</small>
 <h1>Bentornata, Barbara.<br><em>${attention()?'C’è una novità in casa.':'La tua casa sta bene.'}</em></h1>
 <p>Ultima visita il 12 dicembre<br>Prossima visita il 19 dicembre</p>
 ${btn('Apri il report fotografico →','report(0)','on')}</section>
 ${n?'<article class="card pending row"><div><small>Abbiamo bisogno di te</small><h3>Ordini da pagare · '+n+'</h3></div>'+btn('Vedi ordini','go(2)')+'</article>':''}
 ${toolsHome()}<div class="dashboard"><div>
 <article class="card"><small>Keep Live · 12 dicembre</small><h3>Come sta la tua casa?</h3>
 ${health()}<div class="row">${btn('Report settimanale','report(0)')}${btn('Report mensile','report(3)')}</div></article>
 <article class="card mint"><small>Fatti coccolare</small><h3>Quando torni a casa?</h3><p>Puoi scegliere subito le coccole e indicare le date più avanti.</p>
 <div class="dates"><label>Arrivo<input id="inDate" type="date" min="${today()}" value="${arrival}" onchange="document.getElementById('outDate').min=this.value"></label>
 <label>Partenza<input id="outDate" type="date" min="${arrival||today()}" value="${arrival?data.leave:''}"></label></div>
 <div id="stayError" role="alert" style="color:#873228;margin-bottom:10px"></div><button type="button" class="primary" onclick="stay()">Salva e scegli le coccole →</button></article></div>
 <div><article class="card"><small>Dicembre 2026</small><h3>Il diario della tua casa</h3>
 ${events.map(([d,title,img],i)=>`<button class="event" onclick="report(${i})"><i class="thumb ${img}"></i><span><small>${d}</small>${title}</span>›</button>`).join('')}</article>
 <article class="card row"><div class="row"><div class="avatar">G</div><div><small>La tua referente</small><h3>Giulia</h3></div></div>${btn('Scrivimi','chat()')}</article></div></div>`
}
function ownerNav(){
 const paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M12 21L3 12C-2 5 7 0 12 7C17 0 26 5 21 12Z','M5 3H19V21L15 19L12 21L9 19L5 21ZM9 8H15M9 12H15','M2 4H5L8 16H19L22 7H6M9 20H10M17 20H18','M3 4H21V17H10L4 21V17H3ZM7 9H17M7 13H14']
 return ['Casa','Coccole','Ordini','Carrello '+count(),'Messaggi'].map((name,i)=>btn('<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[i]+'"/></svg>'+name,i===4?'chat()':'go('+i+')',i===page?'on':'')).join('')
}
let place=0
try{place=localStorage.getItem('pmPlace')==='1'?1:0}catch{}
const places=['Villa Gelsomino · Noto','Casa Zagara · Siracusa']
const placeName=()=>places[place]
const placeKey=()=> 'vivere-plat-demo-1'+(place?'-zagara':'')
const houseEvents=[
 ['12 dic','Visita settimanale','photo','Abbiamo verificato le finestre, aperto le persiane e arieggiato le camere.'],
 ['10 dic','Pulizia degli ambienti','clean','Pulizia di cucina, camere e pavimenti completata.'],
 ['5 dic','Controllo terrazza','terrace','Scarichi liberi e arredi al riparo.'],
 ['30 nov','Report di novembre','photo','Quattro visite. Abbiamo pulito i filtri e sistemato gli arredi esterni.']]
let events=place?houseEvents:villaEvents
function setPlace(){
 document.title='Vivere PM · '+placeName()
 $('footer').firstChild.textContent=placeName()+' · Demo locale. Dati illustrativi e pagamenti simulati. '
 if(role&&!$('header #property'))$('header').insertAdjacentHTML('beforeend',switcher())
 if(!role)$('header #property')?.remove()
}
function switcher(){return `<select id="property" aria-label="Scegli immobile" onchange="changePlace(this.selectedIndex)">${places.map((x,i)=>'<option '+(i===place?'selected':'')+'>'+x+'</option>').join('')}</select>`}
function changePlace(i){
 place=i;events=i?houseEvents:villaEvents
 data=fresh()
 try{localStorage.setItem('pmPlace',i);data=JSON.parse(localStorage.getItem(placeKey()))||data}catch{}
 go(0)
}
function zoom(i,j){
 panel(events[i][1],`<div class="big ${j?'clean':events[i][2]}"></div>${btn('Torna al report','report('+i+')')}`)
 m.classList.add('wide')
}
const attention=()=>!place&&!data.decision
function toolsHome(){
 return `<article class="card toolbox">
 ${attention()?'<div class="notice"><small>Da valutare · 14 dicembre</small><h3>La tenda del terrazzo si blocca</h3><p>Giulia ha richiesto un preventivo per la riparazione.</p>'+btn('Valuta il preventivo','quote()','primary')+'</div>':''}
 <div class="quick">${[['Calendario','calendar()'],['Archivio','archive()'],['Preventivi','quote()'],['Scheda casa','detailsHome()']].map(([x,y])=>btn(x,y)).join('')}</div>
 ${btn('Dai un’occhiata a casa mia →','extra()','on visit')}</article>`
}
function quote(){
 if(place)return panel('Preventivi','Nessun preventivo per questo immobile.')
 panel('Tenda del terrazzo',`<small>Preventivo 01 · 14 dicembre 2026</small><p>Regolazione del braccio e prova di apertura. Materiali e manodopera inclusi.</p><h3>Totale 65,00 €</h3>
 ${data.decision?'<p>'+esc(data.decision)+'</p>'+(data.repair?btn('Vedi ordine','m.close();go(2)'):''):`<p>L’approvazione crea un ordine. Il lavoro potrà partire solo dopo il pagamento.</p>
 ${btn('Approva e vai al pagamento','repair()','primary')}
 <details><summary>Chiedi modifiche</summary><form onsubmit="event.preventDefault();decide('Modifiche richieste · '+this.elements.note.value)"><label>Che cosa vuoi cambiare?<textarea name="note" required maxlength="600"></textarea></label><button>Conferma richiesta</button></form></details>
 <details><summary>Rifiuta preventivo</summary>${btn('Conferma rifiuto',"decide('Rifiutato')")}</details>`}`)
}
function decide(text){data.decision=text;save();render();quote()}
function repair(){
 if(data.decision||place)return
 data.decision='Approvato';data.repair=true
 createService('Riparazione tenda','Data da concordare dopo il pagamento',6500,'')
}
function createService(name,desc,price,date){
 data.orders.unshift({id:data.orders.length+1,items:[{name,desc,price,partner:'',q:1}],date,status:0,done:[]})
 save();m.close();go(2)
}
function extra(){
 panel('Dai un’occhiata a casa mia',`<p>Vuoi un controllo in più tra due visite? Indicaci cosa verificare.</p><form onsubmit="event.preventDefault();createService('Controllo straordinario',this.elements.reason.value,3500,this.elements.day.value)">
 <label>Data desiderata<input type="date" name="day" required min="${today()}"></label>
 <label>Cosa dobbiamo controllare?<textarea required maxlength="600" name="reason" placeholder="Dopo il temporale, controllate le persiane e la terrazza."></textarea></label>
 <p>35,00 € · Prezzo di esempio. La data è da confermare. Il controllo parte solo dopo il pagamento.</p><button class="primary">Crea ordine · 35,00 €</button></form>`)
}
function agenda(){
 const rows=events.map(([d,n],i)=>({date:'2026-'+(i===3?'11':'12')+'-'+d.split(' ')[0].padStart(2,'0'),n,i}))
 for(const date of ['2026-12-19','2026-12-26'])rows.push({date,n:'Visita Keep Live prevista'})
 if(data.arrive)rows.push({date:data.arrive,n:'Il tuo arrivo'})
 if(data.leave)rows.push({date:data.leave,n:'Partenza'})
 for(const o of data.orders)rows.push({date:o.date,n:o.items.map(x=>x.name).join(', ')+' · '+states[o.status],order:true})
 return rows.sort((a,b)=>a.date.localeCompare(b.date))
}
function entry(r){
 const label=(r.date?pretty(r.date):'Da concordare')+' · '+esc(r.n)
 return r.order?btn(label,'m.close();go(2)','event'):r.i!=null?btn(label,'report('+r.i+')','event'):'<p class="line">'+label+'</p>'
}
function calendar(offset=0){
 const d=new Date(2026,11+offset,1),month=d.getMonth(),year=d.getFullYear(),prefix=year+'-'+String(month+1).padStart(2,'0')+'-'
 const rows=agenda().filter(x=>x.date.startsWith(prefix))
 let grid='LMMGVSD'.split('').map(x=>'<small>'+x+'</small>').join('')+'<i></i>'.repeat((d.getDay()+6)%7)
 for(let i=1;i<=new Date(year,month+1,0).getDate();i++){
 const items=rows.filter(x=>+x.date.slice(-2)===i)
 grid+=items.length?btn(i,'dayView('+offset+','+i+')','on'):'<span>'+i+'</span>'
 }
 panel('Calendario',`<div class="row">${btn('‹','calendar('+(offset-1)+')')}<b>${d.toLocaleDateString('it',{month:'long',year:'numeric'})}</b>${btn('›','calendar('+(offset+1)+')')}</div><div class="month">${grid}</div>${rows.map(entry).join('')||'Nessuna attività nel mese.'}`)
}
function dayView(offset,i){
 const date=new Date(2026,11+offset,i).toLocaleDateString('sv-SE')
 panel(pretty(date),agenda().filter(r=>r.date===date).map(entry).join('')+btn('Torna al mese','calendar('+offset+')'))
}
function archive(){
 panel('Archivio',agenda().reverse().filter(x=>x.i!=null||x.order).map(entry).join('')+(!place?btn('Preventivo tenda · '+esc(data.decision||'Da valutare'),'quote()','event'):''))
}
function detailsHome(){
 panel('Scheda casa',`<h3>${placeName()}</h3><p>${place?'Appartamento · 2 camere · 4 posti letto':'Villa · 3 camere · 6 posti letto'}</p><small>Documenti dimostrativi</small><details><summary>Incarico Keep Live</summary>Visite settimanali e riepilogo mensile. Gli interventi extra richiedono approvazione e pagamento.</details><details><summary>Ultimo verbale di visita</summary>${events[0][3]} ${btn('Apri report','report(0)')}</details><h3>Utenze</h3><p>Luce · Attiva · ${place?'3':'6'} kW</p><p>Acqua · Attiva · Lettura del 12 dicembre, ${place?112:264} m³</p>`)
}
function prepareShop(){
 if(data.shopVersion)return
 data.items[1].cat=4
 const add=[
 ['Letti pronti e biancheria','Un letto matrimoniale preparato e due set di asciugamani.',3200,3,7],
 ['Pane al sesamo','Una pagnotta da 500 g.',340,2,8],
 ['Arance di Sicilia','Un sacchetto da 1 kg.',380,2,9],
 ['La dispensa siciliana','Pane al sesamo, caponata e un vasetto di olive per due persone.',2400,1,8],
 ['Fiori freschi','Un mazzo di fiori di stagione in un vaso di casa.',2800,4,6],
 ['Colazione per due','Due cornetti, succo di arancia e biscotti alle mandorle.',1800,4,0]]
 for(const [name,desc,price,cat,pic] of add)data.items.push({name,desc,price,cat,pic,partner:'',live:true})
 data.shopVersion=1;save()
}
function shopIntro(){
 return `<div class="hero boutique"><small>${placeName()}</small><h2>Fatti coccolare</h2><p>Tu scegli cosa trovare al rientro.<br>Al resto pensiamo noi.</p></div>
 ${data.arrive>=today()?'<p class="badge">'+(data.leave?'Soggiorno dal '+pretty(data.arrive)+' al '+pretty(data.leave):'Arrivo il '+pretty(data.arrive))+'</p>':''}
 <p class="shopnote">Prodotti e prezzi di esempio. Scegli la data nel carrello. Prepariamo il tuo ordine dopo il pagamento.</p>`
}
