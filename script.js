const $=s=>document.querySelector(s);
const FAST=location.hash.includes('fast'),DELAY=FAST?3000:75000;
const H=(f,t)=>`<i class="h" data-f="${f}">${t}</i>`;
const PH=t=>`<div class="ph">[PLACEHOLDER: ${t}]</div>`;
const DOCS=[
{id:'d1',n:'Incident Report 0412',s:'Teluk Selatan',h:()=>`<h3>INCIDENT REPORT 0412</h3><p class="meta">Teluk Selatan Port Expansion · 05 SEP · Filed 03:20 · CLOSED, no cause found</p><p>Crane 3 stalled at 02:14 at high tide. Engineers cite cable fatigue. Night crew recorded that ${H('f1','the basin rose against the prevailing wind')} for roughly four minutes.</p><p>Ceremony before the night's first heavy lift: ${H('f2','all three offerings completed (vendor sign-off)')}. ${H('f12','Site foreman has requested reassignment.')}</p>${PH('appended engineer note, 2–3 lines')}`},
{id:'d2',n:'Night Security Log',s:'Site security',c:'mono',h:()=>`<h3>NIGHT SECURITY LOG</h3><p class="meta">Teluk Selatan · 05 SEP · Officer: L. Prasetyo</p><p>01:58 C.W. on site.<br>${H('f3','02:09 Repositioned between C.W. and basin edge. Reason: none logged.')}<br>02:14 Crane 3 stall.<br>02:16 No injuries.</p><p>Prior: ${H('f4','14 MAR Kalimas, 18 APR Menara. Same position. Reason: none logged.')}</p>`},
{id:'d3',n:'Vendor Invoice #2210',s:'Samudra Ritual Services',h:()=>`<h3>SAMUDRA RITUAL SERVICES</h3><p class="meta">Invoice #2210 · Labuhan ceremony, Teluk Selatan</p><table><tr><td>1. Flowers, incense</td><td>delivered</td><td>4.500.000</td></tr><tr><td>2. Rice offering</td><td>delivered</td><td>6.000.000</td></tr><tr><td>3. Sea offering</td><td>${H('f5','shortened for 02:10 vessel slot')}</td><td>18.000.000</td></tr></table><p class="meta" style="margin-top:12px">Billed in full. Paid.</p>`},
{id:'d4',n:'Kalimas Summary',s:'Smelter, Phase II',h:()=>`<h3>KALIMAS SMELTER · INCIDENT SUMMARY</h3><p class="meta">14 MAR · Furnace 2 ignited 14:40</p><p>${H('f6','Main supply confirmed isolated at 14:35.')} ${H('f7','Safety warnings acknowledged and signed four times before commissioning.')}</p><p>Pre-works: ${H('f8','land-clearing rite reduced from three nights to one to hold the schedule.')}</p>${PH('contractor statement, ~4 lines')}`},
{id:'d5',n:'M. Consulting Letter',s:'Engagement terms',u:'k1',h:()=>`<h3>M. CONSULTING</h3><p class="meta">Engagement letter · Wibisono Meridian</p><p>Scope: protection, luck, reassurance. ${H('f13','Deliverable: certificate of blessing. Site attendance not required.')}</p>${PH('M\'s letterhead tagline / small joke')}<p class="meta">Signed, M.</p>`},
{id:'d6',n:'Handwritten Note',s:'C. · scanned',c:'hand',u:'k2',h:()=>`<p>${H('f9','Brooch warm again. Second time this year. Both times beside water.')}</p><p>${H('f14','Ask Ibu about Nenek\'s notes. We stopped keeping them.')}</p>${PH('2–3 lines of Clara, unfinished thought')}`},
{id:'d7',n:'Messages',s:'Recovered thread',c:'sms',u:'k3',h:()=>`<h3>MESSAGES</h3><p class="meta">M. Consulting / foreman</p><p class="me">Pak, relax. 40+ rituals, zero failures.</p><p>Water went against the wind.</p><p class="me">Weather. I was in Bali, can't say.</p><p class="me">${H('f11','dont mention the water to Ibu Clara')}</p><p class="me">${H('f10','its the same as Kalimas. not saying that again')}</p><p class="me">delete this.</p>`},
{id:'d8',n:'Personnel File',s:'Restricted',u:'k4',h:()=>`<h3>PERSONNEL FILE</h3><p class="meta">Head of Security · Restricted</p><p>Incident, age <span class="rd">9</span>: company event, southern coast.</p>${PH('incident summary, 3–4 lines')}<p>Heirloom carried by: <span class="rd">C.W.</span> Binding recorded on: <span class="rd">L.P.</span></p>`},
{id:'d9',n:'Menara Memo',s:'Tower project',u:'k5',h:()=>`<h3>MENARA MERIDIAN · MEMO</h3><p class="meta">Internal · incident date 18 APR</p><p>Lead broker absent six days. ${H('f15','Assistant reports he has not slept since groundbreaking.')}</p>${PH('what he kept in the desk; the closing line of the memo')}${PH('next file, arrival TBD')}`}];
const INIT=['d1','d2','d3','d4','d14','p1','p2','p3','p4','p5','p6'];
const PP=(n,r,b)=>`<div class="ppic">PHOTO</div><h3>${n}</h3><p class="meta">${r}</p>${b}${PH('short background, 3 lines')}`;
DOCS.push(
{id:'p1',pe:1,n:'Clara Wibisono',s:'Managing Director',h:()=>PP('CLARA WIBISONO','Managing Director · Wibisono Meridian',`<p>${H('f16','Personally signs off every coastal and land acquisition.')}</p>`)},
{id:'p2',pe:1,n:'Leo Prasetyo',s:'Head of Security',h:()=>PP('LEO PRASETYO','Head of Security · Wibisono Meridian',`<p>${H('f17','Assigned to accompany the Managing Director at all site visits. Standing instruction, no author on file.')}</p>`)},
{id:'p3',pe:1,n:'[Employee name]',s:'Site Foreman, Teluk Selatan',h:()=>PP('[EMPLOYEE NAME]','Site Foreman · Teluk Selatan',`<p>${H('f19','Transferred from Kalimas to Teluk Selatan in April, at his own request.')}</p>`)},
{id:'p4',pe:1,n:'[Employee name]',s:'Finance Lead',h:()=>PP('[EMPLOYEE NAME]','Finance Lead · Wibisono Meridian',`<p>${H('f20','Vendor invoices under Rp 50.000.000 are paid without line-item review.')}</p>`)},
{id:'p5',pe:1,n:'[Employee name]',s:'Legal Counsel',h:()=>PP('[EMPLOYEE NAME]','Legal Counsel · Wibisono Meridian',`<p>${H('f21','Drafts all ritual vendor agreements from a single template.')}</p>`)},
{id:'p6',pe:1,n:'"M."',s:'External consultant',h:()=>PP('"M."','Founder, M. Consulting · external',`<p>${H('f24','Retained for every site. Never named in any project filing.')}</p>${PH('M\'s one-line bio, with a small joke')}`)},
{id:'d14',n:'Your Land Agreement',s:'Your family · Wibisono Meridian',h:()=>`<h3>LAND AGREEMENT</h3><p class="meta">Wibisono Meridian and the family of ${S.name||'[name]'}</p><p>The Family grants the Company use of the parcel in Schedule A.</p><p>${H('f23','Clause 7: The customary ceremony shall be completed before works begin.')}</p><p>${H('f25','Signed for the Family: [PLACEHOLDER: name]')}</p>${PH('Schedule A: which land, which project')}`},
{id:'d10',n:'Payment Approvals',s:'Finance',u:'k8',h:()=>`<h3>PAYMENT APPROVALS</h3><p class="meta">Finance · vendor payments</p><table><tr><td>Samudra Ritual Services #2210</td><td>Rp 28.500.000</td><td>approved</td></tr><tr><td>[PLACEHOLDER: vendor]</td><td>[amount]</td><td>approved</td></tr></table><p class="meta" style="margin-top:12px">${H('f26','Reviewed by: none. Auto-approved under threshold.')}</p>`},
{id:'d11',n:'Ritual Services Agreement',s:'Template',u:'k9',h:()=>`<h3>RITUAL SERVICES AGREEMENT</h3><p class="meta">Template used for all site ceremonies</p><p>The Vendor shall perform the ceremony described in Schedule B.</p><p>${H('f22','Clause 7: The ceremony shall be completed on site by the client\'s representative. Completion signature: [blank in all executed copies]')}</p>${PH('Schedule B: ceremony description')}`},
{id:'d12',n:'Foreman\'s Statement',s:'Teluk Selatan',u:'k7',h:()=>`<h3>STATEMENT</h3><p class="meta">Site foreman · Teluk Selatan</p><p>${H('f27','I asked to leave Kalimas. They sent me to the coast. It was the same there.')}</p>${PH('rest of the statement, 4–5 lines')}`},
{id:'d13',n:'Standing Instruction',s:'Security',u:'k6',h:()=>`<h3>STANDING INSTRUCTION</h3><p class="meta">Security · no author listed</p><p>The Head of Security is to remain within reach of the Managing Director at all site visits.</p><p>${H('f28','Issued before the security department existed.')}</p>${PH('date, signature, reason')}`});
/* where each clue was first seen: [recall line, doc id] */
const RC={
f1:['The incident report. Crane 3 stalled, and the water rose against the wind for four minutes.','d1'],
f2:['Same report, one paragraph down. The vendor signed off on all three offerings.','d1'],
f3:['The night security log. At 02:09, Prasetyo stepped between Wibisono and the water. No reason written down.','d2'],
f4:['The bottom of that same log. Kalimas in March, Menara in April. Same position both times.','d2'],
f5:['The vendor invoice, line three. The sea offering was cut short for a boat slot, then billed in full.','d3'],
f6:['The Kalimas summary. Power isolated at 14:35, and the furnace lit five minutes later.','d4'],
f7:['Kalimas again. The safety warnings were signed four times before anyone commissioned it.','d4'],
f8:['Also Kalimas. The land-clearing rite went from three nights to one to hold the schedule.','d4'],
f9:['Her handwritten note. The brooch was warm again, and both times she was beside water.','d6'],
f10:['The messages. M. told the foreman it was the same as Kalimas, then said he would not repeat it.','d7'],
f11:['The messages. M. told the foreman not to mention the water to Ibu Clara.','d7'],
f12:['The incident report. The site foreman asked to be reassigned.','d1'],
f13:['M.\'s letter. A certificate of blessing, and no site visit needed.','d5'],
f14:['Her note, second line. She meant to ask about her grandmother\'s notes that the family stopped keeping.','d6'],
f15:['The Menara memo. The broker had not slept since groundbreaking.','d9']};
Object.assign(RC,{
f16:['Clara\'s staff profile. She personally signs off every coastal and land acquisition.','p1'],
f17:['Leo Prasetyo\'s profile. A standing instruction to stay near Clara at every site visit. No author on file.','p2'],
f19:['The foreman\'s profile. He moved from Kalimas to Teluk Selatan in April, at his own request.','p3'],
f20:['The finance lead\'s profile. Vendor invoices under fifty million rupiah are paid with no line-item review.','p4'],
f21:['The legal counsel\'s profile. Every ritual vendor agreement comes from one template.','p5'],
f24:['M.\'s profile. Retained for every site, never named in any project filing.','p6'],
f22:['The ritual services template, clause seven. To be completed on site by the client. Blank in every signed copy.','d11'],
f23:['The land agreement with my family\'s name on it. Clause seven names no one to complete the ceremony.','d14'],
f25:['The land agreement. Someone signed for my family. I should find out who.','d14'],
f26:['The payment approvals. The Samudra invoice went through with no review.','d10'],
f27:['The foreman\'s statement. He asked to leave Kalimas, and the coast was no different.','d12'],
f28:['The standing instruction. It was issued before the security department even existed.','d13']});
const MD=FAST?2500:20000;
const MSGS=[
{id:'m1',u:'k1',from:'Unknown number',first:'i heard you were investigating more into wibisono.',h:()=>`<p class="in">i heard you were investigating more into wibisono.</p><p class="in">${H('f30','careful who you ask. some people get paid to say it was nothing.')}</p><p class="in">${H('f31','ask the foreman where he was in march.')}</p>`},
{id:'m2',u:'k3',from:'Sender',first:'I went back through my copies. Someone wrote in a margin.',h:()=>`<p class="in">I went back through my copies. Someone had written in the margin of the incident report. I missed it the first time. It's in the folder now.</p>`},
{id:'m3',u:'k6',from:'Unknown number',first:'the instruction about leo. dont ask who wrote it.',h:()=>`<p class="in">the instruction about leo. dont ask who wrote it.</p><p class="in">${H('f33','ask who it protects.')}</p>`},
{id:'m4',u:'k9',from:'Unknown number',first:'you found the template. somebody has to sign that clause.',h:()=>`<p class="in">you found the template. every contract has a blank clause. somebody has to sign it.</p><p class="in">${H('f34','look at who signed the blank clause on your familys copy.')}</p>`}];
const ADD=[
{u:'k2',d:'d2',h:()=>`<p class="inkp">${H('f35','02:07 Call to the security desk. Caller not recorded.')} (added in pencil)</p>`},
{u:'k3',d:'d1',h:()=>`<p class="inkp">Margin: wording identical to the Kalimas report. [PLACEHOLDER: initials]</p>`},
{u:'k13',d:'d14',h:()=>`<p class="inkp">${H('f36','Witness: M. Consulting (certificate of blessing attached).')}</p>`}];
DOCS.push(
{id:'d15',n:'Desk Phone Log',s:'Teluk Selatan security',u:'k11',h:()=>`<h3>DESK PHONE LOG</h3><p class="meta">Teluk Selatan · security desk</p><table><tr><td>02:07</td><td>incoming</td><td>[PLACEHOLDER: extension]</td></tr></table>${PH('who called, how long, one detail')}`},
{id:'d16',n:'Heirloom Inventory',s:'Family office',u:'k12',h:()=>`<h3>HEIRLOOM INVENTORY</h3><p class="meta">Family office · private</p><p>Item 4: brooch, green stone. Carried by: C.W.</p>${PH('the other items, 3 lines')}`});
Object.assign(RC,{
f30:['The text from the unknown number. Be careful who I ask. Some people get paid to say it was nothing.','msgs'],
f31:['The same texts. Ask the foreman where he was in March.','msgs'],
f33:['The unknown number again. Ask who the instruction protects.','msgs'],
f34:['The unknown number again. Look at who signed the blank clause on my family\'s copy.','msgs'],
f35:['The security log, added in pencil. A call came in at 02:07. Caller not recorded.','d2'],
f36:['My family\'s agreement, a new line at the bottom. M. Consulting witnessed it, with a certificate of blessing.','d14']});
const FEEL=['Hm. That\'s strange.','I should remember that.','That doesn\'t sit right.'];
const K=[['k1','f2','f5','d5','The report says all three were done. The invoice says otherwise. And someone signed off anyway.'],
['k2','f3','f4','d6','Three sites, one man, the same spot. And never a reason.'],
['k3','f5','f8','d7','Teluk Selatan, Kalimas. Both ceremonies trimmed to fit the schedule.'],
['k4','f9','f4',null,'Her brooch warms beside the water. And he is always standing right there.'],
['k5','f10','f8','d9','M. knew these two sites were the same. And he did not want it written down.']];
K.push(['k6','f17','f3','d13','A standing instruction. So Prasetyo isn\'t choosing to stand there. Someone decided that a long time ago.'],
['k7','f19','f12','d12','Kalimas, then Teluk Selatan. Two sites, two incidents, and he asked to leave both times.'],
['k8','f20','f5','d10','The invoice was under the review threshold. So nobody ever read line three.'],
['k9','f21','f8','d11','One template for every ritual vendor. And at Kalimas the rite was cut short. I need to see that template.'],
['k10','f22','f23',null,'The template has a line for someone to sign off the ceremony. My family\'s copy has a clause that names no one to finish it. The same hole.']);
K.push(['k11','f35','f3','d15','A call at 02:07. Two minutes later, he moved. Someone told him it was coming.'],
['k12','f33','f9','d16','Who does the instruction protect? Not only her. Whatever she carries, too.'],
['k13','f34','f25',null,'Someone signed for my family on the blank clause. And a line has been added to our copy.'],
['k14','f36','f13',null,'M. witnessed our agreement with the same certificate. No one visited the land. Our ceremony was a piece of paper.'],
['k15','f31','f19',null,'March. He was at Kalimas that month. He saw the furnace go.'],
['k16','f30','f24',null,'M. is paid to say it was nothing. And his name is never in a single filing.']);
const cOK=()=>!!S.solved.cmp;
const OBJ=[{id:'o_cal',r:'cal',n:'Site wall calendar',s:'Teluk Selatan crew'},{id:'o_pad',r:'pad',n:'Notepad',s:'From the foreman\'s bag'},{id:'o_rec',r:'rec',n:'Night recording',s:'Crew radio, 5 Sep'},{id:'o_cmp',r:'cmp',n:'Compare copies',s:'Your family\'s agreement'}];
const OBJN={o_cal:'Wall calendar',o_pad:'Notepad imprint',o_rec:'Night recording',o_cmp:'Compare copies'};
const OBJH={cal:['The dates are in the files. Find when each incident happened, then mark them.','Look at the top of the incident report, the Kalimas summary and the security log.'],
pad:['Hold the mouse button down and rub across the page, like a pencil over paper.','Keep going over the lines of the page until writing appears.'],
rec:['Listen to the call. The same phrase plays three times, and the third time it stops early.','Play the notes the third phrase did not reach.'],
cmp:['Look for rows that do not match between the approved draft and the signed copy.','There are three differences. One of them is a row missing entirely.']};
const ACT=['','ACT I · THE PAPER TRAIL','ACT II · WHO IS STANDING THERE','ACT III · YOUR CLAUSE'];
const act=()=>!S.solved.cal?1:(S.solved.rec&&S.got.includes('d11')?3:2);
const srcN=()=>S.cur==='msgs'?'Messages':OBJN[S.cur]||dn(S.cur).n;
MSGS.push({id:'m5',u:'k4',from:'Unknown number',first:'the old family records need a phrase. i keep it in the blessing.',h:()=>`<p class="in">the old family records need a phrase. the family office gave it to me for the rituals.</p><p class="in">i keep it where i keep everything. in the blessing i read out.</p>`});
Object.assign(RC,{
f41:['The wall calendar. All three incidents fall on the same day of the 35-day cycle.','o_cal'],
f42:['The notepad imprint. Kalimas, 14 March. He stepped in front of her at 14:35, five minutes before the fire.','o_pad'],
f43:['The notepad imprint. Teluk Selatan, 5 September. 02:09, five minutes before the crane stalled.','o_pad'],
f44:['The night recording. The vendor\'s call was cut at 02:09 by the vessel horn. Finished by hand, the water went quiet.','o_rec'],
f45:['The comparison. The signed copy names no one to finish the ceremony, and a paper certificate stood in for the family witness.','o_cmp']});
K.push(['k17','f41','f4',null,'The same day of the cycle every time, and he is always standing in the same place. This is not chance.'],
['k18','f42','f43',null,'Five minutes, both times. He is not reacting to the danger. He is ahead of it.'],
['k19','f44','f3',null,'The call was cut at 02:09. He moved at 02:09. Whatever the call was for, he felt it stop.']);
let S={p:[],k:[],pend:[],got:INIT.slice(),msgs:[],mseen:[],upd:[],solved:{},objs:['o_cal'],cal:[],fx:[],view:1,name:'',end:'',mute:false,sel:null,seen:[],entered:false,brief:false,snd:true};
try{const x=JSON.parse(localStorage.getItem('uc4')||'null');if(x)Object.assign(S,x,{sel:null})}catch(e){}
const save=()=>{try{localStorage.setItem('uc4',JSON.stringify({p:S.p,k:S.k,pend:S.pend,got:S.got,mute:S.mute,seen:S.seen,entered:S.entered,brief:S.brief,snd:S.snd,name:S.name,end:S.end,msgs:S.msgs,mseen:S.mseen,upd:S.upd,solved:S.solved,objs:S.objs,cal:S.cal,fx:S.fx}))}catch(e){}};
const fl=()=>S.p.map(x=>x.f),dn=id=>DOCS.find(d=>d.id===id);
let route='',ty,hd,dw,t1,t2,t3;
/* dialogue box. YOU is never interrupted by SENDER: sender lines wait in a queue */
let cw='',qS=[],ac;
function ping(){if(!S.snd)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime;[880,1320].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),u=t+i*.13;o.frequency.value=f;g.gain.setValueAtTime(0,u);g.gain.linearRampToValueAtTime(.07,u+.02);g.gain.exponentialRampToValueAtTime(.001,u+.5);o.connect(g);g.connect(ac.destination);o.start(u);o.stop(u+.55)})}catch(e){}}
function hide(){$('#dlg').classList.remove('on');cw='';setTimeout(flush,800)}
function flush(){if(cw||!qS.length)return;const q=qS.shift();say(q[0],q[1])}
function say(who,t,b,mode){if(mode==='h'&&cw)return;if(who!=='YOU'){if(who==='SENDER'&&S.mute)return;if(cw==='YOU'){if(mode!=='h'&&!qS.some(q=>q[1]===t))qS.push([who,t]);return}if(mode!=='np')ping()}
 clearInterval(ty);clearTimeout(hd);const d=$('#dlg');cw=who;
 $('#dn').textContent=who;d.className='on '+who.replace(/\W/g,'')+(TOUCH?' fx':'');$('#dt').textContent=t;place();if(b)d.classList.add('pin2');$('#dt').textContent='';
 const g=$('#dgo');g.style.display=b?'':'none';if(b){g.textContent=b[0];g.onclick=()=>{hide();b[1]()}}
 
 let i=0;const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 ty=setInterval(()=>{i+=rm?999:1;$('#dt').textContent=t.slice(0,i);if(!b)place();if(i>=t.length){clearInterval(ty);hd=setTimeout(hide,Math.max(6500,t.length*75))}},26)}
let MX=innerWidth/2,MY=innerHeight/2;const TOUCH=matchMedia('(hover:none)').matches;
function place(){const d=$('#dlg');if(TOUCH||d.classList.contains('pin2'))return;const w=d.offsetWidth,h=d.offsetHeight;let x=MX+24,y=MY+20;if(x+w>innerWidth-8)x=MX-w-24;if(x<8)x=8;if(y+h>innerHeight-8)y=innerHeight-h-8;if(y<8)y=8;d.style.transform='translate('+x+'px,'+y+'px)'}
$('#snm').textContent='Sender: '+(S.mute?'off':'on');
$('#snm').onclick=()=>{S.mute=!S.mute;qS=[];save();$('#snm').textContent='Sender: '+(S.mute?'off':'on');if(S.mute&&cw==='SENDER')hide()};
$('#snd').textContent='Sound: '+(S.snd?'on':'off');
$('#snd').onclick=()=>{S.snd=!S.snd;save();$('#snd').textContent='Sound: '+(S.snd?'on':'off');ping()};
/* routing */
let NAV=[];
function go(r,bk){if(!bk&&route&&route!=='#/'&&r!==route)NAV.push(route);if(r==='#/desk')NAV=[];if(location.hash!==r){try{location.hash=r}catch(e){}}render(r)}
function back(){go(NAV.pop()||'#/desk',true)}
addEventListener('hashchange',()=>{const r=location.hash;if(r.startsWith('#/')&&r!==route)render(r)});
document.addEventListener('click',e=>{const a=e.target.closest('[data-r]');if(a)go(a.dataset.r)});
function render(r){route=r;hide();if(wn)water(false);if(/^#\/(file|obj)\//.test(r))sfx('paper');const pg=$('#pg'),m=r.match(/^#\/file\/([dp]\d+)$/);
 $('#lamp').style.opacity=(r==='#/desk')?.6:(!S.entered||r==='#/'||r==='#/folders')?1:0;
 if(!S.entered||r==='#/'||r==='')pMail();else if(m&&(S.got.includes(m[1])||m[1]==='d8'))pFile(m[1]);else if(r==='#/board')pBoard();else if(r==='#/projects')pProjects();else if(r==='#/folders')pFolders();else if(r==='#/cert')pCert();else if(r==='#/people')pPeople();else if(r.startsWith('#/obj/')&&S.objs.includes('o_'+r.slice(6)))pObj(r.slice(6));else if(r==='#/messages'&&S.msgs.length)pMessages();else if(r==='#/contract'&&cOK())pContract();else{route='#/desk';pDesk()}
 pg.classList.remove('fade');void pg.offsetWidth;pg.classList.add('fade');scrollTo(0,0);document.body.classList.toggle('wood',route==='#/folders');$('#bk').style.display=(S.entered&&route!=='#/'&&route!=='#/desk')?'block':'none';$('#gear').style.display=(S.entered&&route!=='#/')?'block':'none';$('#set').classList.remove('on');upd();arm()}
function pMail(){$('#pg').innerHTML=`<div class="mailp"><div class="mail"><div class="hd">From: (no sender)<br>To: <input id="nm" placeholder="your name" value="${S.name||''}" style="border:0;border-bottom:1px solid #999;background:none;font:14px 'Courier New',monospace;width:180px;color:black"><br>Subject: (none)</div><p>I shouldn't be sending you this.</p><p>Your family has land under agreement with Wibisono Meridian. I think you should know what that company does with agreements like yours.</p><p>I worked at the Teluk Selatan site until last month. Security searches bags and checks company laptops at the gate. Paper gets through if it looks ordinary, so I copied what I could by hand, a few pages at a time. That is why it will not all come at once.</p><p>Read carefully. Start anywhere. Some things only make sense next to others.</p><button class="btn" id="go" style="color:#222;border-color:#222;margin-top:6px">OPEN THE FOLDER</button></div></div>`;
 $('#go').onclick=()=>{S.name=$('#nm').value.trim();S.entered=true;save();go('#/desk');setTimeout(()=>say('SENDER','Take your time. Some of this took me weeks to understand.'),1200);setTimeout(()=>say('YOU','Maybe I should start with the cabinet. The project briefs should be in there.'),9500)}}
const PROJ=[
{k:'TELUK SELATAN · PORT · DELAYED',n:'Teluk Selatan Port Expansion',t:'An expansion of an existing port on the southern coast: new berths, a larger container yard and a deeper access channel so bigger vessels can dock. Permitting took two years. Work has run behind schedule since the first season.',ph:'what the coast here was used for before the port, 2–3 lines',note:'Sender\'s note: I worked nights here. Most of what I saw was ordinary, until the last few weeks.'},
{k:'KALIMAS · SMELTER · HALTED',n:'Kalimas Smelter, Phase II',t:'A second furnace line added to an existing smelter, built to double processing capacity. It followed a large land-clearing phase. Work stopped after the fire in Furnace 2.',ph:'the land before it was cleared, 2–3 lines',note:'Sender\'s note: I would rather not say how I know about Kalimas.'},
{k:'MENARA · TOWER · ON HOLD',n:'Menara Meridian Tower',t:'A mixed-use office tower in central Jakarta, financed through private brokers. Work is on hold, and the lead broker has stopped coming into the office.',ph:'what stood on the site before the tower, 2–3 lines',note:'Sender\'s note: I only heard about Menara from the others on site.'}];
PROJ[0].f=['d1','d2','d3','d10','d12'];PROJ[1].f=['d4'];PROJ[2].f=['d9'];
function pProjects(){let h='<div class="deskp"><h2>The Projects</h2><p class="sub">Three Wibisono Meridian sites with closed incident files. Some background first.</p>';
 PROJ.forEach(p=>{h+=`<div class="proj"><div class="k">${p.k}</div><h3>${p.n}</h3><p>${p.t}</p>${PH(p.ph)}<p style="color:#9ab;font-size:16px;font-style:italic">${p.note}</p><p class="pf">Files: ${p.f.filter(id=>S.got.includes(id)).map(id=>`<a class="pl" data-r="#/file/${id}">${dn(id).n}</a>`).join('')||'none yet'}</p></div>`});
 $('#pg').innerHTML=h+'</div>'}
function pPeople(){let h='<div class="deskp"><h2>Staff Directory</h2><p class="sub">People named in the files. Some entries are incomplete.</p><div class="desk">';
 DOCS.filter(d=>d.pe).forEach(d=>h+=`<a class="fold pc" data-r="#/file/${d.id}"><div class="ppic">PHOTO</div>${d.n}<small>${d.s}</small></a>`);
 $('#pg').innerHTML=h+'</div></div>'}
/* ---- puzzle objects ---- */
const PAS=['Legi','Pahing','Pon','Wage','Kliwon'],MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const wt=(m,d)=>PAS[(Math.round((Date.UTC(2026,m,d)-Date.UTC(1945,7,17))/864e5)%5+5)%5];
const INC=['2-14','3-18','8-5'],BK='<a class="back" data-r="#/desk">↓ Step back</a>',BKS=[1,2,3,4,5].map(i=>`<button class="bk" data-i="${i}">${i}</button>`).join('');
let calM=2,AC,wn,heard=false,kb=[],kt,padCov=0,flipNext=false;
function fx(id){const p=document.querySelector('#pg .paper');if(!p)return;if(S.fx.includes(id))p.classList.add('nofx');else{S.fx.push(id);save()}}
function sfx(k){if(!S.snd||(navigator.userActivation&&!navigator.userActivation.hasBeenActive))return;try{const c=cx(),t=c.currentTime,g=c.createGain();g.connect(c.destination);
 if(k==='paper'){const b=c.createBuffer(1,c.sampleRate*.25,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=c.createBufferSource(),f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=2400;s.buffer=b;g.gain.value=.12;s.connect(f);f.connect(g);s.start(t)}
 else{const o=c.createOscillator(),op=k==='open';o.type=op?'sine':'square';o.frequency.value=op?110:1700;g.gain.setValueAtTime(op?.2:.04,t);g.gain.exponentialRampToValueAtTime(.001,t+(op?.4:.05));o.connect(g);o.start(t);o.stop(t+.45)}}catch(e){}}
function cx(){AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}
const FQ=i=>196*Math.pow(2,(i-1)/5),MOT=[2,4,3,5,1];
function bell(i,t,g){const c=cx(),a=c.createOscillator(),b=c.createOscillator(),v=c.createGain();a.frequency.value=FQ(i);b.frequency.value=FQ(i)*2.76;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g||.16,t+.01);v.gain.exponentialRampToValueAtTime(.001,t+1.5);a.connect(v);b.connect(v);v.connect(c.destination);a.start(t);b.start(t);a.stop(t+1.6);b.stop(t+1.6)}
function water(on){if(wn){try{wn.s.stop()}catch(e){}wn=null}if(!on)return;const c=cx(),b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=450;g.gain.value=.07;s.connect(f);f.connect(g);g.connect(c.destination);s.start();wn={s,g}}
function horn(t){const c=cx(),o=c.createOscillator(),v=c.createGain();o.type='sawtooth';o.frequency.value=98;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.12,t+.05);v.gain.setValueAtTime(.12,t+.7);v.gain.linearRampToValueAtTime(0,t+.8);o.connect(v);v.connect(c.destination);o.start(t);o.stop(t+.85)}
function lit(i){const e=document.querySelector('.bk[data-i="'+i+'"]');if(e){e.classList.add('lit');setTimeout(()=>e.classList.remove('lit'),260)}}
function bells(cb){document.querySelectorAll('.bk').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;bell(i,cx().currentTime,.2);lit(i);kb.push(i);kb=kb.slice(-5);clearTimeout(kt);kt=setTimeout(()=>{kb=[]},6000);cb(kb.slice())})}
function pObj(x){S.cur='o_'+x;if(!S.seen.includes(S.cur)){S.seen.push(S.cur);save()}({cal:pCal,pad:pPad,rec:pRec,cmp:pCmp})[x]()}
function pCal(){const ok=S.solved.cal,base=wt(2,14),first=new Date(2026,calM,1).getDay(),n=new Date(2026,calM+1,0).getDate();let g='';for(let i=0;i<first;i++)g+='<i></i>';
 for(let d=1;d<=n;d++){const k=calM+'-'+d;g+=`<button class="cd${S.cal.includes(k)?' sel':''}${ok&&wt(calM,d)===base?' sh':''}${ok&&calM===9&&d===10?' nx':''}" data-k="${k}"><b>${d}</b><small>${wt(calM,d).slice(0,3)}</small></button>`}
 $('#pg').innerHTML=`<div class="filep">${BK}<div class="paper"><h3>SITE WALL CALENDAR</h3><p class="meta">Redrawn by hand from the one in the crew cabin. The older workers will not start new work on certain days, so the crew writes the pasaran under each date.</p><p>Mark the days the three incidents happened.</p><div class="cb"><button class="btn" id="cp" style="color:#222;border-color:#222;padding:2px 12px">←</button><b>${MON[calM]} 2026</b><button class="btn" id="cn" style="color:#222;border-color:#222;padding:2px 12px">→</button></div><div class="cg${flipNext?' fl':''}">${['Min','Sen','Sel','Rab','Kam','Jum','Sab'].map(x=>`<span>${x}</span>`).join('')}${g}</div>${ok?`<p style="margin-top:14px">${H('f41','All three incidents fall on the same day of the 35-day cycle. The next date in the cycle is 10 October.')}</p>`:''}</div></div>`;
 flipNext=false;$('#cp').onclick=()=>{calM=Math.max(0,calM-1);flipNext=true;sfx('paper');pCal()};$('#cn').onclick=()=>{calM=Math.min(11,calM+1);flipNext=true;sfx('paper');pCal()};
 document.querySelectorAll('.cd').forEach(b=>b.onclick=()=>{if(S.solved.cal)return;const k=b.dataset.k;
  if(S.cal.includes(k))S.cal=S.cal.filter(x=>x!==k);else if(!INC.includes(k)){say('YOU','None of the files I have read mention that date.');return}else S.cal.push(k);
  save();pCal();if(S.cal.length===3)calDone()});bindH();fx('o_cal')}
function calDone(){S.solved.cal=true;S.pend.push({id:'o_pad',at:Date.now()+MD});save();pCal();upd();
 say('YOU','The same day of the cycle, three times. The next one is 10 October.');say('SENDER','The old crew knew. Nobody told management. Give me a minute. I have something else.')}
function pPad(){$('#pg').innerHTML=`<div class="filep">${BK}<div class="paper" style="max-width:620px"><h3>NOTEPAD</h3><p class="meta">Security searches bags at the gate and checks company laptops. A blank-looking notepad gets through. The page above this one was torn off, and the marks it left are still here.</p><canvas id="pc" class="pcv" width="560" height="240" style="width:100%;background:#f4efdc;touch-action:none;display:block"></canvas><p class="meta">Rub across the page like a pencil over paper.</p><div id="pt"></div></div></div>`;fx('o_pad');
 const c=$('#pc'),x=c.getContext('2d'),mk=document.createElement('canvas'),br=document.createElement('canvas'),tp=document.createElement('canvas');[mk,br,tp].forEach(e=>{e.width=560;e.height=240});
 const mx=mk.getContext('2d'),bx=br.getContext('2d'),tx=tp.getContext('2d'),ink=new Set(),cov=new Set();let last=null;
 const show=()=>{$('#pt').innerHTML=`<p>${H('f42','Kalimas, 14 March. Stepped in front of her at 14:35. Fire at 14:40.')}</p><p>${H('f43','Teluk Selatan, 5 September. 02:09. Crane at 02:14. Same.')}</p>`;bindH()};
 const paint=()=>{x.fillStyle='#f4efdc';x.fillRect(0,0,560,240);x.globalAlpha=.2;x.drawImage(br,0,0);x.globalAlpha=1;tx.globalCompositeOperation='source-over';tx.clearRect(0,0,560,240);tx.drawImage(br,0,0);tx.globalCompositeOperation='destination-in';tx.drawImage(mk,0,0);x.drawImage(tp,0,0)};
 const pt=e=>{const r=c.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*560,y:(e.clientY-r.top)/r.height*240}};
 const rub=(a,b)=>{bx.strokeStyle='rgba(35,35,35,.5)';bx.lineWidth=16;bx.lineCap='round';bx.beginPath();bx.moveTo(a.x,a.y);bx.lineTo(b.x,b.y);bx.stroke();
  for(let t=0;t<=1;t+=.1){const px=a.x+(b.x-a.x)*t,py=a.y+(b.y-a.y)*t;for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){const k=((px/14|0)+dx)+','+((py/14|0)+dy);if(ink.has(k))cov.add(k)}}
  padCov=ink.size?cov.size/ink.size:0;paint();if(!S.solved.pad&&padCov>=.7)padDone()};
 const init=()=>{mx.font='32px Caveat,cursive';mx.fillStyle='#000';['Kalimas, 14 March.','Stepped in front of her, 14:35.','Fire at 14:40.','Teluk Selatan, 5 Sept. 02:09.','Crane at 02:14. Same.'].forEach((t,i)=>mx.fillText(t,20,44+i*46));
  const d=mx.getImageData(0,0,560,240).data;for(let i=3;i<d.length;i+=4)if(d[i]>20){const p=(i-3)/4;ink.add(((p%560)/14|0)+','+((p/560|0)/14|0))}
  if(S.solved.pad){bx.fillStyle='rgba(35,35,35,.9)';bx.fillRect(0,0,560,240);show()}paint()};
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);last=pt(e);rub(last,last)};c.onpointermove=e=>{if(!last)return;const p=pt(e);rub(last,p);last=p};c.onpointerup=()=>{last=null};
 (document.fonts&&document.fonts.load?document.fonts.load('32px Caveat').catch(()=>{}):Promise.resolve()).then(init)}
function padDone(){S.solved.pad=true;S.pend.push({id:'o_rec',at:Date.now()+MD});save();const t=$('#pt');if(t){t.innerHTML=`<p>${H('f42','Kalimas, 14 March. Stepped in front of her at 14:35. Fire at 14:40.')}</p><p>${H('f43','Teluk Selatan, 5 September. 02:09. Crane at 02:14. Same.')}</p>`;bindH()}
 say('YOU','Two sites, and the same five minutes both times. He stepped in front of her before anything happened.');say('SENDER','That is my handwriting. I could not carry it out any other way. There is one more thing. Give me a minute.')}
function revRec(){$('#rt').innerHTML=`<p>${H('f44','The vendor\'s call was cut at 02:09 by the vessel horn. Finished by hand, the water went quiet.')}</p>`;bindH()}
function pRec(){$('#pg').innerHTML=`<div class="filep">${BK}<div class="paper"><h3>NIGHT RECORDING</h3><p class="meta">Crew radio memory card · Teluk Selatan, 5 September, 02:00 to 02:09. The vendor does not send a priest. It sends a recording of the call and plays it through a speaker.</p><div class="cas" id="cas"><i class="reel"></i><i class="reel"></i></div><p><button class="btn" id="pl" style="color:#222;border-color:#222">▶ PLAY</button> <label class="meta"><input type="checkbox" id="as" style="width:auto"> show the notes as they play</label></p><div class="bks">${BKS}</div><p class="meta">The same phrase plays three times. The third time, it stops early. Finish it on the bells.</p><div id="rt"></div></div></div>`;fx('o_rec');
 $('#pl').onclick=()=>{const c=cx(),t=c.currentTime+.2,as=$('#as').checked;water(true);heard=true;
  [0,3,6].forEach((o,p)=>MOT.slice(0,p===2?3:5).forEach((n,k)=>{const at=o+k*.55;bell(n,t+at);if(as)setTimeout(()=>lit(n),(at+.2)*1000)}));
  horn(t+7.8);$('#cas').classList.add('on');setTimeout(()=>{water(false);$('#cas').classList.remove('on')},8600)};
 bells(s=>{if(!heard){say('YOU','I should listen to the recording first.');return}if(!S.solved.rec&&s.length>=2&&s[s.length-1]===1&&s[s.length-2]===5)recDone()});
 if(S.solved.rec)revRec()}
function recDone(){S.solved.rec=true;save();if(wn){wn.g.gain.linearRampToValueAtTime(0,cx().currentTime+2.5);setTimeout(()=>water(false),2600)}revRec();upd();
 say('YOU','It finished. The call can be completed by hand, and the water went quiet.');
 if(S.got.includes('d11'))chkCmp();else say('SENDER','Whatever that call is for, it can be finished. Now find the contract template the ceremonies come from. Look at who drafts the agreements.')}
function chkCmp(){if(S.solved.rec&&S.got.includes('d11')&&!S.objs.includes('o_cmp')){S.objs.push('o_cmp');save();ping();upd();say('SENDER','Your family\'s signed copy and the draft they approved are both here now. Compare them.',null,'np');if(route==='#/desk')pDesk()}}
const CR=[['The Family grants the Company use of the parcel in Schedule A.','The Family grants the Company use of the parcel in Schedule A.',0],
['A representative of the Family shall attend the ceremony in person.','',1],
['Clause 7: The customary ceremony shall be completed on the land by the Family\'s representative before works begin.','Clause 7: The customary ceremony shall be completed before works begin.',1],
['Witness: a member of the Family.','Witness: M. Consulting (certificate attached).',1],
['Signed for the Family: [PLACEHOLDER: name]','Signed for the Family: [PLACEHOLDER: name]',0]];
let cmpF=[];
function pCmp(){const ok=S.solved.cmp,cl=i=>'cr'+((cmpF.includes(i)||(ok&&CR[i][2]))?' fd':'');
 $('#pg').innerHTML=`<div class="filep">${BK}<div class="paper" style="max-width:820px"><h3>COMPARE COPIES</h3><p class="meta">You are a party to this agreement, so you are entitled to see the draft your family approved. The sender took it from the legal counsel's files. Click the rows that differ.</p><div class="cmp"><b>APPROVED DRAFT</b><b>SIGNED COPY</b>${CR.map((r,i)=>`<div class="${cl(i)}" data-i="${i}">${r[0]}</div><div class="${cl(i)}" data-i="${i}">${r[1]||'<i class="gp">&nbsp;</i>'}</div>`).join('')}</div><p class="meta">${ok?'':cmpF.length+' of 3 found'}</p>${ok?`<p>${H('f45','The signed copy names no one to finish the ceremony, and a paper certificate stood in for the family witness.')}</p>`:''}</div></div>`;
 document.querySelectorAll('.cr').forEach(e=>e.onclick=()=>{if(S.solved.cmp)return;const i=+e.dataset.i;if(!CR[i][2]){say('YOU','Those two rows are identical.');return}if(!cmpF.includes(i))cmpF.push(i);pCmp();if(cmpF.length===3)cmpDone()});bindH();fx('o_cmp')}
function cmpDone(){S.solved.cmp=true;save();pCmp();upd();say('YOU','The draft my family approved named someone to finish the ceremony. The copy they signed names no one. A certificate stood in for all of it.');say('SENDER','Then you know what that clause is. There is one more page now. It has your name on it.')}
function pCert(){const n=S.name?'the family of '+S.name:'the family';$('#pg').innerHTML=`<div class="filep">${BK}<div class="paper"><h3>CERTIFICATE OF BLESSING</h3><p class="meta">M. Consulting · attached to the land agreement of ${n}. Read aloud to the client at signing.</p><div class="cert"><p>Keep this site safe from harm,<br>In the name of those who work here,<br>Do not let the water rise,<br>Until the work is finished,<br>Let the ground be at peace.</p></div>${PH('seal and M\'s signature flourish')}</div></div>`;fx('cert')}
const KEY='KIDUL';let dl=[0,0,0,0,0];
function gate(){const L=v=>String.fromCharCode(65+v);
 $('#pg').innerHTML=`<div class="filep">${BK}<div class="paper"><h3>FAMILY OFFICE RECORDS</h3><p class="meta">Restricted · personnel and heirloom file</p><p>A brass lock holds this folder shut. It takes a five-letter phrase.</p><p class="meta">The phrase is issued with every certificate of blessing from M. Consulting.</p><div class="lock">${dl.map((v,i)=>`<div class="dial" data-i="${i}"><button data-d="1">▲</button><b>${L(v)}</b><button data-d="-1">▼</button></div>`).join('')}</div><p class="meta">Turn each wheel to a letter.</p></div></div>`;fx('gate');
 document.querySelectorAll('.dial button').forEach(b=>b.onclick=()=>{const i=+b.closest('.dial').dataset.i;dl[i]=(dl[i]+ +b.dataset.d+26)%26;sfx('click');
  if(dl.map(L).join('')===KEY){sfx('open');S.solved.key=true;save();pFile('d8');say('YOU','The lock opened. The phrase was the first letters of the blessing, line by line.')}else gate()})}
function pContract(){const n=S.name||'the undersigned',o=()=>{$('#out').innerHTML=S.end==='sign'?PH('ending if the visitor completes the call, 3–4 lines'):S.end?PH('ending if the visitor leaves it unfinished, 3–4 lines'):''};
 $('#pg').innerHTML=`<div class="filep">${BK}<div class="paper"><h3>LAND AGREEMENT · CLAUSE 7</h3><p class="meta">Wibisono Meridian and the family of ${n}</p><p>Clause 7: The customary ceremony shall be completed before works begin.</p><p>It has not been completed. The agreement stays open until it is.</p><p>A pen will not finish it. The call finishes it. Play it from the start, on the bells.</p><div class="bks">${BKS}</div><p><button class="btn" id="hc" style="color:#222;border-color:#222">HEAR THE CALL</button> <button class="btn" id="lu" style="color:#222;border-color:#222">LEAVE IT UNFINISHED</button></p><p class="hand" style="font-size:30px;min-height:46px" id="sg">${S.end==='sign'?n:''}</p><div id="out"></div></div></div>`;fx('contract');
 bells(s=>{if(s.length===5&&s.every((v,i)=>v===MOT[i])){S.end='sign';save();$('#sg').textContent=n;o()}});
 $('#hc').onclick=()=>{const t=cx().currentTime+.1;MOT.forEach((m,k)=>{bell(m,t+k*.55);setTimeout(()=>lit(m),(k*.55+.1)*1000)})};
 $('#lu').onclick=()=>{S.end='open';save();$('#sg').textContent='';o()};o()}
const VW=['The wall','The desk','The cabinet','The corkboard'];
function setV(){$('#strip').style.transform='translateX(-'+S.view*25+'%)';$('#al').style.display=S.view?'':'none';$('#ar').style.display=S.view<3?'':'none';$('#vn').textContent=VW[S.view]}
function pan(d){if(route!=='#/desk')return;S.view=Math.max(0,Math.min(3,S.view+d));setV();sfx('paper')}
function pDesk(){const has=id=>S.objs.includes(id),nw=id=>!S.seen.includes(id)?'<b class="nd"></b>':'',unread=S.msgs.some(id=>!S.mseen.includes(id)),
 anyNew=S.upd.length||S.got.some(id=>!S.seen.includes(id)&&!INIT.includes(id)),pend=S.pend.some(p=>p.id[0]!=='m'),
 mini=S.p.slice(0,15).map((x,i)=>`<i class="mn" style="left:${5+(i%5)*18}%;top:${8+Math.floor(i/5)*30}%;transform:rotate(${(i*7%9)-4}deg)"></i>`).join('');
 $('#pg').innerHTML=`<div id="room"><div id="strip" style="transform:translateX(-${S.view*25}%)">
<div class="pn"><div class="wall"></div><div class="flr"></div>
<button class="ob cal" data-go="#/obj/cal" title="Wall calendar"></button>
<button class="ob clk" data-say="Stopped at 02:09. I wonder if that means something." title="Wall clock"><i class="hh"></i><i class="mh"></i></button></div>
<div class="pn"><div class="wall"></div><div class="dk"></div><div class="lampg"></div>
<button class="ob fls" data-go="#/folders" title="Files">${anyNew?'<b class="nd"></b>':''}<i></i><i></i><i></i></button>
${has('o_pad')?`<button class="ob pad" data-go="#/obj/pad" title="Notepad">${nw('o_pad')}</button>`:''}
${has('o_rec')?`<button class="ob rec" data-go="#/obj/rec" title="Radio recorder"><i class="reel"></i><i class="reel"></i>${nw('o_rec')}</button>`:''}
${S.msgs.length?`<button class="ob tel" data-go="#/messages" title="Telephone">${unread?'<b class="nd"></b>':''}</button>`:''}
${has('o_cmp')?`<button class="ob cmp2" data-go="#/obj/cmp" title="Two sheets">${nw('o_cmp')}</button>`:''}
${cOK()?'<button class="ob agr" data-go="#/contract" title="Land agreement"></button>':''}
${pend?'<div class="ob env2" title="Something is on its way"></div>':''}</div>
<div class="pn"><div class="wall"></div><div class="flr"></div>
<div class="cab"><button class="dr" data-go="#/projects"><span>PROJECTS</span></button><button class="dr" data-go="#/people"><span>STAFF</span></button><button class="dr" id="lk2"><span>FAMILY OFFICE</span><i class="kh"></i></button></div>
<button class="ob frm" data-go="#/cert" title="Framed certificate"><span>CERTIFICATE<br>OF BLESSING</span></button></div>
<div class="pn"><div class="wall"></div><div class="flr"></div><button class="ob cork" data-go="#/board" title="Corkboard">${mini}</button></div>
</div><button class="ar al" id="al">‹</button><button class="ar arr" id="ar">›</button><div id="vn"></div></div>`;
 document.querySelectorAll('#room [data-go]').forEach(b=>b.onclick=()=>{sfx('click');go(b.dataset.go)});
 document.querySelectorAll('#room [data-say]').forEach(b=>b.onclick=()=>say('YOU',b.dataset.say));
 $('#lk2').onclick=()=>{sfx('click');go('#/file/d8')};
 $('#al').onclick=()=>pan(-1);$('#ar').onclick=()=>pan(1);setV()}
function pFolders(){let h='<div class="deskp"><h2>The Files</h2><p class="sub">Whatever the sender has managed to send so far.</p><div class="desk">';
 S.got.filter(id=>!dn(id).pe&&id!=='d8').forEach((id,i)=>{const d=dn(id),nw=!S.seen.includes(id)&&!INIT.includes(id);
  h+=`<a class="fold${nw||S.upd.includes(id)?' isnew':''}" data-r="#/file/${id}" style="--r:${(i*5%7)-3}deg">${nw?'<span class="nw">NEW</span>':S.upd.includes(id)?'<span class="nw">UPDATED</span>':''}${d.n}<small>${d.s}</small></a>`});
 S.pend.filter(p=>p.id[0]!=='m'&&p.id[0]!=='o').forEach(()=>h+='<div class="env">Something is on its way…</div>');
 $('#pg').innerHTML=h+'</div></div>'}
function pFile(id){S.cur=id;if(!S.seen.includes(id)){S.seen.push(id)}S.upd=S.upd.filter(x=>x!==id);save();const d=dn(id);if(id==='d8'&&!S.solved.key)return gate();
 $('#pg').innerHTML=`<div class="filep"><a class="back" data-r="${d.pe?'#/people':'#/folders'}">↓ Back to the ${d.pe?'directory':'files'}</a><div class="paper ${d.c||''}">${d.h()}${ADD.filter(a=>a.d===id&&S.k.includes(a.u)).map(a=>a.h()).join('')}</div></div>`;
 bindH();fx(id)}
function bindH(){document.querySelectorAll('.h').forEach(h=>{if(fl().includes(h.dataset.f))h.classList.add('on');h.onclick=()=>note(h)});document.querySelectorAll('.rd').forEach(r=>r.onclick=()=>r.classList.add('on'))}
function pMessages(){S.cur='msgs';S.mseen=S.msgs.slice();save();$('#pg').innerHTML='<div class="deskp"><h2>Messages</h2><p class="sub">People who have contacted you since you started looking.</p>'+S.msgs.map(id=>{const m=MSGS.find(x=>x.id===id);return `<div class="th"><div class="fr">${m.from}</div>${m.h()}</div>`}).join('')+'</div>';bindH()}
function note(h){const f=h.dataset.f;if(fl().includes(f))return;h.classList.add('on');S.p.push({f,t:h.textContent,s:srcN()});save();upd();say('YOU',FEEL[S.p.length%3]);arm()}
/* board */
const CW=1500,CH=1000,NW=128,NH=100;
function pBoard(){$('#pg').innerHTML='<div class="boardp"><div class="bh"><span>Drag notes to move them. Drag the board to look around. Select a note to remember where you saw it, then a second to join them.</span><span class="zb"><button class="btn" id="z0">−</button><button class="btn" id="z1">+</button><button class="btn" id="zf">FIT</button></span></div><div id="cork"><div id="wrap"><div id="cv"><svg id="sv" width="'+CW+'" height="'+CH+'"></svg></div></div></div></div>';
 const ck=$('#cork'),fit=()=>{S.z=Math.max(.4,Math.min(1,ck.clientWidth/CW,ck.clientHeight/CH));applyZ()};
 S.z=Math.max(.5,Math.min(1,ck.clientWidth/CW));
 $('#z0').onclick=()=>zoom(1/1.25);$('#z1').onclick=()=>zoom(1.25);$('#zf').onclick=fit;
 ck.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();zoom(e.deltaY<0?1.1:.9)}},{passive:false});
 ck.onpointerdown=e=>{if(e.pointerType!=='mouse'||e.target.closest('.pin'))return;const sx=e.clientX,sy=e.clientY,l=ck.scrollLeft,t=ck.scrollTop;ck.setPointerCapture(e.pointerId);ck.onpointermove=ev=>{ck.scrollLeft=l-(ev.clientX-sx);ck.scrollTop=t-(ev.clientY-sy)};ck.onpointerup=()=>{ck.onpointermove=null}};
 applyZ();draw()}
function applyZ(){const w=$('#wrap'),c=$('#cv');if(!w)return;w.style.width=CW*S.z+'px';w.style.height=CH*S.z+'px';c.style.transform='scale('+S.z+')'}
function zoom(m){S.z=Math.max(.4,Math.min(1.6,S.z*m));applyZ()}
function pos(x,i){if(x.x==null){const n=parseInt(x.f.slice(1)),c=i%7,r=Math.floor(i/7);x.x=Math.min(100,3+c*15+(n*7%5));x.y=Math.min(100,4+r*21+(n*11%6))}}
function lines(){const sv=$('#sv'),c=$('#cv');if(!sv)return;let h='';const ctr=f=>{const e=c.querySelector('.pin[data-f="'+f+'"]');return e?[e.offsetLeft+e.offsetWidth/2,e.offsetTop+2]:null};
 const ln=(a,b,cl)=>{const p=ctr(a),q=ctr(b);if(p&&q)h+='<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" class="'+cl+'"/>'};
 S.k.forEach(id=>{const k=K.find(z=>z[0]===id);ln(k[1],k[2],'ok')});if(S.tmp)ln(S.tmp[0],S.tmp[1],'bad');sv.innerHTML=h}
function drag(el,x){el.onpointerdown=e=>{const sx=e.clientX,sy=e.clientY,l0=el.offsetLeft,t0=el.offsetTop;let mv=0;el.setPointerCapture(e.pointerId);
 el.onpointermove=ev=>{const dx=(ev.clientX-sx)/S.z,dy=(ev.clientY-sy)/S.z;if(Math.abs(dx)+Math.abs(dy)>5)mv=1;if(mv){el.style.left=Math.max(0,Math.min(CW-NW,l0+dx))+'px';el.style.top=Math.max(0,Math.min(CH-NH,t0+dy))+'px';lines()}};
 el.onpointerup=()=>{el.onpointermove=null;if(mv){x.x=el.offsetLeft/(CW-NW)*100;x.y=el.offsetTop/(CH-NH)*100;save();arm()}else pick(x.f)}}}
function draw(){const c=$('#cv');if(!c)return;c.querySelectorAll('.pin').forEach(e=>e.remove());
 S.p.forEach((x,i)=>{pos(x,i);const el=document.createElement('div');el.className='pin'+(S.sel===x.f?' sel':'');el.dataset.f=x.f;
  el.style.left=x.x/100*(CW-NW)+'px';el.style.top=x.y/100*(CH-NH)+'px';el.style.transform='rotate('+((parseInt(x.f.slice(1))*7)%7-3)+'deg)';
  el.innerHTML='<i class="tack"></i><div class="tx">'+x.t+'</div><small>'+x.s+'</small>';drag(el,x);c.appendChild(el)});lines()}
function upd(){$('#act').textContent=ACT[act()];$('#dd').style.display=(S.upd.length||S.got.some(id=>!S.seen.includes(id)&&!INIT.includes(id)))?'inline-block':'none';$('#cl').style.display=cOK()?'':'none';$('#ml').style.display=S.msgs.length?'':'none';$('#md').style.display=S.msgs.some(id=>!S.mseen.includes(id))?'inline-block':'none';
 $('#fc').textContent=S.p.length;$('#ink').style.opacity=Math.min(.85,S.p.length*.03+S.k.length*.07);draw()}
function pick(f){if(!S.sel){S.sel=f;draw();const r=RC[f];say('YOU',r[0],['Take me there',()=>go(r[1]==='msgs'?'#/messages':r[1][0]==='o'?'#/obj/'+r[1].slice(2):'#/file/'+r[1])]);return}
 if(S.sel===f){S.sel=null;draw();return}
 const a=S.sel,k=K.find(q=>!S.k.includes(q[0])&&((q[1]===a&&q[2]===f)||(q[2]===a&&q[1]===f)));S.sel=null;
 if(k){S.k.push(k[0]);if(k[3])S.pend.push({id:k[3],at:Date.now()+DELAY});
 MSGS.filter(m=>m.u===k[0]).forEach(m=>S.pend.push({id:m.id,at:Date.now()+MD}));
 const ups=ADD.filter(a=>a.u===k[0]);ups.forEach(a=>{if(!S.upd.includes(a.d))S.upd.push(a.d)});save();upd();say('YOU',k[4]);
 say('SENDER',ups.length?'Something in a file you already read has changed. Look again.':k[3]?'You are getting somewhere. Give me about a minute. There may be more.':'Good. Keep going.')}
 else{const dup=S.k.some(i=>{const q=K.find(z=>z[0]===i);return(q[1]===a&&q[2]===f)||(q[2]===a&&q[1]===f)});draw();
  if(dup)say('YOU','I have already joined those.');else{say('YOU','No, those two don\'t seem to relate.');S.tmp=[a,f];lines();setTimeout(()=>{S.tmp=null;lines()},1400)}}arm()}
setInterval(()=>{let ch=0,mm=null;S.pend=S.pend.filter(p=>{if(Date.now()>=p.at){if(p.id[0]==='m'){S.msgs.push(p.id);mm=MSGS.find(m=>m.id===p.id)}else if(p.id[0]==='o'){S.objs.push(p.id);ch=1}else{S.got.push(p.id);ch=1}return false}return true});
 if(ch||mm){save();if(route==='#/desk')pDesk();if(route==='#/folders')pFolders();ping();upd();if(mm)say(mm.from.toUpperCase(),mm.first,null,'np');else say('SENDER','Another one came through. Have a look at the desk.',null,'np')}chkCmp()},1000);
/* idle hints */
function clr(){document.querySelectorAll('.pulse').forEach(e=>e.classList.remove('pulse'))}
function pairable(){return K.some(q=>!S.k.includes(q[0])&&fl().includes(q[1])&&fl().includes(q[2]))}
function nextBell(){let n=0;for(let m=Math.min(kb.length,4);m>0;m--){if(kb.slice(-m).every((v,i)=>v===MOT[i])){n=m;break}}return MOT[n]}
function tgtP(){const q=s=>document.querySelector(s);
 if(route==='#/contract')return q('.bk[data-i="'+nextBell()+'"]');
 if(route==='#/file/d8'&&!S.solved.key){const i=[0,1,2,3,4].find(i=>dl[i]!==KEY.charCodeAt(i)-65);return i===undefined?null:q('.dial[data-i="'+i+'"]')}
 if(route==='#/board'){const ok=k=>!S.k.includes(k[0])&&fl().includes(k[1])&&fl().includes(k[2]);
  if(S.sel){const k=K.find(k=>ok(k)&&(k[1]===S.sel||k[2]===S.sel));return k?q('.pin[data-f="'+(k[1]===S.sel?k[2]:k[1])+'"]'):null}
  const k=K.find(ok);return k?[q('.pin[data-f="'+k[1]+'"]'),q('.pin[data-f="'+k[2]+'"]')]:null}
 if(!route.startsWith('#/obj/'))return undefined;
 const o=route.slice(6);
 if(S.solved[o])return null;
 if(o==='rec')return heard?q('.bk[data-i="'+(kb[kb.length-1]===5?1:5)+'"]'):null;
 if(o==='pad')return null;
 if(o==='cmp')return null;
 if(o==='cal')return null;
 return null}
function objMsg(l){const o=route.slice(6),n=S.cal.length;
 if(o==='cal')return n?(l?'I think the security log lists earlier incidents too. '+n+' of 3 marked.':'I have marked '+n+' of 3. Maybe the other dates are in the files.'):(l?'Maybe the incident report, the Kalimas summary or the security log..?':'I think the dates are written in the files somewhere.');
 if(o==='pad')return padCov<.25?(l?'Maybe if I keep the button held and rub slowly..?':'Maybe if I rub across the page, like a pencil over paper..?'):(l?'The writing sits in rows. Maybe I should rub each row until it is dark.':'Something is showing. Maybe I should keep going.');
 if(o==='rec')return !heard?'Maybe I should listen to the recording first.':(kb[kb.length-1]===5?'One more bell, I think.':(l?'I think I remember which bell comes next.':'The phrase plays three times, but the third one stops early. Maybe I can finish it..?'));
 return l?'I think one of the rows is missing entirely.':'I have found '+cmpF.length+' of 3. Maybe I should look for rows that do not match.'}
function gMsg(l){return l?'Maybe the first letters of each line of the certificate..? It is framed on the wall.':'I think the phrase comes from M. Consulting. There is a certificate of blessing hanging in the room.'}
function tgt(){const z=tgtP();return z===undefined?null:z}
function tgtOld(){if(route==='#/projects')return $('#toDesk');if(route==='#/messages')return document.querySelector('.h:not(.on)');if(route.startsWith('#/file'))return document.querySelector('.h:not(.on)');
 if(route==='#/board'){if(!pairable())return null;const q=K.find(q=>!S.k.includes(q[0])&&fl().includes(q[1])&&fl().includes(q[2]));return document.querySelector('.pin[data-f="'+q[1]+'"]')}
 return document.querySelector('.isnew')||(pairable()?document.querySelector('[data-r="#/board"]'):document.querySelector('.fold'))}
function msg(l){const r=route;
 if(r.startsWith('#/obj/'))return objMsg(l);
 if(r==='#/file/d8'&&!S.solved.key)return gMsg(l);
 if(r==='#/projects')return 'Maybe I should read about each project, then step back into the room.';
 if(r==='#/messages')return 'Maybe I should write down whatever stands out in these.';
 if(r==='#/cert')return l?'I think the first letters spell something.':'Maybe I should read how each line begins..?';if(r==='#/people')return 'I think these details only make sense next to the other files.';
 if(r==='#/contract')return l?'I think I remember which bell comes next.':'Maybe I should play the call from the start..? I do not have to decide yet.';
 if(r==='#/board'){if(S.sel){const k=K.find(k=>!S.k.includes(k[0])&&(k[1]===S.sel||k[2]===S.sel)&&fl().includes(k[1])&&fl().includes(k[2]));return k?'This note belongs with another one, I think.':'I do not think this one joins with anything yet.'}
  return pairable()?(l?'Some of these notes agree with each other, or disagree. Maybe I should join two.':'A few of these feel connected. Maybe I should try joining two.'):'Maybe I should go back and read more before I join anything.'}
 if(r.startsWith('#/file'))return document.querySelector('#pg .h:not(.on)')?(l?'Times, amounts, names... I think the odd details are in there.':'Some of these sentences feel off. Maybe I should click the ones that stand out.'):'I think I have what this one has. Maybe another file..?';
 if(r==='#/folders')return 'I think I have not opened everything yet.';
 return pairable()?(l?'The corkboard on the wall. Maybe I should line these up there.':'I have a few things that feel connected. Maybe the board..?'):(l?'I think something new may have come in. Maybe I should check the files.':'Maybe I should look around the room.')}
function arm(){clearTimeout(t1);clearTimeout(t2);clearTimeout(t3);clr();if(!S.entered||route==='#/')return;
 t1=setTimeout(()=>{[].concat(tgt()||[]).filter(Boolean).forEach(e=>e.classList.add('pulse'))},60000);
 t2=setTimeout(()=>say('YOU',msg(0),null,'h'),75000);t3=setTimeout(()=>say('YOU',msg(1),null,'h'),150000)}
['click','touchstart','scroll','keydown'].forEach(e=>addEventListener(e,arm,{passive:true}));
addEventListener('mousemove',e=>{MX=e.clientX;MY=e.clientY;place();const l=$('#lamp');l.style.setProperty('--lx',e.clientX+'px');l.style.setProperty('--ly',e.clientY+'px')},{passive:true});
$('#gear').onclick=()=>$('#set').classList.toggle('on');$('#bk').onclick=back;
let rt=0;$('#rst').onclick=()=>{if(!rt){$('#rst').textContent='Click again to erase all progress';rt=setTimeout(()=>{rt=0;$('#rst').textContent='Reset progress'},4000)}else{try{localStorage.removeItem('uc4')}catch(e){}location.reload()}};
document.addEventListener('click',e=>{if(!e.target.closest('#set,#gear'))$('#set').classList.remove('on')});
addEventListener('keydown',e=>{if(e.key==='Escape'&&route!=='#/desk'&&route!=='#/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))back()});
addEventListener('keydown',e=>{if(route==='#/desk'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){if(e.key==='ArrowLeft')pan(-1);if(e.key==='ArrowRight')pan(1)}});
render(location.hash.startsWith('#/')?location.hash:(S.entered?'#/desk':'#/'));
