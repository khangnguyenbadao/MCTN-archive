// MCTN Match Simulator 1.0 — independent sandbox, no writes to archive data.
;(()=>{
'use strict'
function simulatorModel(clubs,random=Math.random){
const plans=['Cân bằng','Kiểm soát','Phản công','Gây áp lực cao','Phòng ngự thấp']
const profiles={
'Drogba x Neymar XI':[.12,.03,2,'Olise tạt từ phải, Drogba làm tường cho Ballack băng lên.'],
'MCTN':[.08,.02,0,'Baggio nhận bóng giữa hai tuyến, Raphinha kéo giãn cánh phải để CR7 xâm nhập vòng cấm.'],
'Messi XI':[.14,.05,1,'Messi lùi nhận bóng, nhường đường cho Vinícius Jr. và Yamal cắt vào.'],
'Zidane XI':[.04,.16,1,'Modrić và Zidane tạo quân số vượt trội ở giữa sân. Hai biên cần hậu vệ dâng cao.'],
'Henry XI':[.17,-.03,2,'Henry đột phá từ trái. Cubarsí và Gabriel dễ bị cô lập nếu mất bóng khi dâng đội hình.'],
'Maldini XI':[-.17,-.05,4,'Ba trung vệ bảo vệ khu cấm địa. Eto’o chờ thời cơ sau lưng hàng thủ.'],
'Eusébio–Kempes XI':[.12,.02,0,'Laudrup tìm hai tiền đạo qua trung lộ. Hai hậu vệ cánh gánh phần lớn nhiệm vụ mở biên.'],
'Kaká × Shevchenko XI':[.10,.06,2,'Gattuso thu hồi bóng để Kaká tăng tốc. Shevchenko canh khoảng trống giữa hai trung vệ.'],
'Pelé XI':[.18,.01,1,'Garrincha giữ chiều rộng để Pelé và Rivaldo phối hợp trong hành lang trái.'],
'Maradona XI':[.16,.04,1,'Maradona điều phối sau cặp Romário và Haaland. Rijkaard phải bảo vệ khoảng trống sau lưng.'],
'Cruyff × Beckenbauer XI':[.09,.08,3,'Cruyff kéo trung vệ ra khỏi vị trí, Salah và Neymar cắt vào từ hai biên.'],
'Lewandowski XI':[.08,.01,3,'Ribéry và Robben bó vào. Müller khai thác bóng hai quanh Lewandowski.'],
'Gullit–Totti XI':[.08,.04,0,'Gullit băng lên từ tuyến hai, Totti tìm Lukaku hoặc đổi cánh cho Bale.'],
'Rooney XI':[.08,.03,3,'Rooney lùi làm tường cho Lampard băng lên. Kroos có thể chuyển hướng sang Figo.'],
'Kane XI':[.12,.01,2,'Kane kéo trung vệ theo mình, Son chạy chéo vào khoảng trống.'],
'R9 XI':[.2,.02,2,'Pedri và Özil tìm đường đưa Ronaldo Nazário vào thế đối mặt.']
}
const list=clubs.filter(t=>t.rows?.flat().length===11&&!/lịch sử/i.test(t.name))
const form={'Messi XI':28,'MCTN':25,'Zidane XI':23,'Maldini XI':20,'Kaká × Shevchenko XI':19,'Eusébio–Kempes XI':18,'Henry XI':15}
function side(index,plan,peak=false,vsDrogba=false,leftWing="Gordon"){
 let t=list[index],p=profiles[t.name]||[0,0,0,t.philo]
 let has=peak&&t.name==='MCTN'&&t.strongestLineupSeason20
 let rating=has?has.rating:t.rating,rows=has?has.rows:t.rows
 if(vsDrogba&&t.name==='Cruyff × Beckenbauer XI'){rows=rows.map(row=>row.map(v=>v==='Neymar'?'Cánh trái HL':v));p=[...p.slice(0,3),'Cruyff lùi sâu, Salah xâm nhập. Vị trí cánh trái chờ chốt sau khi Neymar ra đi.']}
 if(vsDrogba&&t.name==='Kane XI'){rows=rows.map(row=>row.map(v=>v==='Michael Olise'?'RW chờ chốt':v));p=[...p.slice(0,3),'Kane lùi sâu, Son chạy cắt vào trong.']}
 if(t.name==='Rooney XI'&&leftWing==='Kvaratskhelia'){rows=rows.map(r=>r.map(n=>n==='Gordon'?leftWing:n));p=[...p.slice(0,3),'Kvaratskhelia cắt từ trái vào giữa để bật tường với Rooney.']}
 const names=rows.flat(),front=rows[0],def=rows.at(-2),pts=form[t.name]
 const players=names.map((name,i)=>{
 const striker=front.includes(name),back=def.includes(name),keeper=i===10
 let finish=/^(CR7|Messi|Ronaldo Nazário|Henry|Lewandowski|Haaland|Romário|Harry Kane|Shevchenko|Van Basten|Pelé|Eusébio|Romelu Lukaku)$/.test(name)
 let creator=/^(Baggio|Zidane|Kaká|Ronaldinho|Michael Laudrup|Maradona|Messi|Zico|Figo|Mesut Özil|Francesco Totti|De Bruyne|Cruyff|Bergkamp|Modrić|Rui Costa)$/.test(name)
 let wing=/Gordon|Kvaratskhelia|Raphinha|Yamal|Salah|Neymar|Garrincha|Bale|Robben|Ribéry|Saka|Vinícius|Hazard|Olise|Rodrygo|Son Heung/.test(name)
 let target=/CR7|Haaland|Kane|Lukaku|Lewandowski|Van Basten|Gullit/.test(name)
 return {name,back,keeper,target,finish,creator,wing,shoot:keeper?0:back ? 0.38:finish?6:wing?3.4:striker?3.6:creator?2.6:rows[1].includes(name)?2:1,pass:keeper ? 0.08:creator?5:wing?3:back?1:striker?1.3:2}
 })
 return {...t,rows,rating,players,plan:plan??p[2],natural:p[2],tip:p[3],pts,boost:pts==null?0:(pts-20)*.012,att:rating+p[0]-(has ? 0.05:0),mid:rating+p[1],def:rating-p[0]-p[1]+(has ? 0.1:0)}
}
function matchup(a,b){
 let x=a.plan,y=b.plan
 const edge=x===2&&y===3?[.16,'Các pha chạy chỗ sau lưng hàng thủ dâng cao mở ra cơ hội phản công.']:
 x===1&&y===4?[.06,'Có thời gian luân chuyển bóng trước khối thấp, nhưng phải kiên nhẫn tìm đường vào vòng cấm.']:
 x===3&&y===1?[.09,'Áp sát sớm có thể buộc đối phương mất bóng khi triển khai ngắn.']:
 x===4&&y===2?[.08,'Lùi sâu hạn chế khoảng trống cho đối phương phản công.']:
 x===2&&y===1?[.08,'Đối thủ giữ bóng nhiều, tạo cơ hội chuyển trạng thái khi đoạt lại bóng.']:
 x===3&&y===2?[-.09,'Khoảng trống sau lưng tuyến pressing dễ bị khai thác.']:
 y===4?[-.05,'Đối phương lùi sâu khiến các pha xâm nhập trung lộ khó hơn.']:
 [0,'Chưa có lợi thế khắc chế rõ rệt từ hai cách tiếp cận.']
 return {bonus:edge[0]+(x===a.natural ? 0.045:0),text:edge[1]}
}
function rates(pair,minute,home){
 const power=pair.map((a,i)=>{
 let tired=a.plan===3?Math.max(0,(minute-55)/35):0
 return {attack:a.att+a.boost+matchup(a,pair[1-i]).bonus+[0,.02,.055,.12,-.19][a.plan]-.18*tired,
 defense:a.def+a.boost+[0,.025,.04,-.09,.16][a.plan]-.19*tired,
 mid:a.mid+a.boost+[0,.32,-.22,.19,-.35][a.plan]-.24*tired}
 })
 let field=home ? 0.075:0
 let pos=.5+.18*(power[0].mid-power[1].mid+field)
 return power.map((p,i)=>{
 const q=power[1-i],share=i?1-pos:pos,d=p.attack-q.defense+(i?-field:field)
 return {share,shot:Math.min(.53,.229*Math.exp(.54*d)*Math.pow(.5/share,.52)),quality:Math.exp(.32*d)}
 })
}
function start(pair,home){
 return {pair:[...pair],home,min:0,log:[],stats:pair.map(t=>({goals:0,shots:0,target:0,xg:0,ball:0,ratings:t.players.map(()=>6.4)})),cache:[rates(pair,1,home),rates(pair,90,home)]}
}
function change(m,i,plan){
 const a=m.pair[i];m.pair[i]={...a,plan}
 m.cache=[rates(m.pair,1,m.home),rates(m.pair,90,m.home)]
 m.log.push([m.min,i,'plan',a.name+' chuyển sang '+plans[plan].toLowerCase()+'.'])
}
function choose(players,weight,omit=-1){
 const w=players.map((p,i)=>i===omit?0:p[weight])
 let n=random()*w.reduce((a,b)=>a+b,0)
 const index=w.findIndex(v=>(n-=v)<0);return index<0?w.findIndex(v=>v>0):index
}
function tick(m,fast=false){
 if(m.min>=90)return
 const minute=++m.min,phase=Math.max(0,(minute-55)/35)
 const val=(i,k)=>m.cache[0][i][k]*(1-phase)+m.cache[1][i][k]*phase
 const i=random()<val(0,'share')?0:1,j=1-i,a=m.pair[i],b=m.pair[j],s=m.stats[i],r=m.stats[j]
 s.ball++
 if(random()>=val(i,'shot'))return
 const k=choose(a.players,'shoot'),p=a.players[k],g=b.players[10].name
 const x=random(),base=x<.29 ? 0.04:x<.74 ? 0.096:x<.94 ? 0.19:.34
 const xg=Math.min(.75,base*val(i,'quality')*(p.finish?1.09:1))
 const roll=random(),goal=roll<xg,on=roll<xg+(1-xg)*.26
 s.shots++;s.xg+=xg;if(on)s.target++
 if(goal)s.goals++
 if(fast)return
 const move=x<.29?'sút xa':x>.94?'dứt điểm khi đối mặt':p.target&&x>.6?'đánh đầu':p.wing?'cắt vào rồi cứa lòng':p.creator?'đặt lòng vào góc xa':'dứt điểm một chạm'
 let text=p.name+' '+move
 if(goal){
 let helper=random()<.8?choose(a.players,'pass',k):-1
 if(helper>=0)s.ratings[helper]+=.68
 s.ratings[k]+=1.15;r.ratings[10]-=.32
 b.players.forEach((v,l)=>{if(v.back)r.ratings[l]-=.14})
 text+=' thành bàn.'+(helper>=0?' Kiến tạo · '+a.players[helper].name:'')
 }else if(on){r.ratings[10]+=.16+xg*.58;text+=', '+g+' cứu thua.'}
 else{s.ratings[k]-=xg*.55;text+=random()<.5?' chệch cột.':' vọt xà.'}
 m.log.push([minute,i,goal?'goal':on?'save':'miss',text,goal?m.stats.map(t=>t.goals).join('–'):''])
}
function finish(m,fast=false){while(m.min<90)tick(m,fast);return m}
function predict(pair,home){
 const wins=[0,0,0],scores={},goals=[0,0]
 for(let n=0;n<1000;n++){
 const [a,b]=finish(start(pair,home),true).stats.map(t=>t.goals)
 wins[a>b?0:a===b?1:2]++;goals[0]+=a;goals[1]+=b
 const key=a+'–'+b;scores[key]=(scores[key]||0)+1
 }
 return {wins,goals:goals.map(n=>n/1000),scores:Object.entries(scores).sort((a,b)=>b[1]-a[1]).slice(0,5)}
}
return {plans,list,side,matchup,start,change,tick,finish,predict}
}
function mount(E,root){
const find=id=>root.querySelector('#sm'+id)
const sides=[0,1],fmt=(n,d=2)=>n.toFixed(d).replace('.',','),pct=n=>fmt(n/10,1)+'%'
const opts=(arr,x)=>arr.map((t,i)=>`<option value="${i}" ${i===x?'selected':''}>${esc(t)}</option>`).join('')
const button=(id,label,primary=false)=>`<button type="button" id="sm${id}" class="btn ${primary?'':'secondary'}">${label}</button>`
const ids=[0,E.list.findIndex(t=>t.name==='Maldini XI')]
const localKey='mctn.sandbox.v1'
let match=null,timer=null,view='setup',saved=[]
try{const v=JSON.parse(localStorage.getItem(localKey));if(Array.isArray(v))saved=v.filter(x=>typeof x==='string').slice(0,20)}catch{}
root.innerHTML=`
<div class="smTop"><div><div class="eyebrow">MCTN　/　Phòng chiến thuật</div><h2>Match Simulator</h2></div><div class="smFlag">SANDBOX　·　90 PHÚT</div></div>
<div class="smArena">
<div class="smDuel">${sides.map(i=>`<div class="smSide"><label for="smTeam${i}" id="smLabel${i}">Đội ${i+1}</label><select id="smTeam${i}">${opts(E.list.map(t=>t.name),ids[i])}</select><div id="smMeta${i}"></div></div>`).join('')}
<div class="smCenter"><small id="smTime">TRƯỚC TRẬN</small><strong id="smScore" aria-live="polite">VS</strong><button type="button" id="smSwap" aria-label="Đổi vị trí hai đội">⇄ Đổi bên</button></div></div>
<div class="smSetup">
<label>Sân đấu<select id="smField"><option value="0">Trung lập</option><option value="1">Sân nhà đội 1</option></select></label>
<label id="smLWBox">Cánh trái Rooney XI<select id="smLW"><option>Gordon</option><option>Kvaratskhelia</option></select></label><label id="smVariant">Hàng thủ MCTN<select id="smPeak"><option value="0">Thuram – Hakimi · 9,50</option><option value="1">Baresi – Thuram · 9,55</option></select></label>
</div></div>
<div class="smActions" id="smActions">${button('Quick','⚡ Mô phỏng nhanh',true)}${button('Live','▶ Trực tiếp')}${button('Forecast','Dự đoán 1.000 trận')}${button('Manual','Nhập từ FC Mobile')}</div>
<div class="smActions" id="smControls" hidden>${button('Pause','Tạm dừng',true)}<select id="smSpeed" aria-label="Tốc độ trực tiếp"><option value="900">×1</option><option value="450" selected>×2</option><option value="150">×6</option></select>${button('End','Đến hết trận')}${button('Stop','Bỏ trận thử')}</div>
<div id="smInfo" role="status"></div>
<div class="smPlans">${sides.map(i=>`<label><span id="smName${i}"></span><select id="smPlan${i}"></select></label>`).join('')}</div>
<div id="smOutput"></div>
<div class="smActions" id="smAfter" hidden>${button('Keep','Lưu vào sổ trận thử')}${button('Reset','Trở lại trước trận')}</div>
<div id="smReview"></div>
<details class="smPanel"><summary>Đội hình xuất phát</summary><div class="smCols" id="smTeams"></div></details>
<details class="smPanel"><summary id="smCount"></summary><div id="smHistory"></div></details>
<details class="smPanel"><summary>Cách tính và giới hạn</summary>
<p>15 CLB hiện tại có đủ 11 cầu thủ. Điểm đội hình lấy từ MCTN Archive. Ba tuyến, sở trường cầu thủ và tương tác chiến thuật là ước tính của mô hình. Phong độ dùng điểm AE vòng 11–20, cộng 0,012 cho mỗi điểm vượt 20 hoặc trừ tương ứng nếu thấp hơn. CLB thiếu dữ liệu được giữ trung tính.</p>
<p>Mỗi phút có một lần tranh quyền kiểm soát. Sức mạnh tuyến giữa và lối chơi ảnh hưởng thời lượng giữ bóng. Chênh lệch công – thủ, phong độ và sân nhà tác động số cú sút cùng xG (xác suất ghi bàn của từng cơ hội). Pressing cao hao sức sau phút 55. Điểm cầu thủ dựa trên các tình huống mô phỏng.</p>
<p>Mỗi lần dự đoán chạy lại 1.000 trận độc lập trong 90 phút. Tần suất có thể dao động. Chưa tính hiệp phụ, luân lưu, thẻ, thay người hoặc chấn thương. Kết quả thử và tỷ số nhập tay chỉ được lưu trong trình duyệt khi bạn chọn lưu. Không thay đổi BXH hay lịch sử chính thức.</p></details>`
const field=()=>find('Field').value==='1'
const pair=()=>ids.map((v,i)=>E.side(v,+find('Plan'+i).value,find('Peak').value==='1',E.list[ids[1-i]].name==='Drogba x Neymar XI',find('LW').value))
function initPlan(i){find('Plan'+i).innerHTML=opts(E.plans,E.side(ids[i]).natural)}
function meter(title,left,right,a,b){
 const ratio=(a+b)?100*a/(a+b):50
 return `<div class="smMeter"><div><strong>${left}</strong><span>${title}</span><strong>${right}</strong></div><div class="smTrack"><i style="width:${ratio}%"></i></div></div>`
}
function review(){
const p=pair()
find('LWBox').hidden=!p.some(t=>t.name==='Rooney XI');find('Variant').hidden=!p.some(t=>t.name==='MCTN')
sides.forEach(i=>{
 let t=p[i]
 find('Team'+i).value=ids[i]
 Array.from(find('Team'+i).options).forEach(o=>o.disabled=+o.value===ids[1-i])
 find('Label'+i).textContent=field()?(i?'Đội khách':'Chủ nhà'):'Đội '+(i+1)
 find('Meta'+i).innerHTML=`<span class="smFull">${esc(t.name)}</span>${esc(t.form)}　·　<b>${fmt(t.rating)}</b>`
 find('Name'+i).textContent=t.name+' · Chiến thuật'
})
find('Review').innerHTML=`<div class="smPanel"><div class="smTitle"><h3>Tương quan chiến thuật</h3><small>Ước tính theo đội hình</small></div><div class="smCompare">${p.map((a,i)=>`<article><strong>${esc(a.name)}</strong><p>${esc(a.tip)}</p><p>${esc(E.matchup(a,p[1-i]).text)}</p><small>${a.pts!=null?'10 vòng AE · '+a.pts+'/30 điểm':'Phong độ · Trung tính'}${a.plan===3?' · Hao sức cuối trận':''}</small></article>`).join('')}<div class="smBars">${[['att','Tấn công'],['mid','Tuyến giữa'],['def','Phòng ngự']].map(([k,t])=>meter(t,fmt(p[0][k]),fmt(p[1][k]),p[0][k]-8,p[1][k]-8)).join('')}<small>Thang so sánh từ 8 đến 10</small></div></div></div>`
find('Teams').innerHTML=p.map(a=>`<div><h3>${esc(a.name)}</h3>${pitch(a,true)}</div>`).join('')
}
function lock(on){
 for(const id of ['Team0','Team1','Field','Peak','Swap'])find(id).disabled=on
 find('Actions').hidden=on;find('Controls').hidden=!on
}
function score(time,goals){
 find('Time').textContent=time;find('Score').textContent=goals?goals.join(' – '):'VS'
}
function stopTimer(){clearInterval(timer);timer=null}
function reset(){
 stopTimer();match=null;view='setup';lock(false)
 score('TRƯỚC TRẬN');find('Output').innerHTML='';find('Info').textContent='Chọn hai đội và chiến thuật. Kết quả thử không ảnh hưởng lịch sử chính thức.'
 find('After').hidden=true;find('Keep').disabled=false;find('Keep').hidden=false
 review()
}
function predict(){
 reset();view='forecast';const p=pair(),r=E.predict(p,field())
 score('1.000 TRẬN')
 find('Info').textContent='Tần suất sau 90 phút · Mỗi lần dự đoán tạo một mẫu mới.'
 find('Output').innerHTML=`<div class="smPanel"><h3>Xác suất kết quả</h3><div class="smOdds">${r.wins.map((n,i)=>`<div><strong>${pct(n)}</strong>${esc([p[0].name,'Hòa',p[1].name][i])}<small>${n} trận</small></div>`).join('')}</div><div class="smTrack">${r.wins.map(n=>`<i style="width:${n/10}%"></i>`).join('')}</div><div class="smTitle"><b>Bàn trung bình</b><strong>${r.goals.map(n=>fmt(n)).join('　–　')}</strong></div><div class="smFreq">${r.scores.map(([s,n])=>`<div><b>${s}</b><small>${pct(n)}</small></div>`).join('')}</div><small>5 tỷ số thường gặp nhất · Đội 1 đứng trước</small></div>`
 find('After').hidden=false;find('Keep').hidden=true
}
function render(){
 const m=match,done=m.min===90,st=m.stats
 score(done?'HẾT TRẬN':m.min+'′'+(timer?'':' · DỪNG'),st.map(t=>t.goals))
 const pos=m.min?Math.round(100*st[0].ball/m.min):50
 const stats=[meter('Kiểm soát',pos+'%',100-pos+'%',pos,100-pos),...[['shots','Cú sút'],['target','Trúng đích'],['xg','xG']].map(([k,t])=>{
 const [a,b]=st.map(s=>s[k]);return meter(t,k==='xg'?fmt(a):a,k==='xg'?fmt(b):b,a,b)
 })].join('')
 const log=m.log.slice().reverse().map(([min,i,type,msg,res])=>`<div class="smLine ${type==='goal'?'smGoal':''}"><b>${min}′</b><div><small>${esc(m.pair[i].name)} · ${{goal:'BÀN THẮNG',save:'Cú sút bị cản',plan:'Chiến thuật',miss:'Dứt điểm'}[type]} ${res||''}</small>${esc(msg)}</div></div>`).join('')
 let awards=''
 if(done){
 const players=m.pair.map((t,i)=>t.players.map((p,k)=>({name:p.name,team:t.name,rate:Math.min(10,st[i].ratings[k]+((p.back||p.keeper)&&!st[1-i].goals ? 0.65:0))})).sort((a,b)=>b.rate-a.rate))
 const best=players.flat().sort((a,b)=>b.rate-a.rate)[0]
 awards=`<div class="smPanel"><div class="eyebrow">Cầu thủ nổi bật · ${fmt(best.rate,1)} / 10</div><h3>${esc(best.name)} · ${esc(best.team)}</h3><details><summary>Điểm của 22 cầu thủ</summary><div class="smCols">${players.map(pp=>`<div><b>${esc(pp[0].team)}</b>${pp.map(v=>`<div class="smRate"><span>${esc(v.name)}</span><b>${fmt(v.rate,1)}</b></div>`).join('')}</div>`).join('')}</div></details></div>`
 }
 find('Output').innerHTML=`<div class="smCols"><div class="smPanel"><h3>Thống kê</h3>${stats}</div><div class="smPanel"><h3>Diễn biến · Mới nhất</h3><div class="smLog">${log||'Chưa có pha dứt điểm.'}</div></div></div>${awards}`
 if(done){
 stopTimer();view='done';lock(false);find('After').hidden=false
 const [a,b]=st
 const win=a.goals===b.goals?'Hai đội hòa nhau':m.pair[+(b.goals>a.goals)].name+' thắng'
 find('Info').textContent=win+' sau 90 phút. '+(a.xg===b.xg?'Hai đội có cùng xG.':m.pair[+(b.xg>a.xg)].name+' tạo ra tổng xG cao hơn.')
 }
}
function pause(){
 stopTimer();find('Pause').textContent='▶ Tiếp tục';find('Info').textContent='Đã tạm dừng. Bạn có thể thay đổi chiến thuật hai đội.';render()
}
function run(){
 stopTimer();find('Pause').textContent='Tạm dừng';find('Info').textContent='Trực tiếp · Đổi chiến thuật sẽ tự tạm dừng trận đấu.'
 timer=setInterval(()=>{E.tick(match);render()},+find('Speed').value);render()
}
function play(live){
 reset();match=E.start(pair(),field())
 if(live){view='live';lock(true);run()}else{E.finish(match);render()}
}
function manual(){
 reset();view='manual'
 find('Output').innerHTML=`<form class="smPanel" id="smForm"><h3>Kết quả FC Mobile · 90 phút</h3><div class="smCols">${pair().map((t,i)=>`<label>${esc(t.name)}<input type="number" required min="0" max="99" step="1" id="smGoals${i}" inputmode="numeric" placeholder="Số bàn"></label>`).join('')}</div><button class="btn" type="submit">Xác nhận tỷ số thử</button></form>`
 find('Form').onsubmit=e=>{
 e.preventDefault()
 const goals=sides.map(i=>+find('Goals'+i).value)
 score('FC MOBILE',goals);match={pair:pair(),stats:goals.map(goals=>({goals}))}
 find('Output').innerHTML='';find('Info').textContent='Đã nhập tỷ số. Chọn lưu nếu muốn giữ trên thiết bị này.';find('After').hidden=false
 }
}
function history(){
 find('Count').textContent='Sổ trận thử · '+saved.length+' / 20 trận gần nhất'
 find('History').innerHTML=saved.map(s=>`<p>${esc(s)}</p>`).join('')||'<p>Chưa có trận thử nào được lưu trên thiết bị này.</p>'
}
function keep(){
 if(!match)return
 let p=match.pair
 const line=new Date().toLocaleString('vi-VN')+' · '+(view==='manual'?'FC Mobile':'Mô phỏng')+' · '+p[0].name+' '+match.stats.map(t=>t.goals).join('–')+' '+p[1].name
 const next=[line,...saved].slice(0,20)
 try{localStorage.setItem(localKey,JSON.stringify(next));saved=next;history();find('Keep').disabled=true;find('Info').textContent='Đã lưu vào sổ trận thử trên trình duyệt này.'}
 catch{find('Info').textContent='Trình duyệt không cho phép lưu trên thiết bị.'}
}
sides.forEach(i=>{
 initPlan(i)
 find('Team'+i).onchange=e=>{ids[i]=+e.target.value;initPlan(i);reset()}
 find('Plan'+i).onchange=e=>{
 if(view==='live'){E.change(match,i,+e.target.value);pause();review()}else reset()
 }
})
find('Swap').onclick=()=>{const a=sides.map(i=>find('Plan'+i).value);ids.reverse();sides.forEach(i=>{find('Plan'+i).value=a[1-i]});reset()}
find('LW').onchange=find('Peak').onchange=find('Field').onchange=reset
find('Quick').onclick=()=>play(false);find('Live').onclick=()=>play(true);find('Forecast').onclick=predict
find('Manual').onclick=manual;find('Keep').onclick=keep
find('Pause').onclick=()=>timer?pause():run()
find('Speed').onchange=()=>{if(timer)run()}
find('End').onclick=()=>{stopTimer();E.finish(match);render()}
find('Reset').onclick=find('Stop').onclick=reset
window.addEventListener('hashchange',()=>{if(timer&&location.hash!=='#simulator')pause()})
document.addEventListener('visibilitychange',()=>{if(timer&&document.hidden)pause()})
reset();history()
}
mount(simulatorModel([...D.clubs,D.drogba]),document.getElementById('simulator'))
})()
