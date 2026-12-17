(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var INR=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function store(k,v){try{if(v===undefined){return localStorage.getItem(k)}localStorage.setItem(k,v)}catch(e){return null}}

/* ---------- data ---------- */
var PLANTS=[
{id:'monstera',name:'Monstera deliciosa',latin:'Swiss cheese plant',cat:'Foliage',light:'Medium',price:899,water:7,stock:9,note:'Split leaves that grow a hand wider every month.',art:{k:'leaf',n:5,spread:52,len:78,rx:19,ry:28,fill:'#2f7d4a'}},
{id:'fern',name:'Boston fern',latin:'Nephrolepis exaltata',cat:'Foliage',light:'Medium',price:449,water:3,stock:14,note:'Soft arching fronds. Likes a humid corner.',art:{k:'fern',fill:'#3f9a55'}},
{id:'snake',name:'Snake plant',latin:'Dracaena trifasciata',cat:'Foliage',light:'Low',price:549,water:14,stock:3,note:'Nearly unkillable. Forgives a missed fortnight.',art:{k:'snake',fill:'#2c6b45'}},
{id:'pothos',name:'Golden pothos',latin:'Epipremnum aureum',cat:'Foliage',light:'Low',price:299,water:6,stock:22,note:'Trails from shelves and softens a bare corner.',art:{k:'leaf',n:7,spread:70,len:62,rx:13,ry:17,fill:'#5aa84e'}},
{id:'echeveria',name:'Echeveria rosette',latin:'Echeveria elegans',cat:'Succulent',light:'Bright',price:249,water:12,stock:18,note:'A powder-blue rosette that stays tidy in a small pot.',art:{k:'rosette',fill:'#7fb5a6'}},
{id:'jade',name:'Jade plant',latin:'Crassula ovata',cat:'Succulent',light:'Bright',price:349,water:14,stock:4,note:'Thick stems and glossy coins of leaves.',art:{k:'leaf',n:8,spread:62,len:52,rx:13,ry:12,fill:'#3d8a52',sw:5}},
{id:'barrel',name:'Golden barrel cactus',latin:'Echinocactus grusonii',cat:'Succulent',light:'Bright',price:399,water:18,stock:7,note:'Round, ribbed and happy on a sunny sill.',art:{k:'cactus',fill:'#4a9a5c'}},
{id:'tulsi',name:'Holy basil (tulsi)',latin:'Ocimum tenuiflorum',cat:'Herb',light:'Bright',price:129,water:2,stock:30,note:'Fragrant leaves for tea and the daily puja.',art:{k:'leaf',n:7,spread:60,len:60,rx:11,ry:15,fill:'#4fa65a'}},
{id:'mint',name:'Mint',latin:'Mentha spicata',cat:'Herb',light:'Medium',price:99,water:2,stock:26,note:'Fast and fragrant. Keep it in its own pot.',art:{k:'leaf',n:9,spread:66,len:55,rx:10,ry:13,fill:'#62b86b'}},
{id:'curry',name:'Curry leaf plant',latin:'Murraya koenigii',cat:'Herb',light:'Bright',price:249,water:4,stock:11,note:'Pick fresh tadka leaves straight from the stem.',art:{k:'leaf',n:7,spread:48,len:84,rx:8,ry:14,fill:'#2f8444'}},
{id:'orchid',name:'Phalaenopsis orchid',latin:'Moth orchid',cat:'Orchid',light:'Medium',price:1199,water:7,stock:5,note:'Arching sprays that bloom for weeks.',art:{k:'orchid',fill:'#f1dbe9'}},
{id:'tomato',name:'Cherry tomato seedling',latin:'Solanum lycopersicum',cat:'Vegetable',light:'Bright',price:79,water:2,stock:40,note:'Ready to pot up. Fruit in about ten weeks.',art:{k:'leaf',n:6,spread:55,len:66,rx:11,ry:13,fill:'#5b9e4d'}}
];
var CATS=['All','Foliage','Succulent','Herb','Orchid','Vegetable'];
var byId={};PLANTS.forEach(function(p){byId[p.id]=p});

/* ---------- plant illustrations ---------- */
var STEM='#3a6b45';
function leaves(o){
  var bx=100,by=148,s='',n=o.n,i,t,a,L;
  for(i=0;i<n;i++){
    t=n===1?0.5:i/(n-1);a=-o.spread+2*o.spread*t;L=o.len*(1-0.3*Math.abs(t-0.5)*2);
    s+='<g transform="translate('+bx+' '+by+') rotate('+a.toFixed(1)+')"><line x1="0" y1="0" x2="0" y2="'+(-L)+'" stroke="'+STEM+'" stroke-width="'+(o.sw||2.5)+'" stroke-linecap="round"/><ellipse cx="0" cy="'+(-L-o.ry*0.5)+'" rx="'+o.rx+'" ry="'+o.ry+'" fill="'+o.fill+'"/><line x1="0" y1="'+(-L+o.ry*0.4)+'" x2="0" y2="'+(-L-o.ry*1.4)+'" stroke="rgba(255,255,255,.4)" stroke-width="1.4"/></g>';
  }
  return s;
}
function fern(o){
  var angs=[-72,-48,-24,0,24,48,72],s='',j,k;
  angs.forEach(function(a){
    s+='<g transform="translate(100 148) rotate('+a+')"><line x1="0" y1="0" x2="0" y2="-82" stroke="'+STEM+'" stroke-width="2" stroke-linecap="round"/>';
    for(k=1;k<=9;k++){
      var y=-k*8.5,rx=(11*(1-k/11)).toFixed(1);
      s+='<ellipse cx="'+(-rx*0.75)+'" cy="'+y+'" rx="'+rx+'" ry="2.8" transform="rotate(-30 '+(-rx*0.75)+' '+y+')" fill="'+o.fill+'"/><ellipse cx="'+(rx*0.75)+'" cy="'+y+'" rx="'+rx+'" ry="2.8" transform="rotate(30 '+(rx*0.75)+' '+y+')" fill="'+o.fill+'"/>';
    }
    s+='</g>';
  });
  return s;
}
function snake(o){
  var bl=[[-28,92,-6],[-12,124,-3],[6,142,3],[24,108,7],[-2,78,-9]],s='';
  bl.forEach(function(b,i){
    var x=100+b[0],t=b[2],top=150-b[1];
    s+='<path d="M'+(x-10)+',150 Q'+(x-13+t)+','+(150-b[1]*0.55)+' '+(x+t)+','+top+' Q'+(x+13+t)+','+(150-b[1]*0.55)+' '+(x+10)+',150Z" fill="'+(i%2?o.fill:'#357a50')+'" stroke="#d8c35a" stroke-width="2" stroke-linejoin="round"/>';
  });
  return s;
}
function rosette(o){
  var layers=[[9,1,0,'#6aa597'],[7,.72,20,o.fill],[5,.46,40,'#a6d0c4']],s='';
  layers.forEach(function(l){
    for(var i=0;i<l[0];i++){
      s+='<g transform="translate(100 124) scale(1 .66) rotate('+(i*360/l[0]+l[2])+')"><ellipse cx="0" cy="'+(-26*l[1])+'" rx="'+(13*l[1])+'" ry="'+(30*l[1])+'" fill="'+l[3]+'" stroke="rgba(0,0,0,.12)" stroke-width="1"/></g>';
    }
  });
  return s;
}
function cactus(o){
  var s='<ellipse cx="100" cy="108" rx="37" ry="42" fill="'+o.fill+'"/>',k;
  for(k=-30;k<=30;k+=10){s+='<path d="M100 66 Q'+(100+k*1.55)+' 108 100 150" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="1.6"/>';}
  for(k=-30;k<=30;k+=10){for(var y=80;y<=140;y+=20){var x=100+k*1.15*(1-Math.abs(y-108)/110);s+='<path d="M'+x.toFixed(1)+' '+y+' l-3 -4 M'+x.toFixed(1)+' '+y+' l3 -4" stroke="#e9d27a" stroke-width="1.4" stroke-linecap="round"/>';}}
  s+='<circle cx="100" cy="66" r="8" fill="#ef9ab0"/><circle cx="100" cy="66" r="3.4" fill="#f6d36a"/>';
  return s;
}
function flower(x,y,sc,fill){
  var s='<g transform="translate('+x+' '+y+') scale('+sc+')">';
  for(var i=0;i<5;i++){s+='<ellipse cx="0" cy="-9" rx="7" ry="10" fill="'+fill+'" stroke="rgba(150,60,110,.25)" stroke-width=".8" transform="rotate('+(i*72)+')"/>';}
  return s+'<circle r="3.4" fill="#e7b73a"/></g>';
}
function orchid(o){
  var s='<ellipse cx="-30" cy="-8" rx="36" ry="11" transform="translate(100 148) rotate(-16)" fill="#2f7d4a"/><ellipse cx="30" cy="-8" rx="36" ry="11" transform="translate(100 148) rotate(16)" fill="#3a8f55"/>';
  s+='<path d="M100 148 Q102 86 130 52" fill="none" stroke="'+STEM+'" stroke-width="3" stroke-linecap="round"/>';
  [[104,108,.8],[109,88,.9],[119,68,1],[133,54,.85]].forEach(function(f){s+=flower(f[0],f[1],f[2],o.fill)});
  return s;
}
function plantInner(a){
  var body=a.k==='leaf'?leaves(a):a.k==='fern'?fern(a):a.k==='snake'?snake(a):a.k==='rosette'?rosette(a):a.k==='cactus'?cactus(a):orchid(a);
  return body+'<path d="M62 150H138L130 190Q129 194 124 194H76Q71 194 70 190Z" style="fill:var(--pot)"/><rect x="57" y="143" width="86" height="13" rx="3" style="fill:var(--pot-rim)"/>';
}
function plantSVG(p,label){return '<svg viewBox="0 0 200 200" role="img" aria-label="'+esc(label||p.name)+'">'+plantInner(p.art)+'</svg>'}

/* hero glasshouse */
(function(){
  var s='<svg class="house" viewBox="0 0 520 380" role="img" aria-label="Illustration of a glasshouse with three potted plants inside">';
  s+='<circle class="sun" cx="450" cy="62" r="26"/>';
  s+='<polygon class="gl-fill" points="60,150 260,40 460,150" opacity=".75"/><rect class="gl-fill" x="60" y="150" width="400" height="190" opacity=".6"/>';
  var i;
  for(i=110;i<=410;i+=50){s+='<line class="gl-thin" x1="'+i+'" y1="'+(i<260?150-(i-60)*0.55:150-(460-i)*0.55)+'" x2="'+i+'" y2="340"/>';}
  s+='<line class="gl-thin" x1="60" y1="245" x2="460" y2="245"/>';
  s+='<line class="gl-thin" x1="260" y1="40" x2="160" y2="150"/><line class="gl-thin" x1="260" y1="40" x2="360" y2="150"/><line class="gl-thin" x1="260" y1="40" x2="260" y2="150"/>';
  s+='<rect class="gl-line" x="60" y="150" width="400" height="190"/><polyline class="gl-line" points="60,150 260,40 460,150"/><line class="gl-line" x1="60" y1="150" x2="460" y2="150"/>';
  s+='<svg x="82" y="222" width="130" height="130" viewBox="0 0 200 200">'+plantInner(byId.monstera.art)+'</svg>';
  s+='<svg x="200" y="232" width="120" height="120" viewBox="0 0 200 200">'+plantInner(byId.snake.art)+'</svg>';
  s+='<svg x="310" y="222" width="130" height="130" viewBox="0 0 200 200">'+plantInner(byId.fern.art)+'</svg>';
  s+='<rect class="ground" x="20" y="338" width="480" height="12" rx="6"/></svg>';
  $('#heroHouse').innerHTML=s;
})();

/* ---------- toast ---------- */
var toastT;
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('show')},2200)}

/* ---------- cart ---------- */
var cart={};
try{var saved=JSON.parse(store('cp-cart')||'{}');Object.keys(saved).forEach(function(k){if(byId[k]&&saved[k]>0)cart[k]=Math.min(saved[k],byId[k].stock)})}catch(e){}
function saveCart(){store('cp-cart',JSON.stringify(cart))}
function cartCount(){return Object.keys(cart).reduce(function(a,k){return a+cart[k]},0)}
function subtotal(){return Object.keys(cart).reduce(function(a,k){return a+cart[k]*byId[k].price},0)}
function addToCart(id){
  var p=byId[id],q=cart[id]||0;
  if(q>=p.stock){toast('Only '+p.stock+' of '+p.name+' in stock');return}
  cart[id]=q+1;saveCart();renderCart();toast(p.name+' added to cart');
}
function renderCart(){
  var ids=Object.keys(cart),body=$('#cartBody');
  $('#cartCount').textContent=cartCount();
  if(!ids.length){
    body.innerHTML='<div class="empty">Your cart is empty. Add a plant from the catalog and it will show up here.</div>';
  }else{
    body.innerHTML=ids.map(function(id){var p=byId[id];return '<div class="line-item"><div class="th">'+plantSVG(p)+'</div><div><b>'+esc(p.name)+'</b><div class="qty"><button type="button" data-act="dec" data-id="'+id+'" aria-label="Fewer '+esc(p.name)+'">−</button><span>'+cart[id]+'</span><button type="button" data-act="inc" data-id="'+id+'" aria-label="More '+esc(p.name)+'">+</button></div> <button type="button" class="rm" data-act="rm" data-id="'+id+'">Remove</button></div><div class="mono">'+INR.format(p.price*cart[id])+'</div></div>'}).join('');
  }
  var sub=subtotal(),del=$('input[name=ful]:checked').value==='delivery',ship=del&&sub>0&&sub<999?80:0;
  $('#sSub').textContent=INR.format(sub);
  $('#shipLbl').textContent=del?(sub>=999?'Delivery (free above ₹999)':'Delivery'):'Pickup';
  $('#sShip').textContent=INR.format(ship);
  $('#sTot').textContent=INR.format(sub+ship);
  $('#placeBtn').disabled=!ids.length;
}
$('#cartBody').addEventListener('click',function(e){
  var b=e.target.closest('[data-act]');if(!b)return;
  var id=b.dataset.id,act=b.dataset.act;
  if(act==='inc'){if(cart[id]<byId[id].stock)cart[id]++;else toast('That is all we have in stock')}
  if(act==='dec'){cart[id]--;if(cart[id]<=0)delete cart[id]}
  if(act==='rm')delete cart[id];
  saveCart();renderCart();
});
var lastFocus=null;
function openCart(){lastFocus=document.activeElement;$('#drawer').classList.add('open');$('#scrim').classList.add('open');$('#drawer').setAttribute('aria-hidden','false');setTimeout(function(){$('#closeCart').focus()},60)}
function closeCart(){$('#drawer').classList.remove('open');$('#scrim').classList.remove('open');$('#drawer').setAttribute('aria-hidden','true');if(lastFocus)lastFocus.focus()}
$('#cartBtn').addEventListener('click',openCart);
$('#closeCart').addEventListener('click',closeCart);
$('#scrim').addEventListener('click',closeCart);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&$('#drawer').classList.contains('open'))closeCart()});
$$('input[name=ful]').forEach(function(r){r.addEventListener('change',renderCart)});
$('#checkout').addEventListener('submit',function(e){
  e.preventDefault();
  var n=$('#oName').value.trim(),ph=$('#oPhone').value.replace(/\D/g,'');
  var err=!n?'Enter your name so we can label the order.':ph.length<10?'Enter a phone number with at least 10 digits.':'';
  $('#oErr').textContent=err;if(err)return;
  var no='CP-'+(1000+Math.floor(Math.random()*9000));
  cart={};saveCart();renderCart();
  $('#cartBody').innerHTML='<div class="ok"><b>Order request '+no+' recorded.</b><p style="margin-top:.4rem">Thanks, '+esc(n)+'. This is a sample site, so nothing was charged or sent to a real shop.</p></div>';
  $('#oName').value='';$('#oPhone').value='';
});

/* ---------- catalog ---------- */
var F={q:'',cat:'All',light:'',sort:'feat'};
function renderChips(){
  $('#chips').innerHTML=CATS.map(function(c){return '<button type="button" class="chip" data-c="'+c+'" aria-pressed="'+(F.cat===c)+'">'+c+'</button>'}).join('');
}
function renderGrid(){
  var q=F.q.toLowerCase().trim();
  var list=PLANTS.filter(function(p){
    return (F.cat==='All'||p.cat===F.cat)&&(!F.light||p.light===F.light)&&(!q||(p.name+' '+p.latin+' '+p.cat+' '+p.note).toLowerCase().indexOf(q)>-1);
  });
  if(F.sort==='pa')list.sort(function(a,b){return a.price-b.price});
  if(F.sort==='pd')list.sort(function(a,b){return b.price-a.price});
  if(F.sort==='nm')list.sort(function(a,b){return a.name.localeCompare(b.name)});
  $('#count').textContent=list.length+(list.length===1?' plant':' plants')+' shown';
  if(!list.length){$('#grid').innerHTML='<div class="empty" style="grid-column:1/-1">No plant matches that search. Clear a filter or try another word.</div>';return}
  $('#grid').innerHTML=list.map(function(p){
    return '<article class="card"><div class="art">'+plantSVG(p)+'<span class="tag'+(p.light==='Bright'?' sun':'')+'">'+p.light+' light</span>'+(p.stock<=4?'<span class="tag low">Only '+p.stock+' left</span>':'')+'</div><div class="body"><h3>'+esc(p.name)+'</h3><p class="latin">'+esc(p.latin)+'</p><p class="note">'+esc(p.note)+'</p><div class="foot"><div><div class="price">'+INR.format(p.price)+'</div><div class="water">Water every ~'+p.water+' days</div></div><button type="button" class="btn sm primary" data-add="'+p.id+'">Add to cart</button></div></div></article>';
  }).join('');
}
$('#chips').addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;F.cat=b.dataset.c;renderChips();renderGrid()});
$('#grid').addEventListener('click',function(e){var b=e.target.closest('[data-add]');if(b)addToCart(b.dataset.add)});
$('#q').addEventListener('input',function(e){F.q=e.target.value;renderGrid()});
$('#lightSel').addEventListener('change',function(e){F.light=e.target.value;renderGrid()});
$('#sortSel').addEventListener('change',function(e){F.sort=e.target.value;renderGrid()});

/* ---------- climate simulation ---------- */
var ZONES=[
{id:'tropical',name:'Tropical house',sub:'Monstera, ferns, orchids',t:[25,30],h:[70,90],s:[50,75],base:{t:28,h:79,s:62}},
{id:'succulent',name:'Succulent bay',sub:'Cacti, jade, echeveria',t:[22,33],h:[30,50],s:[15,35],base:{t:28.5,h:40,s:26}},
{id:'nursery',name:'Seedling nursery',sub:'Herbs and vegetable starts',t:[24,29],h:[60,80],s:[60,80],base:{t:26.5,h:69,s:70}}
];
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function stepZone(z){
  var st=z.st,diur=Math.sin(Date.now()/60000)*0.5;
  var tt=z.base.t+diur-(st.vent?2.6:0)-(st.shade?1.6:0);
  st.t+=(tt-st.t)*0.18+(Math.random()-0.5)*0.25;
  var ht=z.base.h+(st.mist?10:0)-(st.vent?5:0)+(st.shade?3:0);
  st.h=clamp(st.h+(ht-st.h)*0.15+(Math.random()-0.5)*0.8,10,99);
  st.s=clamp(st.s-0.03+(st.mist?0.05:0)+(Math.random()-0.5)*0.1,5,98);
  st.hist.push(st.t);if(st.hist.length>30)st.hist.shift();
}
ZONES.forEach(function(z){z.st={t:z.base.t,h:z.base.h,s:z.base.s,hist:[],vent:false,mist:false,shade:false};for(var i=0;i<30;i++)stepZone(z)});
function grade(v,r){var m=(r[1]-r[0])*0.1;if(v<r[0]||v>r[1])return 2;if(v<r[0]+m||v>r[1]-m)return 1;return 0}
var SLBL=['In range','Watch','Out of range'];
function buildZones(){
  $('#zones').innerHTML=ZONES.map(function(z){
    return '<article class="zone" data-z="'+z.id+'"><div class="zone-top"><div><h3>'+z.name+'</h3><p class="sub">'+z.sub+'</p></div><span class="pill" data-o>--</span></div>'+
    '<div class="metrics">'+
    '<div class="metric" data-m="t"><div class="k">Temperature</div><div class="v mono" data-v>--</div><div class="r">target '+z.t[0]+'–'+z.t[1]+'°C</div></div>'+
    '<div class="metric" data-m="h"><div class="k">Humidity</div><div class="v mono" data-v>--</div><div class="r">target '+z.h[0]+'–'+z.h[1]+'%</div></div>'+
    '<div class="metric" data-m="s"><div class="k">Soil moisture</div><div class="v mono" data-v>--</div><div class="r">target '+z.s[0]+'–'+z.s[1]+'%</div></div></div>'+
    '<div><svg class="spark" viewBox="0 0 160 44" preserveAspectRatio="none" role="img" aria-label="Temperature over the last 45 seconds for '+z.name+'"><rect class="band-r" x="0" width="160" data-band/><polyline class="ln" points="" data-ln/><circle class="end" r="3.2" data-end/></svg><div class="spark-cap"><span>Temperature, last 45 s</span><span>band = target</span></div></div>'+
    '<div class="ctrls"><button type="button" class="tog" data-t="vent" aria-pressed="false">Vents open</button><button type="button" class="tog" data-t="mist" aria-pressed="false">Misting</button><button type="button" class="tog" data-t="shade" aria-pressed="false">Shade cloth</button><button type="button" class="tog" data-t="irr" aria-pressed="false">Irrigate now</button></div></article>';
  }).join('');
}
function paintZones(){
  ZONES.forEach(function(z){
    var el=$('[data-z="'+z.id+'"]'),st=z.st,worst=0;
    [['t',st.t,z.t,'°C',1],['h',st.h,z.h,'%',0],['s',st.s,z.s,'%',0]].forEach(function(m){
      var g=grade(m[1],m[2]);worst=Math.max(worst,g);
      var box=$('[data-m="'+m[0]+'"]',el);box.dataset.s=g;
      $('[data-v]',box).textContent=m[1].toFixed(m[4])+m[3];
    });
    var pill=$('[data-o]',el);pill.dataset.s=worst;pill.textContent=SLBL[worst];
    var lo=z.t[0]-3,hi=z.t[1]+3,H=44,W=160;
    function Y(v){return clamp(H-(v-lo)/(hi-lo)*H,2,H-2)}
    var yh=Y(z.t[1]),yl=Y(z.t[0]);
    var band=$('[data-band]',el);band.setAttribute('y',yh.toFixed(1));band.setAttribute('height',(yl-yh).toFixed(1));
    var pts=st.hist.map(function(v,i){return (i/29*W).toFixed(1)+','+Y(v).toFixed(1)}).join(' ');
    $('[data-ln]',el).setAttribute('points',pts);
    var last=st.hist.length-1;
    $('[data-end]',el).setAttribute('cx',(last/29*W).toFixed(1));$('[data-end]',el).setAttribute('cy',Y(st.hist[last]).toFixed(1));
  });
  var t=ZONES[0].st;
  $('#heroT').textContent=t.t.toFixed(1)+'°C';$('#heroH').textContent=t.h.toFixed(0)+'%';$('#heroS').textContent=t.s.toFixed(0)+'%';
}
buildZones();paintZones();
$('#zones').addEventListener('click',function(e){
  var b=e.target.closest('.tog');if(!b)return;
  var z=ZONES.filter(function(x){return x.id===b.closest('.zone').dataset.z})[0],k=b.dataset.t;
  if(k==='irr'){z.st.s=clamp(z.st.s+15,0,98);toast('Irrigation ran in the '+z.name.toLowerCase());paintZones();return}
  z.st[k]=!z.st[k];b.setAttribute('aria-pressed',String(z.st[k]));
});
setInterval(function(){if(document.hidden)return;ZONES.forEach(stepZone);paintZones()},1500);

/* ---------- care planner ---------- */
var P={pot:1,lit:1,sea:'winter'};
(function(){
  $('#pPlant').innerHTML=PLANTS.map(function(p){return '<option value="'+p.id+'">'+esc(p.name)+'</option>'}).join('');
  var m=new Date().getMonth();
  P.sea=(m>=2&&m<=5)?'summer':(m>=6&&m<=8)?'monsoon':'winter';
  $$('#segSea button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.v===P.sea))});
})();
var SEA={summer:0.75,monsoon:1.25,winter:1.35};
function plan(){
  var p=byId[$('#pPlant').value],iv=Math.max(1,Math.round(p.water*P.pot*P.lit*SEA[P.sea]));
  var dry=(p.cat==='Succulent'||p.cat==='Orchid');
  var ml=Math.round((P.pot===0.7?120:P.pot===1?300:600)*(p.cat==='Succulent'?0.5:1)/10)*10;
  var feed=Math.round((P.sea==='winter'?8:4)*(dry?1.5:1));
  $('#rName').textContent=p.name+' · '+p.cat;
  $('#rEvery').innerHTML=iv===1?'Water <small>every day</small>':'Water every '+iv+' <small>days</small>';
  $('#rMl').textContent=ml+' ml';$('#rFeed').textContent=feed+' weeks';
  $('#rNext').textContent='Today';
  var today=new Date();today.setHours(0,0,0,0);
  var pad=(today.getDay()+6)%7,html=['M','T','W','T','F','S','S'].map(function(d){return '<div class="dow">'+d+'</div>'}).join('');
  for(var i=0;i<pad;i++)html+='<div class="d pad"></div>';
  var nextDates=[];
  for(var d=0;d<28;d++){
    var dt=new Date(today);dt.setDate(today.getDate()+d);
    var w=d%iv===0;if(w&&nextDates.length<2)nextDates.push(dt);
    html+='<div class="d'+(w?' w':'')+(d===0?' t':'')+'" title="'+dt.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})+(w?', water':'')+'">'+dt.getDate()+'</div>';
  }
  $('#cal').innerHTML=html;
  var tip=p.cat==='Succulent'?'Let the soil dry out fully between drinks, and skip a watering if the pot still feels cool.':p.cat==='Herb'?'Pinch the top leaves often to keep it bushy. Water when the top centimetre of soil feels dry.':p.cat==='Orchid'?'Water at the roots and let it drain. Never leave the pot standing in water.':'Check with a finger first. If the top two centimetres are still damp, wait another day.';
  if(P.sea==='winter')tip+=' Growth slows in cooler months, so the interval is longer.';
  if(P.sea==='monsoon')tip+=' High humidity slows drying, so the interval is longer.';
  if(P.sea==='summer')tip+=' Hot weather dries pots faster, so the interval is shorter.';
  $('#rTip').textContent=tip;
}
$('#pPlant').addEventListener('change',plan);
[['segPot','pot'],['segLit','lit'],['segSea','sea']].forEach(function(x){
  $('#'+x[0]).addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    $$('button',this).forEach(function(o){o.setAttribute('aria-pressed',String(o===b))});
    P[x[1]]=x[1]==='sea'?b.dataset.v:parseFloat(b.dataset.v);plan();
  });
});
plan();

/* ---------- workshops ---------- */
(function(){
  var W=[{t:'Terrarium building',d:'Build a closed glass garden to take home. Materials included.',f:1200,sp:8,h:'10:00'},{t:'Repotting clinic',d:'Bring one struggling plant. We will repot it with you.',f:600,sp:6,h:'12:30'},{t:'Kitchen herb garden',d:'Set up a windowsill planter with four herbs.',f:800,sp:10,h:'15:00'}];
  var now=new Date();now.setHours(0,0,0,0);
  var sat=new Date(now);sat.setDate(now.getDate()+((6-now.getDay()+7)%7||7));
  W.forEach(function(w,i){var d=new Date(sat);d.setDate(sat.getDate()+i*7);w.date=d});
  function render(){
    $('#ws').innerHTML=W.map(function(w,i){
      return '<div class="ws-item"><div class="ws-date"><span>'+w.date.toLocaleDateString('en-IN',{month:'short'})+'</span><b>'+w.date.getDate()+'</b></div><div><h3>'+w.t+'</h3><p>'+w.d+'</p></div><div class="go"><span class="mono">'+w.h+' · '+INR.format(w.f)+'</span><span>'+(w.sp>0?w.sp+' seats left':'Full')+'</span><button type="button" class="btn sm" data-r="'+i+'"'+(w.sp<=0||w.res?' disabled':'')+'>'+(w.res?'Reserved':w.sp>0?'Reserve a seat':'Full')+'</button></div></div>';
    }).join('');
  }
  $('#ws').addEventListener('click',function(e){var b=e.target.closest('[data-r]');if(!b)return;var w=W[+b.dataset.r];if(w.sp>0&&!w.res){w.sp--;w.res=true;render();toast('Seat reserved for '+w.t+'. Pay at the desk.')}});
  render();
})();

/* ---------- contact ---------- */
$('#contactForm').addEventListener('submit',function(e){
  e.preventDefault();
  var n=$('#cName').value.trim(),m=$('#cMail').value.trim(),g=$('#cMsg').value.trim();
  var en=n?'':'Enter your name.',em=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)?'':'Enter an email like name@example.com.',eg=g.length>=10?'':'Write at least a short sentence so we can help.';
  $('#eName').textContent=en;$('#eMail').textContent=em;$('#eMsg').textContent=eg;
  var ok=$('#cOk');
  if(en||em||eg){ok.hidden=true;return}
  ok.hidden=false;ok.textContent='Thanks, '+n+'. Your message is recorded on this sample page only. Nothing has been sent.';
  e.target.reset();
});

/* ---------- theme ---------- */
(function(){
  var t=store('cp-theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t);
  $('#themeBtn').addEventListener('click',function(){
    var cur=document.documentElement.getAttribute('data-theme');
    if(!cur)cur=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
    var nx=cur==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',nx);store('cp-theme',nx);
  });
})();

$('#year').textContent=new Date().getFullYear();
renderChips();renderGrid();renderCart();
})();
