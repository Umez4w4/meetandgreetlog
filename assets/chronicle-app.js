
/* Meeguri Chronicle: event history + profile library + calendar + ranking-bloom-style chart. */
(()=>{'use strict';
const H=id=>document.getElementById(id), E=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const GROUPS=[['Sakurazaka46','櫻坂46','櫻坂'],['Hinatazaka46','日向坂46','日向坂'],['Nogizaka46','乃木坂46','乃木坂'],['other','その他','その他']];
const TYPES={meeguri:'ミーグリ',real:'リアミ',live:'ライブ',other:'その他'};
const ARCHIVED_JAPANESE={'Hinatazaka46:Marie':['森本茉莉','茉莉'],'Sakurazaka46:Rina':['松田里奈','里奈'],'Nogizaka46:Riria':['伊藤理々杏','理々杏']};
const ICONS={meeguri:'✿',real:'♡',live:'♫',other:'✧'};
const ids=()=>`h${Math.random().toString(36).slice(2,11)}`;
const currentISO=()=>{let d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const startMonth=()=>currentISO().slice(0,7);
const groupJP=g=>GROUPS.find(x=>x[0]===g)?.[1]||'その他';
const groupShort=g=>GROUPS.find(x=>x[0]===g)?.[2]||'その他';
const ordinal=n=>{n=Number(n);const mod=n%100;return n+(mod>=11&&mod<=13?'th':n%10===1?'st':n%10===2?'nd':n%10===3?'rd':'th')};
const norm=s=>String(s||'').normalize('NFKC').trim().toLowerCase();
const numberOrNull=(v,max=999)=>v===null||v===undefined||String(v).trim()===''?null:Math.max(0,Math.min(max,Number(v)||0));
let hst={kind:'meeguri-event-history-v1',version:1,profiles:[],events:[],chartLimit:10,chartZoom:100};
function normalizeChartLimit(v){if(v===null||v===''||v==='all')return null;const n=Number(v);return Number.isFinite(n)?Math.max(1,Math.min(200,Math.floor(n))):10}
function refreshChartLimit(){H('histChartLimit').value=hst.chartLimit===null?'':String(hst.chartLimit)}
// Adaptive date geometry: dense adjacent dates keep a usable visual gap;
// longer real-world intervals still occupy more space (logarithmically compressed).
// This avoids near-identical x coordinates when years of history contain busy weeks.
const CHART_ZOOM_MIN=1, CHART_ZOOM_MAX=1200;
function normalizeChartZoom(v){const n=Number(v);return Number.isFinite(n)?Math.min(CHART_ZOOM_MAX,Math.max(CHART_ZOOM_MIN,Math.round(n))):100}
function zoomToSlider(value){return Math.round(100*Math.log(normalizeChartZoom(value)/CHART_ZOOM_MIN)/Math.log(CHART_ZOOM_MAX/CHART_ZOOM_MIN))}
function sliderToZoom(value){return normalizeChartZoom(CHART_ZOOM_MIN*Math.pow(CHART_ZOOM_MAX/CHART_ZOOM_MIN,Math.max(0,Math.min(100,Number(value)))/100))}
function refreshChartZoom(){const v=normalizeChartZoom(hst.chartZoom);hst.chartZoom=v;const slider=H('histZoomSlider');slider.value=zoomToSlider(v);slider.setAttribute('aria-valuetext',v+'%');H('histZoomValue').textContent=v+'%';H('histZoomOut').disabled=v<=CHART_ZOOM_MIN;H('histZoomIn').disabled=v>=CHART_ZOOM_MAX}
function chartDateGeometry(dates,zoom=100){
 const offsets=[0];let prev=NaN;
 for(let i=0;i<dates.length;i++){
  const current=Date.parse(dates[i]+'T12:00:00Z')/86400000;
  if(i) {const days=Math.max(1,current-prev);offsets.push(offsets[i-1]+30+16*Math.log2(1+days));}
  prev=current;
 }
 const baseSpan=Math.max(680,offsets.at(-1)||0);
 const plotWidth=Math.max(14,baseSpan*normalizeChartZoom(zoom)/100);
 const factor=(offsets.at(-1)||0)?plotWidth/offsets.at(-1):0;
 const positions=offsets.map(v=>v*factor);
 const byDate=new Map(dates.map((d,i)=>[d,dates.length===1?plotWidth/2:positions[i]]));
 return{baseSpan,plotWidth,positions,byDate};
}
let chartZoomFrame=0,chartZoomAnchor=.5;
function setChartZoom(next){
 const v=normalizeChartZoom(next),scroll=H('histChartScroll');
 if(v===hst.chartZoom){refreshChartZoom();return}
 const oldWidth=Math.max(1,chartW-70-188);
 chartZoomAnchor=Math.max(0,Math.min(1,(scroll.scrollLeft+scroll.clientWidth/2-70)/oldWidth));
 hst.chartZoom=v;refreshChartZoom();
 if(chartZoomFrame)cancelAnimationFrame(chartZoomFrame);
 chartZoomFrame=requestAnimationFrame(()=>{
  chartZoomFrame=0;renderStats(true);
  const newWidth=Math.max(1,chartW-70-188);
  scroll.scrollLeft=Math.max(0,70+chartZoomAnchor*newWidth-scroll.clientWidth/2);
  persistHistory();
 });
}
function fitChartZoom(){
 const scroll=H('histChartScroll'),dates=[...new Set(hst.events.filter(trackedEvent).map(ev=>ev.date))].sort();
 if(!dates.length){setChartZoom(100);return}
 const available=Math.max(40,scroll.clientWidth-70-188-10);
 const fit=normalizeChartZoom(Math.floor(available/chartDateGeometry(dates).baseSpan*100));
 setChartZoom(fit);
 // Fit begins at the leftmost date, rather than retaining the old zoom anchor.
 if(chartZoomFrame){const frame=chartZoomFrame;cancelAnimationFrame(frame);chartZoomFrame=0;renderStats(true);persistHistory()}
 scroll.scrollLeft=0;
}

window.__chronicleImportedProfiles=()=>hst.profiles;
let pendingReportEventId=null,editing=null,viewGroup='Nogizaka46',selected=new Set(),historyMonth=startMonth(),reportMonth=startMonth(),popupMode='history',chartFocus=null,chartSVG='',chartW=1000,chartH=400;
function baseProfiles(){return LITE_MEMBERS.map(m=>({id:m.key,group:m.group,jp:m.full,short:m.jp,romaji:m.name,gen:m.generation||0,c1:m.c1,c2:m.c2,image:'',imported:false}))}
function allProfiles(){const map=new Map(baseProfiles().map(p=>[p.id,p]));for(const p of hst.profiles){const prev=map.get(p.id)||{};map.set(p.id,{...prev,...p})}return [...map.values()]}
function profile(id){return allProfiles().find(p=>p.id===id)||{id,jp:'不明なメンバー',short:'?',romaji:id,gen:0,c1:'#dbaaaf',c2:'#9f96c9',image:''}}
function hAvatar(p,size=''){const a=/^#[\da-f]{6}$/i.test(p.c1||'')?p.c1:'#dab3cf',b=/^#[\da-f]{6}$/i.test(p.c2||'')?p.c2:'#9d96dd';return `<span class="hist-avatar ${size}" style="--a:${a};--b:${b}">${p.image?.startsWith('data:image/')?`<img src="${E(p.image)}" loading="lazy" alt="">`:`<span class="hist-avatar-inner">${E((p.short||p.jp||'?').slice(0,1))}</span>`}</span>`}
function evtName(ev){if(ev.type==='meeguri'||ev.type==='real')return `${groupJP(ev.group)} ${ev.single?ordinal(ev.single):''} · ${TYPES[ev.type]}`;return ev.title||`${groupJP(ev.group)} · ${TYPES[ev.type]}`}
function dateLabel(ev){const base=String(ev.date||'').slice(2).replace(/-/g,'/');return (ev.type==='meeguri'||ev.type==='real')&&ev.session?`${base}/${ev.session}部`:base}
function memberLabel(ev){if(!ev.members?.length)return 'メンバー未設定';if(ev.type==='live')return `${ev.members.length}名のメンバー`;
 if(ev.members.length===1)return profile(ev.members[0]).jp;return `${profile(ev.members[0]).jp} ほか${ev.members.length-1}名`}
function validDate(s){return /^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s+'T12:00:00Z'))}
function normalizeEvent(e){if(!e||!validDate(e.date)||!TYPES[e.type])return null;return {id:String(e.id||ids()),date:e.date,type:e.type,group:GROUPS.some(g=>g[0]===e.group)?e.group:'other',members:Array.from(new Set((Array.isArray(e.members)?e.members:[]).map(String))),single:numberOrNull(e.single,200),session:numberOrNull(e.session,20),venue:String(e.venue||''),tickets:numberOrNull(e.tickets,999),score:numberOrNull(e.score,5),response:numberOrNull(e.response,5),title:String(e.title||'').slice(0,100)}}
function setWorkspace(which){const history=which==='history';document.body.classList.toggle('hist-show-history',history);H('historyPage').hidden=!history;H('histNavHistory').classList.toggle('is-active',history);H('histNavReport').classList.toggle('is-active',!history);H('histNavHistory').setAttribute('aria-selected',String(history));H('histNavReport').setAttribute('aria-selected',String(!history));H('liteImportModal').classList.add('hidden');hideDayPopup();if(history)renderHistory();else{reportMonth=(report.info?.date||currentISO()).slice(0,7);renderReportCalendar();}}
function persistHistory(){try{clearTimeout(persistHistory.t);persistHistory.t=setTimeout(async()=>{if(!('indexedDB'in window))return;try{const db=await openDb();const transaction=db.transaction('state','readwrite');transaction.objectStore('state').put(structuredClone(hst),'history');}catch(err){console.warn('History local persistence unavailable',err)}},450)}catch(err){console.warn(err)}}
function openDb(){return new Promise((res,rej)=>{const r=indexedDB.open('meeguri-chronicle-v1',1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('state'))r.result.createObjectStore('state')};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function restoreHistory(){try{const db=await openDb();const tx=db.transaction('state','readonly');const request=tx.objectStore('state').get('history');const record=await new Promise((res,rej)=>{request.onsuccess=()=>res(request.result);request.onerror=()=>rej(request.error)});if(record&&Array.isArray(record.events)){hst={kind:'meeguri-event-history-v1',version:1,profiles:Array.isArray(record.profiles)?record.profiles:[],events:record.events.map(normalizeEvent).filter(Boolean),chartLimit:normalizeChartLimit(record.chartLimit===undefined?10:record.chartLimit),chartZoom:normalizeChartZoom(record.chartZoom===undefined?100:record.chartZoom)};refreshChartLimit();refreshChartZoom();renderHistory();renderReportCalendar();window.__meeguriProfilesChanged?.()}}catch(err){console.warn('No saved history available',err)}}
function saveBlob(data,filename,type='application/json'){const blob=data instanceof Blob?data:new Blob([data],{type});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000)}
function readGroup(fileName,inner={}){const joined=norm(fileName+' '+String(inner.group||''));for(const g of GROUPS.slice(0,3))if(joined.includes(norm(g[0]))||joined.includes(norm(g[1]))||joined.includes(norm(g[2])))return g[0];return null}
function guessProfile(json,filename){const raw=json?.person||json;if(!raw||typeof raw!=='object'||!('color1'in raw)&&!('name'in raw))return null;
 const label=String(raw.name||'').trim(),groupHint=readGroup(filename,raw),forcedOther=/^others__/i.test(filename);
 let matches=LITE_MEMBERS.filter(m=>norm(m.name)===norm(label)||norm(m.jp)===norm(label)||norm(m.full)===norm(label));
 if(groupHint)matches=matches.filter(m=>m.group===groupHint);if(forcedOther)matches=[];
 const match=matches.find(m=>norm(m.c1)===norm(raw.color1)&&norm(m.c2)===norm(raw.color2))||matches.find(m=>norm(m.c1)===norm(raw.color1))||(matches.length===1?matches[0]:null);
 const group=forcedOther?'other':(match?.group||groupHint||'other');const nameProvided=String(raw.fullJapaneseName||raw.fullNameJP||raw.jpName||raw.nameJP||'');const archived=ARCHIVED_JAPANESE[`${groupHint||group}:${label}`];const named=match?.full||archived?.[0]||(/[^\u0000-\u007f]/.test(nameProvided)?nameProvided:'日本語名未設定');
 const id=match?.key||`other_${norm(filename||label).replace(/[^a-z0-9_]+/g,'_').slice(0,70)||ids()}`;
 return {id,group,jp:named,short:match?.jp||archived?.[1]||String(raw.jpName||raw.nameJP||named),romaji:match?.name||label,gen:match?.generation||0,c1:/^#[\da-f]{6}$/i.test(raw.color1||'')?raw.color1:'#dca1c7',c2:/^#[\da-f]{6}$/i.test(raw.color2||'')?raw.color2:'#a991d4',image:typeof raw.image==='string'&&raw.image.startsWith('data:image/')?raw.image:'',imported:true,source:filename};
}
async function unzipEntries(arrayBuffer){const dv=new DataView(arrayBuffer),u=new Uint8Array(arrayBuffer);let at=u.length-22;while(at>=Math.max(0,u.length-65557)&&dv.getUint32(at,true)!==0x06054b50)at--;if(at<0)throw Error('ZIPの目録が見つかりません');const count=dv.getUint16(at+10,true),offset=dv.getUint32(at+16,true);let cur=offset;const out=[];for(let i=0;i<count;i++){
 if(dv.getUint32(cur,true)!==0x02014b50)break;const method=dv.getUint16(cur+10,true),len=dv.getUint32(cur+20,true),nameLen=dv.getUint16(cur+28,true),exlen=dv.getUint16(cur+30,true),comlen=dv.getUint16(cur+32,true),localOffset=dv.getUint32(cur+42,true),name=new TextDecoder().decode(u.slice(cur+46,cur+46+nameLen));cur+=46+nameLen+exlen+comlen;
 if(!/\.person\.json$/i.test(name)&&!(/\.json$/i.test(name)&&!name.endsWith('/')))continue;
 if(dv.getUint32(localOffset,true)!==0x04034b50)continue;const start=localOffset+30+dv.getUint16(localOffset+26,true)+dv.getUint16(localOffset+28,true),compressed=u.slice(start,start+len);let bytes;if(method===0)bytes=compressed;else if(method===8){if(!('DecompressionStream'in window))throw Error('このブラウザは ZIP の解凍に対応していません');const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('deflate-raw'));bytes=new Uint8Array(await new Response(stream).arrayBuffer())}else continue;
 out.push({name,text:new TextDecoder('utf-8').decode(bytes)})}return out}
async function importProfiles(files){let ok=0,skip=0,failed=0;for(const file of files){try{const entries=/\.zip$/i.test(file.name)?await unzipEntries(await file.arrayBuffer()):[{name:file.name,text:await file.text()}];for(const entry of entries){try{const obj=JSON.parse(entry.text);const p=guessProfile(obj,entry.name);if(!p){skip++;continue}const ix=hst.profiles.findIndex(x=>x.id===p.id);if(ix<0)hst.profiles.push(p);else hst.profiles[ix]={...hst.profiles[ix],...p};ok++}catch(err){skip++;console.warn('Skipped profile',entry.name,err)}}}catch(err){failed++;console.error('Profile import failed',file.name,err)}}
 H('histImportStatus').textContent=`✓ ${ok} 件読み込み · 対象外 ${skip} · エラー ${failed}`;persistHistory();renderHistory();renderReportCalendar();window.__meeguriProfilesChanged?.();if(ok)toast(`${ok}件の人物JSONを読み込みました ♡`);if(failed)alert('一部ZIP/JSONを読み込めませんでした。Chrome または Edge で再試行してください。')}
window.__chronicleImportPeople=importProfiles;
window.__meeguriSiteProfileSources=()=>hst.profiles.map(p=>({source:p.source||'',group:p.group||'',id:p.id||''}));
window.__meeguriSiteProfileCount=()=>hst.profiles.length;
window.__meeguriSiteSaveHistoryNow=async()=>{try{const db=await openDb();await new Promise((res,rej)=>{const tx=db.transaction('state','readwrite');tx.objectStore('state').put(structuredClone(hst),'history');tx.oncomplete=res;tx.onerror=()=>rej(tx.error)})}catch(e){console.warn('Save history before navigation',e)}};
function groupButtons(){H('histGroupButtons').innerHTML=GROUPS.map(g=>`<button type="button" data-hgroup="${g[0]}" class="${g[0]===viewGroup?'active':''}">${E(g[1])}</button>`).join('')}
function eventIsMulti(){return ['live','other'].includes(H('histEventType').value)}
function updateEventType(){const multi=eventIsMulti();H('histMeetFields').hidden=multi;H('histOtherTitleWrap').hidden=!multi;H('histAllWrap').hidden=!multi;H('histSelectionHint').textContent=multi?'複数選択できます。「全員を選択」はこのグループの全員を選びます。':'ミーグリ・リアミはメンバー1人だけ選択できます。';if(!multi&&selected.size>1){selected=new Set([Array.from(selected)[0]])}renderMemberGallery()}
function renderMemberGallery(){const grouped=new Map(),q=norm(H('histMemberSearch').value);const list=hst.profiles.filter(p=>p.group===viewGroup).filter(p=>!q||norm(p.jp+' '+p.short+' '+p.romaji).includes(q));for(const p of list){const key=p.gen||0;if(!grouped.has(key))grouped.set(key,[]);grouped.get(key).push(p)}
 const box=H('histMemberGallery'),opened=new Map([...box.querySelectorAll('details.hist-generation')].map(el=>[el.dataset.gen,el.open]));box.innerHTML=[...grouped.entries()].sort(([a],[b])=>a-b).map(([gen,people])=>{const label=gen?['','一','二','三','四','五','六','七'][gen]+'期生':'その他・期生未設定';return `<details class="hist-generation" data-gen="${gen}" ${opened.get(String(gen))===false?'':'open'}><summary>${label}<span>${people.length}人</span></summary><div class="hist-generation-grid">${people.map(p=>`<button type="button" class="hist-member-tile ${selected.has(p.id)?'selected':''}" data-hmember="${E(p.id)}" title="${E(p.jp)}">${hAvatar(p)}<span style="min-width:0"><strong>${E(p.jp)}</strong><small>${E(p.romaji)}</small></span></button>`).join('')}</div></details>`}).join('')||'<p class="hist-hint" style="padding:12px">取込済みメンバーがいません。上の「人物JSON・ZIPを読み込む」から追加してください。</p>';
 const all=hst.profiles.filter(p=>p.group===viewGroup);H('histSelectAll').checked=!!all.length&&all.every(p=>selected.has(p.id));}
function switchGroup(g){viewGroup=g;selected=new Set;groupButtons();renderMemberGallery()}
function resetEventForm(){editing=null;H('histFormTitle').textContent='イベントを追加';H('histSaveEvent').textContent='✿ イベントを保存';H('histDeleteEvent').hidden=true;viewGroup='Nogizaka46';selected=new Set;groupButtons();H('histEventType').value='meeguri';H('histEventDate').value=currentISO();H('histVenue').value='';H('histSingle').value='';H('histSession').value='';H('histTickets').value='';H('histEventTitle').value='';H('histMemberSearch').value='';H('histScoreControl').dataset.rating='';H('histResponseControl').dataset.rating='';updateEventType();drawRating('score');drawRating('response')}
function editEvent(id){const ev=hst.events.find(e=>e.id===id);if(!ev)return;editing=id;viewGroup=ev.group;selected=new Set(ev.members);groupButtons();H('histFormTitle').textContent='イベントを編集';H('histSaveEvent').textContent='変更を保存';H('histDeleteEvent').hidden=false;H('histEventType').value=ev.type;H('histEventDate').value=ev.date;H('histVenue').value=ev.venue||'';H('histSingle').value=ev.single??'';H('histSession').value=ev.session??'';H('histTickets').value=ev.tickets??'';H('histEventTitle').value=ev.title||'';H('histMemberSearch').value='';H('histScoreControl').dataset.rating=ev.score??'';H('histResponseControl').dataset.rating=ev.response??'';updateEventType();drawRating('score');drawRating('response');H('historyPage').scrollIntoView({behavior:'smooth',block:'start'})}
function readEventForm(){const type=H('histEventType').value;const date=H('histEventDate').value,members=Array.from(selected);if(!validDate(date))throw Error('正しい日付を入力してください。');if(!members.length)throw Error('メンバーを選択してください。');if(['meeguri','real'].includes(type)&&members.length!==1)throw Error('ミーグリ・リアミは1人のみ選択してください。');let single=null,session=null;if(['meeguri','real'].includes(type)){single=numberOrNull(H('histSingle').value,200);session=numberOrNull(H('histSession').value,10);if(!single||!session)throw Error('シングル番号と部数を入力してください。')}
 return normalizeEvent({id:editing||ids(),group:viewGroup,type,date,members,single,session,venue:H('histVenue').value.trim(),tickets:H('histTickets').value,score:H('histScoreControl').dataset.rating,response:H('histResponseControl').dataset.rating,title:H('histEventTitle').value.trim()})}
function saveEvent(e){const ix=hst.events.findIndex(x=>x.id===e.id);if(ix<0)hst.events.push(e);else hst.events[ix]=e;if(report.eventId===e.id)applyEventToReport(e,false);historyMonth=e.date.slice(0,7);reportMonth=e.date.slice(0,7);persistHistory();renderHistory();renderReportCalendar();resetEventForm();toast('イベントを保存しました ♡')}
function ratingSymbol(kind,rating,i){const ch=kind==='score'?'★':'♥',outline=kind==='score'?'☆':'♡',color=kind==='score'?'#e0ab62':'#d882b2',val=Math.min(1,Math.max(0,Number(rating)-i));return `<span style="position:relative;display:inline-block;width:21px;font-size:23px;line-height:1.2;color:#cfc5d1">${outline}<span style="position:absolute;left:0;top:0;width:${val*100}%;overflow:hidden;color:${color}">${ch}</span></span>`}
function drawRating(kind){const id=kind==='score'?'histScoreControl':'histResponseControl',box=H(id),value=box.dataset.rating,rating=value===''?null:Number(value),symbol=kind==='score'?'★':'♥';box.innerHTML=`<span style="display:flex;gap:2px">${Array.from({length:5},(_,i)=>`<span style="position:relative;display:inline-flex;width:23px;height:28px">${ratingSymbol(kind,rating||0,i)}<span style="position:absolute;inset:0;display:flex"><button aria-label="${i+.5}/5" title="${i+.5}" type="button" data-hrating="${kind}" data-rvalue="${i+.5}" style="border:0;padding:0;opacity:0;cursor:pointer;flex:1"></button><button aria-label="${i+1}/5" title="${i+1}" type="button" data-hrating="${kind}" data-rvalue="${i+1}" style="border:0;padding:0;opacity:0;cursor:pointer;flex:1"></button></span></span>`).join('')}</span><button class="hist-clear-rating" type="button" data-hclear="${kind}">解除</button><span class="hist-rating-value">${rating===null?'未入力':rating.toFixed(1)+'/5'}</span>`}
function eventsDay(date){return hst.events.filter(e=>e.date===date).sort((a,b)=>(a.session||0)-(b.session||0)||a.type.localeCompare(b.type))}
function calendarHTML(month,compact=false){const [year,m]=month.split('-').map(Number),first=new Date(year,m-1,1,12),offset=(first.getDay()+6)%7,days=new Date(year,m,0).getDate();let s=['月','火','水','木','金','土','日'].map(d=>`<span class="hist-calendar-weekday">${d}</span>`).join('');for(let n=0;n<Math.ceil((offset+days)/7)*7;n++){const day=n-offset+1,isIn=day>=1&&day<=days,date=new Date(year,m-1,day,12),d=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`,evs=isIn?eventsDay(d):[];s+=`<button type="button" data-hday="${d}" class="hist-calendar-day ${isIn?'':'is-outside'} ${evs.length?'has-events':''} ${d===currentISO()?'is-today':''}" aria-label="${d} · ${evs.length}件"><span class="hist-day-number">${day}</span><span class="hist-day-markers">${evs.slice(0,compact?3:5).map(ev=>`<i class="hist-day-icon ${ev.type}" title="${TYPES[ev.type]}"></i>`).join('')}${evs.length>(compact?3:5)?`<b class="hist-day-count">+${evs.length-(compact?3:5)}</b>`:''}</span></button>`}return s}
function renderCalendars(){H('histMonthLabel').textContent=historyMonth.replace('-','年')+'月';H('histCalendar').innerHTML=calendarHTML(historyMonth);renderReportCalendar()}
function renderReportCalendar(){if(!H('histReportMonthLabel'))return;H('histReportMonthLabel').textContent=reportMonth.replace('-','年')+'月';H('histReportCalendar').innerHTML=calendarHTML(reportMonth,true);const ev=hst.events.find(e=>e.id===report.eventId);H('histLinkedEvent').innerHTML=ev?`<strong>連携中: ${E(evtName(ev))}</strong><br>${E(dateLabel(ev))} · ${E(memberLabel(ev))} · ${E(ev.venue||'会場未設定')}`:'イベント未選択 · レポート情報を自由に入力できます。';}
function moveMonth(month,offset){const [y,m]=month.split('-').map(Number);const d=new Date(y,m-1+offset,1);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`}
function showDayPopup(date,anchor,mode){popupMode=mode;const evs=eventsDay(date),p=H('histDayPopup');H('histPopupTitle').textContent=`${date.replaceAll('-','/')} · ${evs.length}件`;H('histPopupEntries').innerHTML=evs.length?evs.map(ev=>{const member=profile(ev.members[0]||''),disabled=mode==='report'&&ev.type==='live',icon=ev.type==='live'?`<span style="font-size:22px;width:28px;text-align:center;color:#76b4ce">♫</span>`:hAvatar(member,'sm');return `<button class="hist-popup-entry" type="button" data-hpick="${E(ev.id)}" ${disabled?'disabled title="ライブはレポートに紐づけられません"':''}>${icon}<span style="min-width:0;flex:1"><strong>${E(TYPES[ev.type])}${ev.session?' · '+ev.session+'部':''} · ${E(memberLabel(ev))}</strong><small>${E(groupJP(ev.group))} · ${E(ev.venue||'会場未設定')}</small></span><span class="hist-arrow">${disabled?'イベントのみ':'›'}</span></button>`}).join(''):'<div class="hist-popup-none">この日のイベントはありません。</div>';p.hidden=false;const rect=anchor.getBoundingClientRect(),width=350;let left=Math.min(Math.max(10,rect.left),window.innerWidth-width-15),top=rect.bottom+7;if(top+Math.min(330,p.scrollHeight)>window.innerHeight-10)top=Math.max(10,rect.top-Math.min(330,p.scrollHeight)-8);p.style.left=left+'px';p.style.top=top+'px'}
function hideDayPopup(){H('histDayPopup').hidden=true}
function applyEventToReport(ev,switchPage=true){if(!ev||ev.type==='live')return;if(!liteReady)pendingReportEventId=ev.id;report.eventId=ev.id;report.info.date=ev.date;report.info.dateDisplay=dateLabel(ev);report.info.location=ev.venue||'';report.info.tickets=ev.tickets;report.info.score=ev.score;report.info.response=ev.response;report.info.title=ev.single?`${groupShort(ev.group)}${ordinal(ev.single)}`:ev.title||evtName(ev);if(typeof liteRefreshInfo==='function')liteRefreshInfo();
  // Only single-member meet-and-greet events change the report's artist.
  if((ev.type==='meeguri'||ev.type==='real')&&ev.members.length===1&&liteReady){
    window.__chronicleSetEventArtistSpeaker?.(ev.members[0]);
  }
  if(typeof scheduleRender==='function'&&liteReady)scheduleRender();reportMonth=ev.date.slice(0,7);renderReportCalendar();if(switchPage){setWorkspace('report');if(!liteReady){toast('イベントを選択しました。テンプレートボタンからレポート用テンプレートを開いてください。');}else if(liteGroup()!==ev.group&&ev.group!=='other'){toast('イベントを選択しました。グループに合うテンプレートへの切替をおすすめします。')}else toast('レポート情報にイベントを反映しました ♡')}}
window.__hist_restoreEventOnTemplateLoad=()=>{
  // Also reapply an already linked event after a template change: template
  // loading reconstructs speaker IDs and resets the left-side selection.
  const linkedId=pendingReportEventId||report.eventId;
  pendingReportEventId=null;
  const ev=hst.events.find(x=>x.id===linkedId);
  if(ev)applyEventToReport(ev,false);
  renderReportCalendar();
};
function syncFromReport(){const ev=hst.events.find(e=>e.id===report.eventId);if(!ev)return;ev.date=report.info.date||ev.date;ev.venue=report.info.location||'';ev.tickets=report.info.tickets??null;ev.score=report.info.score??null;ev.response=report.info.response??null;report.info.dateDisplay=dateLabel(ev);persistHistory();renderReportCalendar();if(liteReady)scheduleRender();}
function renderEventList(){const type=H('histListFilter').value,group=H('histListGroup').value;const records=hst.events.filter(ev=>(type==='all'||ev.type===type)&&(group==='all'||ev.group===group)).sort((a,b)=>b.date.localeCompare(a.date)||(b.session||0)-(a.session||0));H('histListCount').textContent=records.length+' 件';H('histEventList').innerHTML=records.map(ev=>`<button type="button" class="hist-event-row" data-hedit="${E(ev.id)}"><span class="hist-event-date">${E(ev.date.replaceAll('-','/'))}</span>${ev.type==='live'?'<span style="font-size:23px;color:#83b2d4">♫</span>':hAvatar(profile(ev.members[0]||''),'sm')}<span class="hist-event-title"><strong>${E(evtName(ev))} ${ev.session?'· '+ev.session+'部':''}</strong><small>${E(memberLabel(ev))} · ${E(ev.venue||'会場未設定')}</small></span><span style="color:#c39fc2">✎</span></button>`).join('')||'<p class="hist-hint" style="padding:18px">まだイベントの記録がありません。左のフォームから追加できます。</p>'}
function renderProfiles(){const q=norm(H('histProfileSearch').value),ps=hst.profiles.filter(p=>!q||norm(p.jp+' '+p.romaji).includes(q));H('histProfileCount').textContent=`· ${hst.profiles.length} 件取込`;H('histProfilePreview').innerHTML=ps.slice(0,100).map(p=>`<div class="hist-profile-item">${hAvatar(p,'sm')}<div><strong title="${E(p.jp)}">${E(p.jp)}</strong><small>${p.imported?'✓ JSON':'基本名簿'}</small></div>${p.imported?`<button class="hist-profile-rename" type="button" data-hrename="${E(p.id)}" title="日本語名を編集">✎</button>`:''}</div>`).join('')||'<div class="hist-hint">該当する人物がいません。</div>'}
function trackedEvent(ev){return ev.type==='meeguri'||ev.type==='real'||(ev.type==='other'&&H('histIncludeOthers').checked)||(ev.type==='live'&&H('histIncludeLive').checked)}
function statData(){const all=hst.events.filter(trackedEvent).sort((a,b)=>a.date.localeCompare(b.date)),dates=[...new Set(all.map(e=>e.date))];const counts=new Map();for(const ev of all){for(const member of ev.members)counts.set(member,(counts.get(member)||0)+1)}const ranked=[...counts.entries()].sort((a,b)=>b[1]-a[1]||profile(a[0]).jp.localeCompare(profile(b[0]).jp,'ja'));const top=hst.chartLimit===null?ranked:ranked.slice(0,hst.chartLimit);return{all,dates,counts,top,rankedCount:ranked.length}}
function renderKpis(){const groups=new Set(hst.events.map(e=>e.group));const met=new Set(hst.events.filter(e=>e.type==='meeguri'||e.type==='real').flatMap(e=>e.members));const visits=hst.events.filter(e=>e.type==='meeguri'||e.type==='real').length;const values=[['イベント参加',hst.events.length],['ミーグリ・リアミ',visits],['会ったメンバー',met.size],['記録したグループ',groups.size]];H('histKpis').innerHTML=values.map(([k,v])=>`<div class="hist-kpi"><label>${k}</label><strong>${v}</strong></div>`).join('')}
function mixColor(a,b,t){const v=(c)=>parseInt(String(c||'#aaaaaa').slice(1),16);const x=v(a),y=v(b);return '#'+[16,8,0].map(sh=>Math.round(((x>>sh)&255)*(1-t)+((y>>sh)&255)*t)).map(v=>v.toString(16).padStart(2,'0')).join('')}
function smoothPath(pts){if(!pts.length)return'';let s=`M${pts[0][0]},${pts[0][1]}`;for(let i=1;i<pts.length;i++){let [x0,y0]=pts[i-1],[x1,y1]=pts[i],k=(x1-x0)*.43;s+=` C${x0+k},${y0} ${x1-k},${y1} ${x1},${y1}`}return s}
function ribbonHalvesLocal(points,width){if(points.length<2)return null;const centers=[];for(let i=1;i<points.length;i++){const [x0,y0]=points[i-1],[x1,y1]=points[i],dx=x1-x0,dy=y1-y0,steps=Math.max(7,Math.min(30,Math.ceil(Math.hypot(dx,dy)/9)));for(let j=i===1?0:1;j<=steps;j++){const t=j/steps,u=1-t,k=dx*.43;centers.push([u*u*u*x0+3*u*u*t*(x0+k)+3*u*t*t*(x1-k)+t*t*t*x1,u*u*u*y0+3*u*u*t*y0+3*u*t*t*y1+t*t*t*y1])}}
 const outerA=[],outerB=[],innerA=[],innerB=[],half=width/2;for(let i=0;i<centers.length;i++){const before=centers[Math.max(0,i-1)],after=centers[Math.min(centers.length-1,i+1)],dx=after[0]-before[0],dy=after[1]-before[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,[x,y]=centers[i];outerA.push([x+nx*half,y+ny*half]);outerB.push([x-nx*half,y-ny*half]);innerA.push([x-nx*.07,y-ny*.07]);innerB.push([x+nx*.07,y+ny*.07])}const poly=(a,b)=>`M${a.map(p=>p.join(',')).join('L')}L${b.slice().reverse().map(p=>p.join(',')).join('L')}Z`;return[poly(innerA,outerA),poly(innerB,outerB)]}
function renderStats(skipCards=false){const {all,dates,counts,top,rankedCount}=statData(),chart=H('histChart'),legend=H('histChartLegend'),totals=H('histMemberTotals');H('histChartShowing').textContent=rankedCount?`${top.length} / ${rankedCount}人`:'0 人';refreshChartZoom();if(!top.length){chartW=850;chartH=220;chart.setAttribute('viewBox','0 0 850 220');chart.setAttribute('width','850');chart.setAttribute('height','220');chart.innerHTML='<rect width="850" height="220" fill="#fffafe"/><text x="425" y="115" text-anchor="middle" fill="#b69db7" font-family="Yu Gothic,Arial" font-size="16">イベントを記録すると、累積回数のグラフが表示されます ✿</text>';legend.innerHTML='';totals.innerHTML='';chartSVG='';return}
 const left=70,right=188,topY=48,bottom=52,timeLayout=chartDateGeometry(dates,hst.chartZoom),width=Math.round(left+timeLayout.plotWidth+right),height=Math.max(420,top.length*33+112),pW=width-left-right,pH=height-topY-bottom;chartW=width;chartH=height;
 const sortedTop=top.map(([id,count])=>({p:profile(id),id,count}));const maxCount=Math.max(1,...top.map(x=>x[1]));const x=d=>left+(timeLayout.byDate.get(d)??pW/2),y=c=>topY+pH-c/maxCount*pH;
 // Index event counts just once: avoid re-filtering the entire history for each member/date.
 const perMember=new Map();for(const ev of all){for(const id of ev.members){let days=perMember.get(id);if(!days)perMember.set(id,days=new Map());days.set(ev.date,(days.get(ev.date)||0)+1)}}
 let svg=`<defs><clipPath id="hClip"><rect x="${left-8}" y="${topY-8}" width="${pW+17}" height="${pH+16}"/></clipPath></defs><rect width="${width}" height="${height}" fill="#fffbfe"/>`;
 const axisStep=Math.max(1,Math.ceil(maxCount/5));const axisTicks=Array.from(new Set([...Array(Math.floor(maxCount/axisStep)+1)].map((_,i)=>i*axisStep).concat(maxCount)));for(const n of axisTicks){const yy=y(n);svg+=`<line x1="${left-9}" x2="${width-15}" y1="${yy}" y2="${yy}" stroke="#f1e5ee"/><text x="${left-21}" y="${yy+4}" fill="#aa91a7" text-anchor="end" font-family="Arial" font-size="11">${Number.isInteger(n)?n:n.toFixed(1)}</text>`}
 const indices=[];let lastDateX=-Infinity;for(let i=0;i<dates.length;i++){const xx=x(dates[i]);if(i===0||xx-lastDateX>=110){indices.push(i);lastDateX=xx}}if(indices.length&&indices.at(-1)!==dates.length-1){const lastX=x(dates.at(-1));if(lastX-x(dates[indices.at(-1)])<76&&indices.length>1)indices.pop();indices.push(dates.length-1)}for(const ix of indices){const xx=x(dates[ix]);svg+=`<line x1="${xx}" y1="${topY-8}" x2="${xx}" y2="${height-bottom+9}" stroke="#f3e9f0" stroke-dasharray="3 6"/><text x="${xx}" y="${height-20}" text-anchor="middle" fill="#a78ba5" font-family="Arial" font-size="11">${dates[ix].slice(2).replaceAll('-','/')}</text>`}
 sortedTop.slice().reverse().forEach(({id,p,count})=>{
  const dim=chartFocus&&chartFocus!==id,perDay=perMember.get(id)||new Map();
  let running=0;const points=dates.map(d=>{running+=perDay.get(d)||0;return [x(d),y(running)]});
  const ribbon=ribbonHalvesLocal(points,chartFocus===id?8:6.6),alpha=dim?.12:.97;
  svg+=`<g clip-path="url(#hClip)" opacity="${alpha}"><path d="${smoothPath(points)}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>${(ribbon||[]).map((d,i)=>`<path d="${d}" fill="${i===0?p.c1:p.c2}"/>`).join('')}</g>`;
  let cumulative=0;for(const d of dates){const n=perDay.get(d)||0;cumulative+=n;if(!n)continue;
   const cx=x(d),cy=y(cumulative),r=Math.min(6,2.6+Math.sqrt(n)*.7);
   svg+=`<circle cx="${cx}" cy="${cy}" r="${r}" stroke="white" stroke-width="1" fill="${p.c1}" opacity="${alpha}"><title>${E(d)} · ${n}件</title></circle>`
  }
 });
 const labelStep=33,minY=topY+19,maxY=height-bottom-15,positions=[];sortedTop.forEach(({count},i)=>{positions[i]=Math.max(y(count),i===0?minY:positions[i-1]+labelStep)});if(positions.length&&positions.at(-1)>maxY){positions[positions.length-1]=maxY;for(let i=positions.length-2;i>=0;i--)positions[i]=Math.min(positions[i],positions[i+1]-labelStep)}sortedTop.forEach(({id,p,count},i)=>{const yy=Math.max(minY,positions[i]);const cx=width-right+40,r=18,clip=`hAv${i}`;svg+=`<g opacity="${chartFocus&&chartFocus!==id?.3:1}" data-hchart-person="${E(id)}" style="cursor:pointer"><defs><clipPath id="${clip}"><circle cx="${cx}" cy="${yy}" r="${r}"/></clipPath><linearGradient id="grad${i}" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="50%" stop-color="${p.c1}"/><stop offset="50%" stop-color="${p.c2}"/></linearGradient></defs><circle cx="${cx}" cy="${yy}" r="${r+2}" fill="white" stroke="url(#grad${i})" stroke-width="3.7"/>${p.image?.startsWith('data:image/')?`<image x="${cx-r}" y="${yy-r}" width="${r*2}" height="${r*2}" href="${E(p.image)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${clip})"/>`:`<text x="${cx}" y="${yy+4}" text-anchor="middle" font-size="11" fill="#91779b">${E(p.short.slice(0,1))}</text>`}<text x="${cx+r+11}" y="${yy+3}" font-size="11" font-weight="700" fill="#8b708d" font-family="Yu Gothic,Arial">${E(p.short)}</text><text x="${cx+r+11}" y="${yy+16}" font-size="10" fill="#b394b4">${count}回</text></g>`});
 chart.setAttribute('viewBox',`0 0 ${width} ${height}`);chart.setAttribute('width',width);chart.setAttribute('height',height);chart.innerHTML=svg;chartSVG=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${svg}</svg>`;
 if(skipCards!==true){legend.innerHTML=sortedTop.map(({id,p})=>`<button class="${chartFocus===id?'active':''}" data-hfocus="${E(id)}" type="button"><i style="background:linear-gradient(to bottom,${p.c1} 50%,${p.c2} 50%)"></i>${E(p.jp)}</button>`).join('');totals.innerHTML=sortedTop.map(({p,count})=>`<div class="hist-total-card">${hAvatar(p,'lg')}<div style="min-width:0;flex:1"><strong>${E(p.jp)}</strong><small style="font-size:9px;color:#b3a0b4;display:block">${E(groupJP(p.group))}</small></div><span>${count}</span></div>`).join('');}}
function renderHistory(){renderKpis();groupButtons();renderMemberGallery();renderCalendars();renderEventList();renderProfiles();renderStats()}
async function exportChartPng(){if(!chartSVG)return;try{const blob=new Blob([chartSVG],{type:'image/svg+xml'}),url=URL.createObjectURL(blob),img=new Image;await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=url});const can=document.createElement('canvas');const scale=Math.min(2,8192/Math.max(1,chartW),8192/Math.max(1,chartH));can.width=Math.max(1,Math.round(chartW*scale));can.height=Math.max(1,Math.round(chartH*scale));can.getContext('2d').drawImage(img,0,0,can.width,can.height);URL.revokeObjectURL(url);can.toBlob(v=>v&&saveBlob(v,'meeguri_member_timeline.png','image/png'),'image/png')}catch(err){alert('グラフPNGの出力に失敗: '+err.message)}}
// Navigation
H('histNavHistory').onclick=()=>setWorkspace('history');H('histNavReport').onclick=()=>setWorkspace('report');
H('histGroupButtons').onclick=e=>{const b=e.target.closest('[data-hgroup]');if(b)switchGroup(b.dataset.hgroup)};
H('histEventType').onchange=()=>{selected=new Set;updateEventType()};H('histMemberSearch').oninput=renderMemberGallery;
H('histMemberGallery').onclick=e=>{const b=e.target.closest('[data-hmember]');if(!b)return;const id=b.dataset.hmember;if(!eventIsMulti())selected=new Set([id]);else{selected.has(id)?selected.delete(id):selected.add(id)}renderMemberGallery()};
H('histSelectAll').onchange=e=>{const all=hst.profiles.filter(p=>p.group===viewGroup).map(p=>p.id);selected=e.target.checked?new Set(all):new Set;renderMemberGallery()};
for(const kind of ['score','response']){const box=H(kind==='score'?'histScoreControl':'histResponseControl');box.onclick=e=>{const b=e.target.closest('[data-hrating],[data-hclear]');if(!b)return;if(b.dataset.hrating){box.dataset.rating=b.dataset.rvalue}else box.dataset.rating='';drawRating(kind)}};
H('histEventForm').onsubmit=e=>{e.preventDefault();try{saveEvent(readEventForm())}catch(err){H('histFormHint').textContent=err.message;H('histFormHint').style.color='#cb6788'}};
H('histNewEvent').onclick=resetEventForm;
H('histDeleteEvent').onclick=()=>{if(!editing||!confirm('このイベント記録を削除しますか？'))return;hst.events=hst.events.filter(e=>e.id!==editing);if(report.eventId===editing)report.eventId=null;persistHistory();resetEventForm();renderHistory();renderReportCalendar();toast('イベントを削除しました')};
H('histPeopleFiles').onchange=async e=>{const fs=Array.from(e.target.files||[]);if(fs.length)await importProfiles(fs);e.target.value=''};
H('histExportHistory').onclick=()=>{const used=new Set([...hst.profiles.map(p=>p.id),...hst.events.flatMap(e=>e.members)]);const people=allProfiles().filter(p=>used.has(p.id));const payload={...hst,profiles:people};saveBlob(JSON.stringify(payload,null,2),`meeguri_event_history_${currentISO()}.json`)};
H('histImportHistory').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{const obj=JSON.parse(await file.text());if(!Array.isArray(obj.events)||!Array.isArray(obj.profiles))throw Error('履歴 JSON の形式が違います。');if(!confirm('現在のイベント履歴をインポートした履歴に置き換えますか？'))return;hst={kind:'meeguri-event-history-v1',version:1,profiles:obj.profiles,events:obj.events.map(normalizeEvent).filter(Boolean),chartLimit:normalizeChartLimit(obj.chartLimit===undefined?10:obj.chartLimit),chartZoom:normalizeChartZoom(obj.chartZoom===undefined?100:obj.chartZoom)};refreshChartLimit();refreshChartZoom();persistHistory();renderHistory();renderReportCalendar();window.__meeguriProfilesChanged?.();toast('イベント履歴を読み込みました ♡')}catch(err){alert('JSON 読み込みエラー: '+err.message)}finally{e.target.value=''}};
H('histProfileSearch').oninput=renderProfiles;
H('histProfilePreview').onclick=e=>{const b=e.target.closest('[data-hrename]');if(!b)return;const p=hst.profiles.find(p=>p.id===b.dataset.hrename);if(!p)return;const name=prompt('日本語の表示名（姓＋名）を入力してください',p.jp==='日本語名未設定'?'':p.jp);if(name===null)return;if(!name.trim())return alert('日本語名を入力してください');p.jp=name.trim();p.short=p.jp;persistHistory();renderHistory();renderReportCalendar();window.__meeguriProfilesChanged?.()};
H('histListFilter').onchange=renderEventList;H('histListGroup').onchange=renderEventList;
H('histEventList').onclick=e=>{const b=e.target.closest('[data-hedit]');if(b)editEvent(b.dataset.hedit)};
H('histToday').onclick=()=>{historyMonth=startMonth();renderCalendars()};
H('histCalendar').onclick=e=>{const b=e.target.closest('[data-hday]');if(b)showDayPopup(b.dataset.hday,b,'history')};
H('histReportCalendar').onclick=e=>{const b=e.target.closest('[data-hday]');if(b)showDayPopup(b.dataset.hday,b,'report')};
H('histReportPrev').onclick=()=>{reportMonth=moveMonth(reportMonth,-1);renderReportCalendar()};H('histReportNext').onclick=()=>{reportMonth=moveMonth(reportMonth,1);renderReportCalendar()};
for(const b of H('historyPage').querySelectorAll('[data-hist-month]'))b.onclick=()=>{historyMonth=moveMonth(historyMonth,Number(b.dataset.histMonth));renderCalendars()};
H('histPopupClose').onclick=hideDayPopup;
H('histPopupEntries').onclick=e=>{const b=e.target.closest('[data-hpick]');if(!b)return;const ev=hst.events.find(x=>x.id===b.dataset.hpick);hideDayPopup();if(!ev)return;if(popupMode==='history')editEvent(ev.id);else applyEventToReport(ev)};
document.addEventListener('pointerdown',e=>{if(!H('histDayPopup').hidden&&!e.target.closest('#histDayPopup,[data-hday]'))hideDayPopup()});
H('histUnlinkEvent').onclick=()=>{report.eventId=null;report.info.dateDisplay=null;renderReportCalendar();scheduleRender();toast('イベントとの連携を解除しました')};
H('histIncludeOthers').onchange=renderStats;H('histIncludeLive').onchange=renderStats;
H('histChartLimit').addEventListener('input',e=>{const raw=e.target.value;hst.chartLimit=normalizeChartLimit(raw);chartFocus=null;renderStats();persistHistory()});
H('histChartLimit').addEventListener('change',()=>refreshChartLimit());
H('histZoomOut').onclick=()=>setChartZoom(Math.max(1,Math.floor(hst.chartZoom/1.3)));
H('histZoomIn').onclick=()=>setChartZoom(Math.min(CHART_ZOOM_MAX,Math.max(hst.chartZoom+1,Math.ceil(hst.chartZoom*1.3))));
H('histZoomSlider').addEventListener('input',e=>setChartZoom(sliderToZoom(e.target.value)));
H('histZoomFit').onclick=fitChartZoom;
H('histChartLegend').onclick=e=>{const b=e.target.closest('[data-hfocus]');if(!b)return;chartFocus=chartFocus===b.dataset.hfocus?null:b.dataset.hfocus;renderStats()};
H('histChart').addEventListener('click',e=>{const b=e.target.closest('[data-hchart-person]');if(b){chartFocus=chartFocus===b.dataset.hchartPerson?null:b.dataset.hchartPerson;renderStats()}});
H('histChartPng').onclick=exportChartPng;
// Keep the right-hand report info linked to its event, including optional ratings.
for(const id of ['liteInfoDate','liteInfoVenue','liteInfoTitle'])H(id).addEventListener('change',syncFromReport);
H('liteReportMetrics').addEventListener('click',()=>setTimeout(syncFromReport,0));
// Keep standalone report loading and template switching supported by the prior editor.
H('liteTemplateFile').addEventListener('change',()=>setTimeout(renderReportCalendar,700));
H('liteProjectImport').addEventListener('change',()=>setTimeout(renderReportCalendar,350));
// Initialize: event history is usable without loading a graphic template.
resetEventForm();refreshChartZoom();renderHistory();renderReportCalendar();setWorkspace(window.__MEEGURI_PAGE==='report'?'report':'history');window.__meeguriSiteHistoryReady=restoreHistory();
})();
