/* Sozlamalar (raqamlar, manzil) config.js faylida */
/* ============ TARJIMALAR (UZ / RU / KG) ============ */
const T = {
  uz:{nav1:'Namunalar',nav2:'Aloqa',h1:'Metalldan naqsh, lazer aniqligida',sub:'Po‘lat, alyuminiy va misdan gullar, panjaralar va dekor buyumlarni buyurtma asosida kesib beramiz.',cta:'Buyurtma berish',c1:'Aniqlik 0,1 mm',c2:'Po‘lat, alyuminiy, mis',c3:'Buyurtma asosida',gt:'Lazerda kesilgan gullar',gh:'Barmoq yoki sichqoncha bilan aylantirib ko‘ring.',sub2:'Po‘lat, 2 mm',ct:'Biz bilan bog‘laning',ch:'Chizmangizni yuboring, narxni shu kuni aytamiz.',call:'Qo‘ng‘iroq',adrT:'Manzil',map:'Xaritada ochish',rights:'Barcha huquqlar himoyalangan.'},
  ru:{nav1:'Работы',nav2:'Контакты',h1:'Узоры из металла с точностью лазера',sub:'Вырезаем на заказ цветы, решётки и декор из стали, алюминия и меди.',cta:'Заказать',c1:'Точность 0,1 мм',c2:'Сталь, алюминий, медь',c3:'Под заказ',gt:'Цветы, вырезанные лазером',gh:'Покрутите пальцем или мышью.',sub2:'Сталь, 2 мм',ct:'Свяжитесь с нами',ch:'Пришлите чертёж, и в тот же день назовём цену.',call:'Позвонить',adrT:'Адрес',map:'Открыть на карте',rights:'Все права защищены.'},
  kg:{nav1:'Иштер',nav2:'Байланыш',h1:'Металлдан оюм, лазердин тактыгы менен',sub:'Болоттон, алюминийден жана жезден гүлдөрдү, тосмолорду жана декор буюмдарын заказ боюнча кесип беребиз.',cta:'Заказ берүү',c1:'Тактык 0,1 мм',c2:'Болот, алюминий, жез',c3:'Заказ боюнча',gt:'Лазер менен кесилген гүлдөр',gh:'Манжа же чычкан менен бурап көрүңүз.',sub2:'Болот, 2 мм',ct:'Биз менен байланышыңыз',ch:'Чийменизди жөнөтүңүз, баасын ошол эле күнү айтабыз.',call:'Чалуу',adrT:'Дарек',map:'Картадан ачуу',rights:'Бардык укуктар корголгон.'}
};
Object.assign(T.uz,{nav0:'Xizmatlar',ot:'Sizga nima kerak?',oh:'Kerakli turni tanlang, narxini tez aytamiz.',oc:'Narx so‘rash',ht:'Buyurtma qanday o‘tadi',s1:'Yozing',d1:'Fikr, rasm yoki o‘lchamni WhatsApp orqali yuboring.',s2:'Chizma va narx',d2:'Chizmani tayyorlab, narxni aytamiz.',s3:'Lazerda kesamiz',d3:'Stanokda aniq kesib beramiz.',s4:'Tayyor',d4:'Buyum tayyor bo‘lgach, sizga xabar beramiz.',bt:'Buyurtmani shu yerda tuzing',bh:'Tanlang va tayyor xabarni WhatsApp orqali yuboring.',lp:'Nima kerak?',lm:'Metall',ls:'O‘lcham',ph:'masalan, 2 m x 1,5 m',send:'WhatsApp orqali yuborish',msg:'Assalomu alaykum! Menga «{p}» kerak. Metall: {m}. O‘lcham: {s}.',ft:'Ko‘p beriladigan savollar',q1:'Narx qanday hisoblanadi?',a1:'Metall turi, qalinligi va kesish uzunligiga qarab. Aniq narxni chizmani ko‘rgach aytamiz.',q2:'Chizmam yo‘q, nima qilaman?',a2:'Rasm yoki o‘lchamni yuboring, chizmani biz tayyorlaymiz.',q3:'Qaysi metalldan kesasiz?',a3:'Po‘lat, alyuminiy va mis. Boshqa metall kerak bo‘lsa, yozib so‘rang.'});
Object.assign(T.ru,{nav0:'Услуги',ot:'Что вам нужно?',oh:'Выберите нужное, быстро назовём цену.',oc:'Узнать цену',ht:'Как проходит заказ',s1:'Напишите',d1:'Отправьте идею, фото или размеры в WhatsApp.',s2:'Чертёж и цена',d2:'Подготовим чертёж и назовём цену.',s3:'Режем лазером',d3:'Точно вырезаем на станке.',s4:'Готово',d4:'Сообщим, когда изделие будет готово.',bt:'Составьте заказ здесь',bh:'Выберите и отправьте готовое сообщение в WhatsApp.',lp:'Что нужно?',lm:'Металл',ls:'Размер',ph:'например, 2 м x 1,5 м',send:'Отправить в WhatsApp',msg:'Здравствуйте! Мне нужно: «{p}». Металл: {m}. Размер: {s}.',ft:'Частые вопросы',q1:'Как считается цена?',a1:'Зависит от вида и толщины металла и длины реза. Точную цену назовём после просмотра чертежа.',q2:'У меня нет чертежа, что делать?',a2:'Пришлите фото или размеры, чертёж подготовим сами.',q3:'Из какого металла режете?',a3:'Сталь, алюминий и медь. Нужен другой металл — напишите, уточним.'});
Object.assign(T.kg,{nav0:'Кызматтар',ot:'Сизге эмне керек?',oh:'Керектүүсүн тандаңыз, баасын тез айтабыз.',oc:'Баасын суроо',ht:'Заказ кандай өтөт',s1:'Жазыңыз',d1:'Идеяны, сүрөттү же өлчөмдү WhatsApp аркылуу жөнөтүңүз.',s2:'Чийме жана баа',d2:'Чийме даярдап, баасын айтабыз.',s3:'Лазер менен кесебиз',d3:'Станокто так кесип беребиз.',s4:'Даяр',d4:'Буюм даяр болгондо, сизге кабарлайбыз.',bt:'Заказды ушул жерден түзүңүз',bh:'Тандап, даяр билдирүүнү WhatsApp аркылуу жөнөтүңүз.',lp:'Эмне керек?',lm:'Металл',ls:'Өлчөм',ph:'мисалы, 2 м x 1,5 м',send:'WhatsApp аркылуу жөнөтүү',msg:'Саламатсызбы! Мага «{p}» керек. Металл: {m}. Өлчөм: {s}.',ft:'Көп берилүүчү суроолор',q1:'Баасы кантип эсептелет?',a1:'Металлдын түрүнө, калыңдыгына жана кесүү узундугуна жараша. Так баасын чийменди көргөндөн кийин айтабыз.',q2:'Чиймем жок, эмне кылам?',a2:'Сүрөттү же өлчөмдү жөнөтүңүз, чийменди өзүбүз даярдайбыз.',q3:'Кайсы металлдан кесесиз?',a3:'Болот, алюминий жана жез. Башка металл керек болсо, жазыңыз, тактайбыз.'});
/* gul nomlari */
const N=[{uz:'Atirgul',ru:'Роза',kg:'Роза'},{uz:'Romashka',ru:'Ромашка',kg:'Ромашка'},{uz:'Lotus',ru:'Лотос',kg:'Лотос'},{uz:'Kungaboqar',ru:'Подсолнух',kg:'Күн карама'},{uz:'Ko‘knori',ru:'Мак',kg:'Көкнөк'},{uz:'Sakura',ru:'Сакура',kg:'Сакура'}];

/* ============ GULLAR: lazer chizmasi (kontur + teshiklar) ============ */
const TAU=Math.PI*2,C=Math.cos,S=Math.sin,A=Math.abs,PW=Math.pow,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const D=p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')+'Z';
const ring=f=>D(Array.from({length:180},(_,k)=>{const a=k/180*TAU,r=100*f(a);return[r*C(a),r*S(a)]}));
const dot=(x,y,r)=>D(Array.from({length:14},(_,k)=>{const a=k/14*TAU;return[x+r*C(a),y+r*S(a)]}));
const dots=(n,d,r,o=0)=>Array.from({length:n},(_,k)=>{const a=o+k/n*TAU;return dot(d*C(a),d*S(a),r)}).join('');
const pet=(n,d,rx,ry,o=0)=>Array.from({length:n},(_,k)=>{const a=o+k/n*TAU;return D(Array.from({length:24},(_,j)=>{const u=j/24*TAU,x=rx*C(u),y=ry*S(u)*(1+.5*C(u))/1.5;return[d*C(a)+x*C(a)-y*S(a),d*S(a)+x*S(a)+y*C(a)]}))}).join('');
const seeds=Array.from({length:70},(_,k)=>{const a=k*2.39996,r=6*Math.sqrt(k+1);return dot(r*C(a),r*S(a),2.4)}).join('');
const F=[
 ring(a=>.72+.28*C(5*a))+pet(5,50,27,15)+dot(0,0,11)+dots(5,26,4,TAU/10),
 ring(a=>.5+.5*PW(A(C(6*a)),3))+pet(12,72,16,2.8)+dot(0,0,28)+dot(0,0,17),
 ring(a=>1-.55*A(S(4*a)))+pet(8,52,30,8)+dots(8,24,5,TAU/16)+dot(0,0,8),
 ring(a=>.84+.16*C(16*a))+pet(16,84,8,3)+seeds,
 ring(a=>.55+.45*PW(A(C(2*a)),.5))+pet(4,48,36,27)+dot(0,0,8)+dots(4,28,3,TAU/8),
 ring(a=>.55+.45*PW(A(C(2.5*a)),.6)-.12*Math.exp(-PW((1-C(5*a))*8,2)))+pet(5,50,28,5)+dot(0,0,9)+dots(5,24,3,TAU/10)
];
$('#defs').innerHTML=F.map((d,i)=>`<path id="f${i}" fill-rule="evenodd" d="${d}"/>`).join('');

/* 3D qism: 10 qatlam ustma-ust */
const piece=(i,delay)=>`<div class="piece" style="animation-delay:-${delay}s">`+Array.from({length:10},(_,k)=>`<svg viewBox="-108 -108 216 216" style="--i:${k}"><use href="#f${i}"/></svg>`).join('')+'</div>';
$('#grid').innerHTML=F.map((_,i)=>`<article class="cell"><div class="stage" data-f="${i}"><div class="tilt"></div></div><h3 data-n="${i}"></h3><p data-i="sub2"></p></article>`).join('');
$$('.stage').forEach((st,k)=>{
  const t=st.firstChild;t.innerHTML=piece(+st.dataset.f,k*1.4);
  st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`rotateY(${x*60}deg) rotateX(${-y*45}deg)`});
  st.addEventListener('pointerleave',()=>t.style.transform='');
});

/* ============ KONTAKTLAR ============ */
const ph='<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>';
const wa='<svg viewBox="0 0 24 24"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/></svg>';
const dg=n=>n.replace(/[^\d+]/g,'');
$('#calls').innerHTML=SITE.phones.map(n=>`<a class="num" href="tel:${dg(n)}">${ph}${n}</a>`).join('');
$('#was').innerHTML=SITE.whatsapp.map(n=>`<a class="num" href="https://wa.me/${dg(n).replace('+','')}" target="_blank" rel="noopener">${wa}${n}</a>`).join('');
$('#map').href=SITE.mapUrl;
$('#logo').textContent=SITE.brand;$('#ib').textContent=SITE.brand;
$('#cp').textContent='© '+new Date().getFullYear()+' '+SITE.brand+'.';

/* ============ XIZMATLAR (taklif kartalari) ============ */
const R=(x,y,w,h)=>`M${x} ${y}h${w}v${h}h${-w}Z`;
const slats=Array.from({length:6},(_,i)=>R(-76+i*28,-70,12,140)).join('');
const perf=Array.from({length:16},(_,k)=>dot(-54+36*(k%4),-54+36*(k/4|0),10)).join('');
const O=[
 {n:{uz:'Panjara va to‘siq',ru:'Забор, ограждение',kg:'Тосмо'},p:{uz:'Hovli yoki bog‘ uchun naqshli panjara kerakmi? O‘lchamingizga qarab kesib beramiz.',ru:'Нужен узорный забор для двора или сада? Вырежем по вашим размерам.',kg:'Короо же бак үчүн оюмдуу тосмо керекпи? Өлчөмүңүзгө жараша кесип беребиз.'},d:R(-90,-90,180,180)+slats},
 {n:{uz:'Darvoza va eshik',ru:'Ворота и калитки',kg:'Дарбаза жана эшик'},p:{uz:'Darvoza yoki eshikka bezak kerakmi? Naqshni o‘zingiz tanlang, qolganini lazer qiladi.',ru:'Нужен декор для ворот или калитки? Выберите узор, остальное сделает лазер.',kg:'Дарбазага же эшикке кооздук керекпи? Оюмду өзүңүз тандаңыз, калганын лазер жасайт.'},d:'M-90 90V-10A90 90 0 0 1 90 -10V90Z'+R(-8,-62,16,140)+dot(-48,20,20)+dot(48,20,20)},
 {n:{uz:'Tablichka va raqamlar',ru:'Таблички и номера',kg:'Табличка жана номер'},p:{uz:'Uy raqami yoki nom yozuvi kerakmi? Metalldan chiroyli va uzoq xizmat qiladigan tablichka qilamiz.',ru:'Нужен номер дома или вывеска? Сделаем табличку из металла, которая прослужит долго.',kg:'Үй номери же жазуу керекпи? Металлдан көпкө чыдаган табличка жасайбыз.'},d:R(-92,-52,184,104)+dot(-74,-34,6)+dot(74,-34,6)+dot(-74,34,6)+dot(74,34,6)+R(-56,-24,112,14)+R(-56,4,76,14)},
 {n:{uz:'Devor uchun panno',ru:'Панно на стену',kg:'Дубалга панно'},p:{uz:'Uyingiz yoki ofisingiz devoriga naqsh kerakmi? Gul va mandala panno tayyorlaymiz.',ru:'Нужен узор на стену дома или офиса? Сделаем панно в виде цветов и мандал.',kg:'Үйүңүздүн же кеңсеңиздин дубалына оюм керекпи? Гүл жана мандала панно жасайбыз.'},d:dot(0,0,92)+pet(8,50,32,10)+dots(8,72,5,TAU/16)+dot(0,0,9)},
 {n:{uz:'Mangal va mebel',ru:'Мангалы и мебель',kg:'Мангал жана эмеректер'},p:{uz:'Mangal, kamin yoki mebel uchun detal kerakmi? Aniq o‘lchamda kesib beramiz.',ru:'Нужны детали для мангала, камина или мебели? Вырежем точно по размеру.',kg:'Мангал, камин же эмеректер үчүн деталь керекпи? Так өлчөмдө кесип беребиз.'},d:R(-90,-90,180,180)+perf},
 {n:{uz:'Sizning chizmangiz',ru:'Ваш чертёж',kg:'Сиздин чийме'},p:{uz:'Chizma, logotip yoki rasm bormi? Uni metallga ko‘chiramiz.',ru:'Есть чертёж, логотип или рисунок? Перенесём его на металл.',kg:'Чийме, логотип же сүрөт барбы? Аны металлга көчүрөбүз.'},d:ring(a=>1-.55*A(S(2.5*a)))+dot(0,0,14)}
];
const M=[{uz:'Po‘lat',ru:'Сталь',kg:'Болот'},{uz:'Alyuminiy',ru:'Алюминий',kg:'Алюминий'},{uz:'Mis',ru:'Медь',kg:'Жез'},{uz:'Maslahat kerak',ru:'Нужен совет',kg:'Кеңеш керек'}];
$('#ofs').innerHTML=O.map((o,i)=>`<div class="of"><svg viewBox="-108 -108 216 216"><path fill-rule="evenodd" d="${o.d}"/></svg><h3 data-o="${i}"></h3><p data-p="${i}"></p><a href="#order" data-i="oc" data-pick="${i}"></a></div>`).join('');
$('#st').innerHTML=[1,2,3,4].map(k=>`<div><b>${k}</b><h3 data-i="s${k}"></h3><p data-i="d${k}"></p></div>`).join('');
$('#fq').innerHTML=[1,2,3].map(k=>`<details><summary data-i="q${k}"></summary><p data-i="a${k}"></p></details>`).join('');
const selP=$('#selP'),selM=$('#selM'),inS=$('#inS');
selP.innerHTML=O.map((_,i)=>`<option value="${i}" data-o="${i}"></option>`).join('');
selM.innerHTML=M.map((_,i)=>`<option value="${i}" data-m="${i}"></option>`).join('');
let LG='uz';
function upd(){
  const o=O[selP.value],t=T[LG].msg.replace('{p}',o.n[LG]).replace('{m}',M[selM.value][LG]).replace('{s}',inS.value.trim()||'—');
  $('#msg').textContent=t;$('#pvi path').setAttribute('d',o.d);
  $('#go').href='https://wa.me/'+dg(SITE.whatsapp[0]).replace('+','')+'?text='+encodeURIComponent(t);
}
[selP,selM,inS].forEach(e=>e.oninput=upd);
$$('[data-pick]').forEach(a=>a.addEventListener('click',()=>{selP.value=a.dataset.pick;upd()}));
$('#fab').innerHTML=wa;$('#fab').href='https://wa.me/'+dg(SITE.whatsapp[0]).replace('+','');

/* ============ TIL ============ */
function setLang(l){
  document.documentElement.lang=l==='kg'?'ky':l;
  try{localStorage.setItem('lang',l)}catch(e){}
  $$('[data-i]').forEach(e=>e.textContent=T[l][e.dataset.i]);
  $$('[data-n]').forEach(e=>e.textContent=N[e.dataset.n][l]);
  LG=l;
  $$('[data-o]').forEach(e=>e.textContent=O[e.dataset.o].n[l]);
  $$('[data-p]').forEach(e=>e.textContent=O[e.dataset.p].p[l]);
  $$('[data-m]').forEach(e=>e.textContent=M[e.dataset.m][l]);
  $$('[data-ph]').forEach(e=>e.placeholder=T[l][e.dataset.ph]);
  $$('.lb').forEach(b=>b.classList.toggle('on',b.dataset.l===l));
  $('#adr').textContent=SITE.address[l];
  $('#map').textContent=T[l].map;
  upd();
}
$$('.lb').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
let L0='uz';try{L0=localStorage.getItem('lang')||'uz'}catch(e){}
setLang(T[L0]?L0:'uz');

/* ============ KIRISH ANIMATSIYASI: lazer gulni kesadi ============ */
const ip=$('#ip'),sp=$('#sp');ip.setAttribute('d',F[2]);
const len=ip.getTotalLength();ip.style.strokeDasharray=len;ip.style.strokeDashoffset=len;
let fin=false,t0;
function finish(){
  if(fin)return;fin=true;sp.style.opacity=0;ip.style.fill='rgba(125,146,255,.18)';
  setTimeout(()=>{$('#intro').classList.add('done');document.body.classList.remove('lock');document.body.classList.add('ready')},450);
  setTimeout(()=>$('#intro').remove(),1600);
}
requestAnimationFrame(function f(t){
  t0=t0||t;const p=Math.min((t-t0)/2800,1),e=p<.5?2*p*p:1-PW(-2*p+2,2)/2,q=ip.getPointAtLength(len*e);
  sp.style.opacity=1;sp.setAttribute('cx',q.x);sp.setAttribute('cy',q.y);ip.style.strokeDashoffset=len*(1-e);
  if(p>.1)$('#intro').classList.add('go');
  p<1?requestAnimationFrame(f):finish();
});
setTimeout(finish,5000);
