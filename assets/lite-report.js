
'use strict';
// Hidden localization helper: converts known Sakamichi given names to Japanese.
// It does not change the original Romaji value saved in imported templates.
const LITE_MEMBERS=[{"group":"Sakurazaka46","name":"Hikari","jp":"光莉","full":"遠藤光莉","c1":"#9345C3","c2":"#9345C3","key":"Sakurazaka46_0","generation":2},{"group":"Sakurazaka46","name":"Rei","jp":"玲","full":"大園玲","c1":"#7642AA","c2":"#7642AA","key":"Sakurazaka46_1","generation":2},{"group":"Sakurazaka46","name":"Akiho","jp":"晶保","full":"大沼晶保","c1":"#48c6ed","c2":"#FFDA35","key":"Sakurazaka46_2","generation":2},{"group":"Sakurazaka46","name":"Marino","jp":"茉里乃","full":"幸阪茉里乃","c1":"#B6E5C7","c2":"#F0A4C7","key":"Sakurazaka46_3","generation":2},{"group":"Sakurazaka46","name":"Hono","jp":"保乃","full":"田村保乃","c1":"#48c6ed","c2":"#48c6ed","key":"Sakurazaka46_4","generation":2},{"group":"Sakurazaka46","name":"Karin","jp":"夏鈴","full":"藤吉夏鈴","c1":"#F8F8FC","c2":"#7642AA","key":"Sakurazaka46_5","generation":2},{"group":"Sakurazaka46","name":"Hikaru","jp":"ひかる","full":"森田ひかる","c1":"#d82c2c","c2":"#3283DD","key":"Sakurazaka46_7","generation":2},{"group":"Sakurazaka46","name":"Rena","jp":"麗奈","full":"守屋麗奈","c1":"#FFDA35","c2":"#EF71B6","key":"Sakurazaka46_8","generation":2},{"group":"Sakurazaka46","name":"Ten","jp":"天","full":"山﨑天","c1":"#F8F8FC","c2":"#31BA53","key":"Sakurazaka46_9","generation":2},{"group":"Sakurazaka46","name":"Rika","jp":"璃花","full":"石森璃花","c1":"#EF71B6","c2":"#31BA53","key":"Sakurazaka46_10","generation":3},{"group":"Sakurazaka46","name":"Riko","jp":"理子","full":"遠藤理子","c1":"#F0A4C7","c2":"#7642AA","key":"Sakurazaka46_11","generation":3},{"group":"Sakurazaka46","name":"Reina","jp":"麗奈","full":"小田倉麗奈","c1":"#EC2A97","c2":"#F8F8FC","key":"Sakurazaka46_12","generation":3},{"group":"Sakurazaka46","name":"Nagisa","jp":"凪紗","full":"小島凪紗","c1":"#48c6ed","c2":"#F48A35","key":"Sakurazaka46_13","generation":3},{"group":"Sakurazaka46","name":"Airi","jp":"愛季","full":"谷口愛季","c1":"#9345C3","c2":"#d82c2c","key":"Sakurazaka46_14","generation":3},{"group":"Sakurazaka46","name":"Yuzuki","jp":"優月","full":"中嶋優月","c1":"#EF71B6","c2":"#EF71B6","key":"Sakurazaka46_15","generation":3},{"group":"Sakurazaka46","name":"Mio","jp":"美青","full":"的野美青","c1":"#3283DD","c2":"#48c6ed","key":"Sakurazaka46_16","generation":3},{"group":"Sakurazaka46","name":"Itoha","jp":"純葉","full":"向井純葉","c1":"#48c6ed","c2":"#25CC9B","key":"Sakurazaka46_17","generation":3},{"group":"Sakurazaka46","name":"Yu","jp":"優","full":"村井優","c1":"#9345C3","c2":"#3283DD","key":"Sakurazaka46_18","generation":3},{"group":"Sakurazaka46","name":"Miu","jp":"美羽","full":"村山美羽","c1":"#7642AA","c2":"#9345C3","key":"Sakurazaka46_19","generation":3},{"group":"Sakurazaka46","name":"Shizuki","jp":"瞳月","full":"山下瞳月","c1":"#d82c2c","c2":"#48c6ed","key":"Sakurazaka46_20","generation":3},{"group":"Sakurazaka46","name":"Konomi","jp":"恋乃未","full":"浅井恋乃未","c1":"#25CC9B","c2":"#d82c2c","key":"Sakurazaka46_21","generation":4},{"group":"Sakurazaka46","name":"Hina","jp":"ひな","full":"稲熊ひな","c1":"#F48A35","c2":"#25CC9B","key":"Sakurazaka46_22","generation":4},{"group":"Sakurazaka46","name":"Haru","jp":"春","full":"勝又春","c1":"#F0A4C7","c2":"#d82c2c","key":"Sakurazaka46_23","generation":4},{"group":"Sakurazaka46","name":"Neo","jp":"愛桜","full":"佐藤愛桜","c1":"#F0A4C7","c2":"#48c6ed","key":"Sakurazaka46_24","generation":4},{"group":"Sakurazaka46","name":"Chihiro","jp":"智尋","full":"中川智尋","c1":"#7642AA","c2":"#FFDA35","key":"Sakurazaka46_25","generation":4},{"group":"Sakurazaka46","name":"Wako","jp":"和子","full":"松本和子","c1":"#F8F8FC","c2":"#25CC9B","key":"Sakurazaka46_26","generation":4},{"group":"Sakurazaka46","name":"Hiiro","jp":"陽色","full":"目黒陽色","c1":"#F0A4C7","c2":"#EC2A97","key":"Sakurazaka46_27","generation":4},{"group":"Sakurazaka46","name":"Ui","jp":"宇衣","full":"山川宇衣","c1":"#F8F8FC","c2":"#48c6ed","key":"Sakurazaka46_28","generation":4},{"group":"Sakurazaka46","name":"Momomi","jp":"桃実","full":"山田桃実","c1":"#48c6ed","c2":"#7642AA","key":"Sakurazaka46_29","generation":4},{"group":"Hinatazaka46","name":"Miku","jp":"美玖","full":"金村美玖","c1":"#85D7F3","c2":"#FFE346","key":"Hinatazaka46_30","generation":2},{"group":"Hinatazaka46","name":"Nao","jp":"菜緒","full":"小坂菜緒","c1":"#F9F9FB","c2":"#8452B2","key":"Hinatazaka46_31","generation":2},{"group":"Hinatazaka46","name":"Hinano","jp":"ひなの","full":"上村ひなの","c1":"#21C6A1","c2":"#ff1a1a","key":"Hinatazaka46_32","generation":3},{"group":"Hinatazaka46","name":"Mikuni","jp":"未来虹","full":"髙橋未来虹","c1":"#32B45E","c2":"#934BC9","key":"Hinatazaka46_33","generation":3},{"group":"Hinatazaka46","name":"Tamaki","jp":"瑶季","full":"石塚瑶季","c1":"#F4A8CE","c2":"#fa8500","key":"Hinatazaka46_35","generation":4},{"group":"Hinatazaka46","name":"Nanami","jp":"夏菜実","full":"小西夏菜実","c1":"#934BC9","c2":"#307AD8","key":"Hinatazaka46_36","generation":4},{"group":"Hinatazaka46","name":"Rio","jp":"理央","full":"清水理央","c1":"#85D7F3","c2":"#F16AB8","key":"Hinatazaka46_37","generation":4},{"group":"Hinatazaka46","name":"Yoko","jp":"陽子","full":"正源司陽子","c1":"#ff1a1a","c2":"#fa8500","key":"Hinatazaka46_38","generation":4},{"group":"Hinatazaka46","name":"Kirari","jp":"希来里","full":"竹内希来里","c1":"#FFE346","c2":"#ff1a1a","key":"Hinatazaka46_39","generation":4},{"group":"Hinatazaka46","name":"Honoka","jp":"帆夏","full":"平尾帆夏","c1":"#85D7F3","c2":"#fa8500","key":"Hinatazaka46_40","generation":4},{"group":"Hinatazaka46","name":"Mitsuki","jp":"海月","full":"平岡海月","c1":"#307AD8","c2":"#FFE346","key":"Hinatazaka46_41","generation":4},{"group":"Hinatazaka46","name":"Kaho","jp":"果歩","full":"藤嶌果歩","c1":"#F4A8CE","c2":"#307AD8","key":"Hinatazaka46_42","generation":4},{"group":"Hinatazaka46","name":"Sumire","jp":"すみれ","full":"宮地すみれ","c1":"#8452B2","c2":"#ff1a1a","key":"Hinatazaka46_43","generation":4},{"group":"Hinatazaka46","name":"Haruka","jp":"葉留花","full":"山下葉留花","c1":"#fbc6e7","c2":"#21C6A1","key":"Hinatazaka46_44","generation":4},{"group":"Hinatazaka46","name":"Rina","jp":"莉奈","full":"渡辺莉奈","c1":"#307AD8","c2":"#F9F9FB","key":"Hinatazaka46_45","generation":4},{"group":"Hinatazaka46","name":"Mizuki","jp":"美月","full":"大田美月","c1":"#F4A8CE","c2":"#F16AB8","key":"Hinatazaka46_46","generation":5},{"group":"Hinatazaka46","name":"Manami","jp":"愛実","full":"大野愛実","c1":"#ff1a1a","c2":"#ff1a1a","key":"Hinatazaka46_47","generation":5},{"group":"Hinatazaka46","name":"Saki","jp":"紗希","full":"片山紗希","c1":"#85D7F3","c2":"#85D7F3","key":"Hinatazaka46_48","generation":5},{"group":"Hinatazaka46","name":"Hinano","jp":"妃那乃","full":"蔵盛妃那乃","c1":"#F4A8CE","c2":"#ff1a1a","key":"Hinatazaka46_49","generation":5},{"group":"Hinatazaka46","name":"Niina","jp":"新奈","full":"坂井新奈","c1":"#F9F9FB","c2":"#F9F9FB","key":"Hinatazaka46_50","generation":5},{"group":"Hinatazaka46","name":"Yu","jp":"優羽","full":"佐藤優羽","c1":"#21C6A1","c2":"#21C6A1","key":"Hinatazaka46_51","generation":5},{"group":"Hinatazaka46","name":"Izuki","jp":"衣珠季","full":"下田衣珠季","c1":"#85D7F3","c2":"#21C6A1","key":"Hinatazaka46_52","generation":5},{"group":"Hinatazaka46","name":"Rika","jp":"俐香","full":"高井俐香","c1":"#934BC9","c2":"#FFE346","key":"Hinatazaka46_53","generation":5},{"group":"Hinatazaka46","name":"Niko","jp":"仁香","full":"鶴崎仁香","c1":"#FFE346","c2":"#fa8500","key":"Hinatazaka46_54","generation":5},{"group":"Hinatazaka46","name":"Sakura","jp":"桜","full":"松尾桜","c1":"#F4A8CE","c2":"#F9F9FB","key":"Hinatazaka46_55","generation":5},{"group":"Nogizaka46","name":"Renka","jp":"蓮加","full":"岩本蓮加","c1":"#e99bbd","c2":"#E34150","key":"Nogizaka46_57","generation":3},{"group":"Nogizaka46","name":"Sakura","jp":"さくら","full":"遠藤さくら","c1":"#F9FAFD","c2":"#e99bbd","key":"Nogizaka46_58","generation":4},{"group":"Nogizaka46","name":"Haruka","jp":"遥香","full":"賀喜遥香","c1":"#F29A32","c2":"#37B163","key":"Nogizaka46_59","generation":4},{"group":"Nogizaka46","name":"Saya","jp":"紗耶","full":"金川紗耶","c1":"#E34150","c2":"#91cfe7","key":"Nogizaka46_60","generation":4},{"group":"Nogizaka46","name":"Haruka","jp":"明香","full":"黒見明香","c1":"#8453B6","c2":"#37B163","key":"Nogizaka46_61","generation":4},{"group":"Nogizaka46","name":"Yuna","jp":"柚菜","full":"柴田柚菜","c1":"#3171CB","c2":"#97D95B","key":"Nogizaka46_62","generation":4},{"group":"Nogizaka46","name":"Mayu","jp":"真佑","full":"田村真佑","c1":"#8453B6","c2":"#91cfe7","key":"Nogizaka46_63","generation":4},{"group":"Nogizaka46","name":"Ayame","jp":"あやめ","full":"筒井あやめ","c1":"#8453B6","c2":"#8453B6","key":"Nogizaka46_64","generation":4},{"group":"Nogizaka46","name":"Runa","jp":"瑠奈","full":"林瑠奈","c1":"#e99bbd","c2":"#e99bbd","key":"Nogizaka46_65","generation":4},{"group":"Nogizaka46","name":"Nao","jp":"奈於","full":"弓木奈於","c1":"#E34150","c2":"#97D95B","key":"Nogizaka46_66","generation":4},{"group":"Nogizaka46","name":"Mao","jp":"茉央","full":"五百城茉央","c1":"#37BCC9","c2":"#3171CB","key":"Nogizaka46_67","generation":5},{"group":"Nogizaka46","name":"Teresa","jp":"瑛紗","full":"池田瑛紗","c1":"#F9FAFD","c2":"#37B163","key":"Nogizaka46_68","generation":5},{"group":"Nogizaka46","name":"Miku","jp":"美空","full":"一ノ瀬美空","c1":"#91cfe7","c2":"#91cfe7","key":"Nogizaka46_69","generation":5},{"group":"Nogizaka46","name":"Nagi","jp":"和","full":"井上和","c1":"#F9FAFD","c2":"#E34150","key":"Nogizaka46_70","generation":5},{"group":"Nogizaka46","name":"Hina","jp":"姫奈","full":"岡本姫奈","c1":"#8453B6","c2":"#3171CB","key":"Nogizaka46_71","generation":5},{"group":"Nogizaka46","name":"Aya","jp":"彩","full":"小川彩","c1":"#F9FAFD","c2":"#F9FAFD","key":"Nogizaka46_72","generation":5},{"group":"Nogizaka46","name":"Iroha","jp":"いろは","full":"奥田いろは","c1":"#e99bbd","c2":"#97D95B","key":"Nogizaka46_73","generation":5},{"group":"Nogizaka46","name":"Sakura","jp":"桜","full":"川﨑桜","c1":"#e99bbd","c2":"#37B163","key":"Nogizaka46_74","generation":5},{"group":"Nogizaka46","name":"Satsuki","jp":"咲月","full":"菅原咲月","c1":"#e99bbd","c2":"#91cfe7","key":"Nogizaka46_75","generation":5},{"group":"Nogizaka46","name":"Nao","jp":"奈央","full":"冨里奈央","c1":"#37BCC9","c2":"#37BCC9","key":"Nogizaka46_76","generation":5},{"group":"Nogizaka46","name":"Aruno","jp":"アルノ","full":"中西アルノ","c1":"#37BCC9","c2":"#91cfe7","key":"Nogizaka46_77","generation":5},{"group":"Nogizaka46","name":"Kokone","jp":"心響","full":"愛宕心響","c1":"#e99bbd","c2":"#3171CB","key":"Nogizaka46_78","generation":6},{"group":"Nogizaka46","name":"Hinano","jp":"ひなの","full":"大越ひなの","c1":"#F9FAFD","c2":"#F3D93E","key":"Nogizaka46_79","generation":6},{"group":"Nogizaka46","name":"Reina","jp":"玲奈","full":"小津玲奈","c1":"#8453B6","c2":"#37BCC9","key":"Nogizaka46_80","generation":6},{"group":"Nogizaka46","name":"Akari","jp":"朱莉","full":"海邉朱莉","c1":"#3171CB","c2":"#E34150","key":"Nogizaka46_81","generation":6},{"group":"Nogizaka46","name":"Hina","jp":"晃菜","full":"川端晃菜","c1":"#37B163","c2":"#91cfe7","key":"Nogizaka46_82","generation":6},{"group":"Nogizaka46","name":"Yuna","jp":"佑捺","full":"鈴木佑捺","c1":"#F9FAFD","c2":"#91cfe7","key":"Nogizaka46_83","generation":6},{"group":"Nogizaka46","name":"Mitsuki","jp":"心月","full":"瀬戸口心月","c1":"#3171CB","c2":"#F3D93E","key":"Nogizaka46_84","generation":6},{"group":"Nogizaka46","name":"Rio","jp":"凛桜","full":"長嶋凛桜","c1":"#e99bbd","c2":"#F29A32","key":"Nogizaka46_85","generation":6},{"group":"Nogizaka46","name":"Mirine","jp":"三莉音","full":"増田三莉音","c1":"#3171CB","c2":"#3171CB","key":"Nogizaka46_86","generation":6},{"group":"Nogizaka46","name":"Urumi","jp":"麗心","full":"森平麗心","c1":"#F3D93E","c2":"#F3D93E","key":"Nogizaka46_87","generation":6},{"group":"Nogizaka46","name":"Moeka","jp":"萌華","full":"矢田萌華","c1":"#F9FAFD","c2":"#8453B6","key":"Nogizaka46_88","generation":6}];
const LITE_GROUPS={"櫻坂46":"Sakurazaka46","日向坂46":"Hinatazaka46","乃木坂46":"Nogizaka46"};
const LITE_MASTER={Sakurazaka46:'Shizuki',Hinatazaka46:'Yoko',Nogizaka46:'Satsuki'};
// Each catalog record stores its own fixed generation, independent of array index.
// Removing a graduate no longer moves subsequent members into another generation.
// Grouping applies consistently to the speaker, popup, and centered-introduction galleries.

function liteGroup(){const g=String(tpl.group||'');if(g.includes('櫻'))return'Sakurazaka46';if(g.includes('日向'))return'Hinatazaka46';if(g.includes('乃木'))return'Nogizaka46';return Object.keys(LITE_MASTER).find(k=>g.toLowerCase().includes(k.toLowerCase()))||'Nogizaka46'}
function liteMatchMember(p){
  const imported=liteImportedByKey(p?._liteProfileKey||p?._liteMemberKey);
  if(imported)return imported;
  if(p._liteMemberKey){const row=LITE_MEMBERS.find(m=>m.key===p._liteMemberKey);if(row)return row}
  const name=String(p.name||'').normalize('NFKC').trim().toLowerCase();
  if(!name)return null;
  const candidates=LITE_MEMBERS.filter(m=>m.group===liteGroup()&&(m.name.toLowerCase()===name||m.jp===name||m.full===p.name));
  if(candidates.length===1)return candidates[0];
  if(candidates.length>1){const eq=candidates.find(m=>m.c1.toLowerCase()===String(p.color1).toLowerCase()&&m.c2.toLowerCase()===String(p.color2).toLowerCase());return eq||candidates[0]}
  return null;
}
function personJapaneseName(p){if(p._liteJapanese)return p._liteJapanese;const m=liteMatchMember(p);return m?m.jp:p.name}
function japaneseNameFont(p){
  const base=fontName(p.nameFont), group=liteGroup();
  // Use each group's original font as first choice. Japanese glyphs fall back
  // to a distinct embedded Japanese-capable face when a Latin font lacks them.
  const names=(tpl.fonts||[]).map(f=>f.name);
  const choose=s=>names.find(n=>n.toLowerCase().includes(s.toLowerCase()));
  const backup=group==='Sakurazaka46'?(choose('LINESeedJP')||choose('HinaMincho')):group==='Hinatazaka46'?(choose('HinaMincho')||choose('LINESeedJP')):(choose('YeZi')||choose('HinaMincho'));
  return backup?`${base.replace(/,sans-serif\s*$/,'')},"${backup}",sans-serif`:base;
}
let liteReady=false,liteActive=null,liteSpeaker='',liteMeId='',liteProjectName='ミーグリレポ',liteIsComposing=false,liteInputTimer=null;
let liteSelf={mode:'photo',name:'私',photo:''};let liteZoomSaved=0.65;
// Only profiles in the user-imported person library belong in the report galleries.
// The fixed roster is retained privately for Japanese-name lookup and older report IDs,
// but it never generates a selectable member card.
function liteImportedCatalog(){
 const source=typeof window.__chronicleImportedProfiles==='function'?window.__chronicleImportedProfiles():[];
 return (Array.isArray(source)?source:[]).filter(p=>p&&p.id).map(p=>({
  key:String(p.id),group:String(p.group||'other'),name:String(p.romaji||p.short||p.jp||'').trim(),
  jp:String(p.short||p.jp||p.romaji||'?'),full:String(p.jp||p.short||p.romaji||''),
  c1:p.c1||'#dca1c7',c2:p.c2||'#a991d4',generation:Number(p.gen)||0,
  image:typeof p.image==='string'?p.image:'',imported:true
 }));
}
function liteImportedByKey(key){return liteImportedCatalog().find(m=>m.key===key)||null}
const liteCatalogFor=()=>liteImportedCatalog().filter(m=>m.group===liteGroup());
function liteSelectFirstImported(){
 const list=liteCatalogFor();
 const selected=liteImportedByKey(liteSpeaker);
 if(liteSpeaker==='__me__'||(selected&&selected.group===liteGroup()))return;
 // When there are no imported profiles, the user's own avatar remains selectable.
 liteSpeaker=list[0]?.key||'__me__';
}
// The history module calls this whenever profiles are added, restored or renamed.
window.__meeguriProfilesChanged=()=>{
 if(!liteReady)return;
 for(const p of tpl.people){
  const imported=liteImportedByKey(p._liteProfileKey||p._liteMemberKey);
  if(!imported)continue;
  p.color1=imported.c1;p.color2=imported.c2;
  p._liteJapanese=imported.jp;p._liteFullName=imported.full;
  if(!p._litePhotoCustomized)p.image=imported.image||'';
 }
 liteSelectFirstImported();litePersonOptionHTML();liteIntroRefreshGallery();
 if(liteActive)litePopulateDialogSpeakers(report.items.find(i=>i.id===liteActive)?.speaker);
 scheduleRender();
};
const liteEls=id=>document.getElementById(id);

// V6: report-level optional centered idol introduction. Original template remains unchanged.
function liteIntroSettings(){
 if(!report.intro||typeof report.intro!=='object')report.intro={};
 const d={enabled:false,personId:'',memberKey:'',fullName:'',font:'__dialogue__',size:38,color:'',avatarSize:116,bottomGap:32};
 for(const [k,v] of Object.entries(d))if(report.intro[k]===undefined||report.intro[k]===null)report.intro[k]=v;
 return report.intro;
}
function liteIntroPerson(){
 const cfg=liteIntroSettings();
 let p=tpl.people.find(p=>p.id===cfg.personId);
 if(!p&&cfg.memberKey){const m=liteImportedByKey(cfg.memberKey)||LITE_MEMBERS.find(m=>m.key===cfg.memberKey);if(m)p=liteFindTemplatePerson(m)}
 return p&&p.name?p:null;
}
function liteIntroEnabled(){return !!(liteReady&&liteIntroSettings().enabled&&liteIntroPerson())}
function liteIntroHeight(){
 if(!liteIntroEnabled())return 0;
 const c=liteIntroSettings(),size=clamp(numVal(c.avatarSize,116),50,240),font=clamp(numVal(c.size,38),18,86);
 return Math.ceil(size+font*1.55+clamp(numVal(c.bottomGap,32),0,200)+17);
}
function liteIntroFontFamily(){
 const c=liteIntroSettings(),selected=(c.font&&c.font!=='__dialogue__')?c.font:(liteDialogueFontValue()??tpl.dialogue.font);
 const primary=fontName(selected);
 // Custom Latin typefaces lack CJK glyphs. Retain the selected family first and
 // automatically fall back to a CJK face included in the imported template.
 const names=(tpl.fonts||[]).map(x=>String(x.name||''));
 const f=names.find(x=>/HinaMincho|LINE.?Seed.?JP|YeZi|Han|Mincho/i.test(x))||'';
 return primary+(f?`,"${f.replace(/"/g,'')}","Yu Gothic",sans-serif`:',"Yu Gothic","Meiryo",sans-serif');
}
function liteIntroSVG(){
 if(!liteIntroEnabled())return '';
 const c=liteIntroSettings(),p=liteIntroPerson(),r=clamp(numVal(c.avatarSize,116),50,240)/2;
 const fontSize=clamp(numVal(c.size,38),18,86),cx=panelXForRender()+tpl.panelWidth/2,top=firstDialogueTop();
 const name=String(c.fullName||liteMatchMember(p)?.full||personJapaneseName(p)).trim();
 const baseY=top+r*2+fontSize+18;
 const color=c.color||p.nameColor||tpl.bubbles.artist.textColor||'#9760a9';
 const portrait=liteOriginalAvatarSVG({...p,showName:false},cx,top+r,r,'intro_center_p0',false);
 // Same dialogue typography by default, but freely selectable from embedded fonts.
 const nameSVG=svgT(cx,baseY,name,fontSize,color,`font-family="${esc(liteIntroFontFamily())}" text-anchor="middle" font-weight="500" paint-order="stroke fill" stroke="#ffffff" stroke-opacity=".58" stroke-width=".65"`);
 return `<g data-idol-intro="true" style="pointer-events:none">${portrait}${nameSVG}</g>`;
}
function liteIntroRefreshFontList(){
 const c=liteIntroSettings(),sel=liteEls('liteIntroFont'),v=c.font||'__dialogue__';
 const families=[['__dialogue__','セリフと同じフォント（標準）'],...builtinFonts.map((_,i)=>[String(i),['Yu Gothic / ヒラギノ','Noto Sans JP','ヒラギノ明朝','游明朝','Georgia','Arial'][i]]),...customFonts.map(x=>['custom:'+x,x+'（テンプレート収録）'])];
 sel.innerHTML=families.map(([value,label])=>`<option value="${esc(value)}" ${value===String(v)?'selected':''}>${esc(label)}</option>`).join('');
}
function liteIntroRefresh(){
 const c=liteIntroSettings(),p=liteIntroPerson(),m=p&&liteMatchMember(p);
 liteEls('liteIntroEnabled').checked=!!c.enabled;
 liteEls('liteIntroFullName').value=c.fullName||'';
 liteEls('liteIntroSize').value=c.size;
 liteEls('liteIntroAvatarSize').value=c.avatarSize;
 liteEls('liteIntroBottomGap').value=c.bottomGap;
 liteEls('liteIntroColor').value=/^#[0-9a-f]{6}$/i.test(c.color)?c.color:(p?.nameColor&&/^#[0-9a-f]{6}$/i.test(p.nameColor)?p.nameColor:'#9061ae');
 liteIntroRefreshFontList();
 liteEls('liteIntroStatus').textContent=p?(m?.full||c.fullName||p.name):'アイドル未設定';
 const thumb=liteEls('liteIntroThumb');thumb.innerHTML=p?.image?`<img src="${esc(p.image)}" alt="" loading="lazy">`:esc(m?.jp?.slice(0,1)||'✿');
 thumb.style.borderColor=p?.color1||'';
 thumb.style.boxShadow=p?`0 0 0 2px ${p.color2||'#dc9bc5'}77`:'';
 liteIntroRefreshGallery();
}
function liteIntroRefreshGallery(){
 const c=liteIntroSettings();
 const selected=c.memberKey||c.personId||'';
 liteGalleryHTML('liteIntroGallery',liteEls('liteIntroSearch').value||'',selected,{idolOnly:true});
}
function liteIntroChooseMember(key){
 if(!liteReady||!key||key==='__me__')return;
 const personId=liteResolveSpeaker(key);
 const selected=tpl.people.find(p=>p.id===personId);
 if(!selected){toast('アイドルが見つかりません');return}
 liteIntroUsePerson(selected);
}
function liteIntroUsePerson(p){
 if(!p||!p.name){toast('アイドルを選択してください');return false}
 const c=liteIntroSettings(),m=liteMatchMember(p);
 c.personId=p.id;c.memberKey=m?.key||p._liteMemberKey||'';
 c.fullName=m?.full||p._liteFullName||p.name;c.enabled=true;
 if(!c.color)c.color=p.nameColor||'#9061ae';
 liteEls('liteIntroDetails').open=true;
 liteIntroRefresh();scheduleRender();return true;
}
function liteIntroUseSelected(){
 if(liteSpeaker==='__me__'){toast('自分ではなくアイドルを選択してください');return}
 const id=liteResolveSpeaker(liteSpeaker);
 liteIntroUsePerson(tpl.people.find(p=>p.id===id));
}
async function liteIntroImportPerson(file){
 const json=JSON.parse(await file.text()),raw=json.person||(json.kind==='meeguri-person-v1'?json.person:null)||json;
 if(!raw||typeof raw!=='object'||!String(raw.name||'').trim())throw new Error('有効な人物JSONを選択してください');
 const potential=LITE_MEMBERS.filter(x=>x.group===liteGroup()&&(x.name.toLowerCase()===String(raw.name).trim().toLowerCase()||x.full===raw.name));
 const m=potential.length===1?potential[0]:potential.find(x=>x.c1.toLowerCase()===String(raw.color1||'').toLowerCase()&&x.c2.toLowerCase()===String(raw.color2||'').toLowerCase())||null;
 let dest=m?liteFindTemplatePerson(m):tpl.people.find(p=>p.name===raw.name);
 const base={...person('intro_'+uid(),String(raw.name),raw.color1||'#dba9ce',raw.color2||'#956eac'),...structuredClone(raw)};
 if(dest){const id=dest.id;Object.assign(dest,base,{id})}
 else{dest={...base,id:'intro_'+uid()};tpl.people.push(dest)}
 if(m){dest.name=m.name;dest._liteMemberKey=m.key;dest._liteJapanese=m.jp;dest._liteFullName=m.full}
 else dest._liteFullName=String(json.fullName||raw.fullName||raw.name);
 liteIntroUsePerson(dest);litePersonOptionHTML();
 if(typeof window.__chronicleImportPeople==='function')await window.__chronicleImportPeople([file]);
 toast('人物JSONを中央紹介に読み込みました ♡');
}

function liteMyPerson(){let p=tpl.people.find(p=>p.id===liteMeId);if(!p){p=tpl.people.find(p=>!String(p.name||'').trim());if(p)liteMeId=p.id}return p}
function liteEnsureSelf(){let p=tpl.people.find(p=>!String(p.name||'').trim());if(!p){p=person('me_'+uid(),'','#e29cc5','#9b66b4');tpl.people.push(p)}liteMeId=p.id;return p}
function liteFindTemplatePerson(m){
 return tpl.people.find(p=>p._liteProfileKey===m.key||p._liteMemberKey===m.key)||
  tpl.people.find(p=>p.name===m.name&&liteMatchMember(p)?.key===m.key);
}
function liteResolveSpeaker(id){
 if(id==='__me__')return liteMyPerson()?.id;
 // Prefer the imported JSON's avatar, colors and name over the built-in roster.
 const imported=liteImportedByKey(id);
 if(imported){
  const existing=liteFindTemplatePerson(imported)||tpl.people.find(p=>p.id===id);
  if(existing){
   existing.color1=imported.c1;existing.color2=imported.c2;
   existing._liteProfileKey=imported.key;existing._liteMemberKey=imported.key;
   existing._liteJapanese=imported.jp;existing._liteFullName=imported.full;
   if(!existing._litePhotoCustomized)existing.image=imported.image||'';
   return existing.id;
  }
  const master=tpl.people.find(p=>p.name===LITE_MASTER[liteGroup()])||
   tpl.people.find(p=>p.name&&liteMatchMember(p)?.group===liteGroup())||
   tpl.people.find(p=>String(p.name||'').trim())||person(uid(),imported.name,imported.c1,imported.c2);
  const created={...structuredClone(master),id:'lite_'+uid(),name:imported.name,
   color1:imported.c1,color2:imported.c2,image:imported.image,
   _liteMemberKey:imported.key,_liteProfileKey:imported.key,
   _liteJapanese:imported.jp,_liteFullName:imported.full};
  tpl.people.push(created);return created.id;
 }
 const existing=tpl.people.find(p=>p.id===id);if(existing)return existing.id;
 // Compatibility for older reports whose speakers predate the history library.
 const m=LITE_MEMBERS.find(m=>m.key===id);if(!m)return null;
 const found=liteFindTemplatePerson(m);if(found)return found.id;
 const master=tpl.people.find(p=>p.name===LITE_MASTER[m.group])||tpl.people.find(p=>p.name&&liteMatchMember(p)?.group===m.group)||tpl.people.find(p=>String(p.name||'').trim())||person(uid(),m.name,m.c1,m.c2);
 const created={...structuredClone(master),id:'lite_'+uid(),name:m.name,color1:m.c1,color2:m.c2,_liteMemberKey:m.key,_liteJapanese:m.jp};
 tpl.people.push(created);return created.id;
}
// Chronicle V2.5: selecting a meet-and-greet event sets its artist as the
// active speaker, and keeps existing dialogue text while remapping idol lines.
// The event-history module calls this hook after it has loaded its profiles.
window.__chronicleSetEventArtistSpeaker=(memberKey)=>{
  if(!liteReady||!memberKey)return false;
  const member=liteImportedByKey(memberKey)||LITE_MEMBERS.find(m=>m.key===memberKey);
  if(!member)return false;
  if(liteActive)liteCommitEditor();
  const resolved=liteResolveSpeaker(memberKey);
  if(!resolved)return false;
  const meId=liteEnsureSelf().id;
  // For a single-idol ミーグリ / リアミ, every non-self line belongs to that artist.
  // Preserve line ordering, content, separators, and per-line typography.
  for(const line of report.items){
    if(line.type==='line'&&line.speaker!==meId)line.speaker=resolved;
  }
  liteSpeaker=memberKey;
  litePersonOptionHTML();
  if(liteActive)litePopulateDialogSpeakers(resolved);
  scheduleRender();
  return true;
};
function liteGalleryEntries(){
 const me=liteMyPerson();
 return [{id:'__me__',jp:'自分',romaji:'Me',sub:'自分のアイコン',me:true,c1:me?.color1||'#e29cc5',c2:me?.color2||'#9b66b4',gen:0},
  ...liteCatalogFor().map(m=>({id:m.key,jp:m.jp,romaji:m.name,sub:m.full,c1:m.c1,c2:m.c2,gen:m.generation||0,m}))];
}
function litePhotoForTile(entry){
 if(entry.me){return liteSelf.mode==='photo'?(liteSelf.photo||liteMyPerson()?.image||''):''}
 if(entry.m){
  const p=liteFindTemplatePerson(entry.m);
  if(p?._litePhotoCustomized)return p.image||'';
  return entry.m.image||p?.image||'';
 }
 return entry.p?.image||'';
}
function liteGalleryThumb(entry,masterImage){
 const photo=litePhotoForTile(entry);
 const ring=`--lc1:${esc(entry.c1||'#e29cc5')};--lc2:${esc(entry.c2||'#9b66b4')}`;
 const content=photo&&photo!==masterImage?`<span class="lite-mini-photo"><img src="${esc(photo)}" alt="" loading="lazy"></span>`:
  photo&&masterImage?`<span class="lite-mini-photo is-fallback"></span>`:
  !entry.me&&masterImage&&entry.m?`<span class="lite-mini-photo is-fallback"></span>`:
  `<span class="lite-mini-photo">${esc((entry.jp||'◉').slice(0,1))}</span>`;
 return `<span class="lite-mini-ring" style="${ring}">${content}</span>`;
}
function liteGalleryHTML(hostId,search,selected,options={}){
 const box=liteEls(hostId);if(!box)return;
 const norm=s=>String(s||'').normalize('NFKC').toLowerCase();
 const filter=norm(search.trim());
 const entries=liteGalleryEntries().filter(x=>!options.idolOnly||!x.me).filter(x=>!filter||[x.jp,x.romaji,x.sub].some(s=>norm(s).includes(filter)));
 const master=tpl.people.find(p=>p.name===LITE_MASTER[liteGroup()])||tpl.people.find(p=>p.name&&liteMatchMember(p)?.group===liteGroup());
 const masterPhoto=''; // No shared master image: report thumbnails come from imported JSONs.
 box.style.setProperty('--lite-gallery-master',masterPhoto?`url("${masterPhoto}")`:'none');
 const top=box.scrollTop;
 const openStates=box.dataset.renderGroup===liteGroup()?new Map([...box.querySelectorAll('details.lite-member-generation')].map(d=>[d.dataset.gen,d.open])):new Map();
 box.dataset.renderGroup=liteGroup();
 const buckets=new Map();
 for(const e of entries){const key=e.me?'self':e.gen<0?'other':e.gen||'other';if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(e)}
 // Correct order even when a search returns only a subset.
 const ordered=[...(buckets.has('self')?['self']:[]),...[...buckets.keys()].filter(k=>typeof k==='number').sort((a,b)=>a-b),...(buckets.has('other')?['other']:[])];
 box.innerHTML=ordered.map(g=>{
  const a=buckets.get(g),label=g==='self'?'自分':g==='other'?'その他':`${['零','一','二','三','四','五','六','七'][g]||g}期生`;
  const tiles=a.map(e=>{
   const surname=e.m&&e.sub.endsWith(e.jp)?e.sub.slice(0,-e.jp.length):e.romaji;
   const second=e.me?'Me':`${surname||e.romaji} · ${e.romaji}`;
   return `<button type="button" class="lite-member-choice${e.id===selected?' is-selected':''}" data-lite-member="${esc(e.id)}" role="radio" aria-checked="${e.id===selected?'true':'false'}" aria-label="${esc(e.sub+' '+e.romaji)}" title="${esc(e.sub+' / '+e.romaji)}">${liteGalleryThumb(e,masterPhoto)}<span class="lite-member-text"><strong>${esc(e.jp)}</strong><small>${esc(second)}</small></span></button>`;
  }).join('');
  return `<details class="lite-member-generation" data-gen="${esc(g)}" ${openStates.get(String(g))===false?'':'open'}><summary>${esc(label)}<span class="lite-generation-count">${a.length}人</span></summary><div class="lite-generation-grid" role="radiogroup" aria-label="${esc(label)}">${tiles}</div></details>`;
 }).join('')||'<div class="lite-gallery-empty">人物JSONを読み込んでください（イベント履歴、または左下のアップロード）。</div>';
 box.scrollTop=top;
}
function litePersonOptionHTML(){
 liteGalleryHTML('litePersonSelect',liteEls('liteSearch').value||'',liteSpeaker);
 litePersonPreview();
 const n=liteCatalogFor().length;const note=liteEls('litePeopleImportNote');
 if(note)note.textContent=n?`人物JSONから ${n} 名を表示中（${tpl.group||'テンプレート'}）。写真・ペンライト色は人物JSONを使用。`:'人物JSON未読込。イベント履歴ページ、またはここから人物JSON / ZIPを取り込めます。';
}
function litePersonPreview(){
 const m=liteImportedByKey(liteSpeaker),p=liteSpeaker==='__me__'?liteMyPerson():tpl.people.find(p=>p.id===liteSpeaker),item=m||p;const box=liteEls('litePersonPreview');
 if(!item){box.innerHTML='';liteUpdateIdolPhotoControls();return}
 const c1=item.c1||p?.color1||'#f2adce',c2=item.c2||p?.color2||'#987ac1',jp=m?.jp||personJapaneseName(p||{name:'自分'}),sub=m?.full||(p?.name?'テンプレートの人物':'自分');
 box.innerHTML=`<div class="lite-person-pill"><span class="circle" style="--pc1:${esc(c1)};--pc2:${esc(c2)}"></span><div><strong>${esc(jp||'自分')}</strong><small>${esc(sub)}</small></div></div>`;
 liteUpdateIdolPhotoControls();
}
// Preview the exact idol selected in the speaker list, without changing others.
// Uploaded photos live in the person.image field and are therefore embedded in the
// project JSON (together with its template, fonts and other images).
function liteSelectedIdolPerson(create=false){
 if(!liteReady||!liteSpeaker||liteSpeaker==='__me__')return null;
 const member=liteImportedByKey(liteSpeaker);
 if(member){
  const found=liteFindTemplatePerson(member);
  if(found||!create)return found||null;
  const id=liteResolveSpeaker(member.key);
  return tpl.people.find(p=>p.id===id)||null;
 }
 return tpl.people.find(p=>p.id===liteSpeaker&&String(p.name||'').trim())||null;
}
function liteUpdateIdolPhotoControls(){
 const card=liteEls('liteIdolCard');if(!card)return;
 const isMe=!liteReady||liteSpeaker==='__me__';card.classList.toggle('is-me',isMe);
 const file=liteEls('liteIdolPhotoInput'),clear=liteEls('liteIdolPhotoClear');file.disabled=isMe;
 const member=liteImportedByKey(liteSpeaker);
 const person=liteSelectedIdolPerson(false);
 const master=member?tpl.people.find(p=>p.name===LITE_MASTER[member.group])||tpl.people.find(p=>String(p.name||'').trim()):null;
 const photo=person?._litePhotoCustomized?(person.image||''):(member?.image||person?.image||'');
 const title=isMe?'自分':member?.jp||person&&personJapaneseName(person)||'アイドル';
 liteEls('liteIdolPhotoName').textContent=title;
 const label=liteEls('liteIdolPhotoStatus');
 label.textContent=isMe?'自分の写真は下の「自分のアイコン」で変更できます':!photo?'写真なし · アップロードしてください':person?.image?'写真を読み込み済み · 変更できます':'グループの写真を使用中 · 変更できます';
 const thumb=liteEls('liteIdolThumb');
 thumb.innerHTML=photo?`<img src="${esc(photo)}" alt="${esc(title)}の写真">`:esc(title.slice(0,1)||'◉');
 if(person){const c1=person.color1||'#c397dd',c2=person.color2||'#d69cbd';thumb.style.borderColor=c1;thumb.style.boxShadow=`0 0 0 2px ${c2}55`;}else{thumb.style.borderColor='';thumb.style.boxShadow=''}
 clear.disabled=isMe||!person?.image;
}
// Preserve template's original Japanese font, layout and penlight ring geometry.
const liteOriginalAvatarSVG=avatarSVG;
avatarSVG=function(p,cx,cy,r,key,editor){
 if(p?.id===liteMeId||p&&!p.name){
  const config={...p,image:liteSelf.mode==='name'?'':(liteSelf.photo||p.image||''),name:''};
  const orig=liteOriginalAvatarSVG(config,cx,cy,r,key,editor);
  if(liteSelf.mode==='name'){
   const radius=r-Math.max(3,numVal(p.ringWidth,6))-5;
   const shown=String(liteSelf.name||'私'); const size=shown.length>=6?Math.min(15,r*.38):shown.length>=4?Math.min(18,r*.47):Math.min(23,r*.66);
   return orig+`<g><circle cx="${cx}" cy="${cy}" r="${Math.max(1,radius-2)}" fill="#fff7fc"/><text x="${cx}" y="${cy+size*.33}" font-size="${size}" text-anchor="middle" fill="${esc(p.nameColor||'#9061ae')}" font-weight="750" font-family="${esc(japaneseNameFont(p))}">${esc(shown)}</text></g>`
  }
  return orig;
 }
 const member=liteMatchMember(p);
 const rendered=member&&p.name!==member.name?{...p,name:member.name}:p;
 return liteOriginalAvatarSVG(liteIntroEnabled()?{...rendered,showName:false}:rendered,cx,cy,r,key,editor);
};
function liteReadSelf(){const p=liteEnsureSelf();liteSelf={mode:'photo',name:'私',photo:p.image||''};}
function liteUpdateSelfControls(){
 const p=liteMyPerson();if(!p)return;
 liteEls('liteModePhoto').classList.toggle('active',liteSelf.mode==='photo');
 liteEls('liteModeName').classList.toggle('active',liteSelf.mode==='name');
 liteEls('liteMyPhotoSection').style.display=liteSelf.mode==='photo'?'block':'none';
 liteEls('liteMyNameSection').style.display=liteSelf.mode==='name'?'block':'none';
 liteEls('liteMyName').value=liteSelf.name;
 liteEls('liteMyColor1').value=p.color1||'#e29cc5';liteEls('liteMyColor2').value=p.color2||'#9b66b4';
 liteEls('litePhotoNote').textContent=liteSelf.photo?'✓ 写真を読み込み済み · プロジェクトに保存されます':'写真はプロジェクトJSONに埋め込まれます。';
}
function liteRefreshSpacing(){
 const pairs=[['lineGap','liteLineGap','liteLineGapOutput'],['blockGap','liteDialogueGap','liteDialogueGapOutput']];
 for(const [key,rangeId,outputId] of pairs){
  const el=liteEls(rangeId),v=liteGapValue(key);
  // Do not lose a larger value from an imported project.
  if(v>Number(el.max))el.max=Math.ceil(v);
  el.value=v;
  liteEls(outputId).textContent=Number(v).toLocaleString('ja-JP')+' px';
 }
 liteEls('liteGapDefaults').textContent=`テンプレート: 行間 ${numVal(tpl.dialogue.lineGap,14)} px / セリフ間隔 ${numVal(tpl.dialogue.blockGap,21)} px`;
}
function liteSetSpacing(key,value){
 if(!liteReady)return;
 if(!report.layout||typeof report.layout!=='object')report.layout={};
 report.layout[key]=Math.max(0,Number(value)||0);
 liteRefreshSpacing();
 scheduleRender(false,true);
}
function liteStartBlankReport(){report=normalizeReport({info:{...makeReport().info,title:'タイトル',location:'オンライン',tickets:null,score:null,response:null},layout:{firstLineTop:null},items:[],stickers:[]});liteActive=null;liteHideEditor();liteRefreshInfo();liteRefreshSpacing();liteRefreshSerifFont();liteIntroRefresh();scheduleRender();liteRenderStickerControls();}
// Stable identities keep lines attached to their speakers across different templates.
function liteSpeakerIdentity(id,oldPeople=tpl.people){
 const p=oldPeople.find(p=>p.id===id);
 if(!p)return {kind:'member',key:id};
 if(!String(p.name||'').trim())return {kind:'me'};
 const m=liteMatchMember(p);
 return m?{kind:'member',key:m.key,group:m.group,name:m.name}:{kind:'person',name:p.name,id:p.id};
}
function liteRemapSpeaker(identity){
 if(identity?.kind==='me')return liteEnsureSelf().id;
 if(identity?.kind==='member'){
  const member=liteImportedByKey(identity.key)||LITE_MEMBERS.find(m=>m.key===identity.key);
  if(member)return liteResolveSpeaker(member.key);
 }
 if(identity?.kind==='person'){
  const existing=tpl.people.find(p=>p.name===identity.name);
  if(existing)return existing.id;
 }
 return tpl.people.find(p=>p.name?.trim())?.id||liteEnsureSelf().id;
}
function liteSnapshotSpeakerIdentities(oldPeople=tpl.people){
 return report.items.filter(i=>i.type==='line').map(i=>[i.id,liteSpeakerIdentity(i.speaker,oldPeople)]);
}
function liteRestoreSpeakerIdentities(snapshot){
 const lookup=new Map(snapshot);
 for(const it of report.items)if(it.type==='line'){
  const identity=lookup.get(it.id);
  if(identity)it.speaker=liteRemapSpeaker(identity);
 }
}
function liteReportPayload(){
 const clean=structuredClone(report);
 clean.items=clean.items.filter(i=>i.type!=='line'||String(i.text||'').trim()).map(i=>{
  const { _liteDraft, ...rest}=i;
  return i.type==='line'?{...rest,speakerIdentity:liteSpeakerIdentity(i.speaker)}:rest;
 });
 // Only report-specific overrides; never the complete template, artwork, or fonts.
 const overrides=tpl.people.filter(p=>p.name?.trim()&&p._litePhotoCustomized).map(p=>({identity:liteSpeakerIdentity(p.id),image:p.image}));
 const me=liteMyPerson();
 return {kind:'meeguri-lite-report-v2',report:clean,liteSelf:structuredClone(liteSelf),myColors:me?{color1:me.color1,color2:me.color2}:null,personOverrides:overrides};
}
function liteRestoreReportPayload(data){
 report=normalizeReport(data.report);
 report.items=report.items.filter(i=>i.type!=='line'||String(i.text||'').trim());
 const identityList=report.items.filter(i=>i.type==='line').map(i=>[i.id,i.speakerIdentity||liteSpeakerIdentity(i.speaker)]);
 liteRestoreSpeakerIdentities(identityList);
 for(const i of report.items)delete i.speakerIdentity;
 liteSelf={mode:'photo',name:'私',photo:'',...(data.liteSelf||data.my||{})};
 const me=liteEnsureSelf();if(data.myColors){me.color1=data.myColors.color1||me.color1;me.color2=data.myColors.color2||me.color2}
 for(const o of data.personOverrides||[]){const id=liteRemapSpeaker(o.identity);const p=tpl.people.find(p=>p.id===id);if(p&&p.name&&typeof o.image==='string'){p.image=o.image;p._litePhotoCustomized=true}}
 liteActive=null;liteHideEditor();
}
async function liteLoadJson(file){
 if(!file)return;const error=liteEls('liteImportError');error.textContent='読み込み中…';
 try{
  const data=JSON.parse(await file.text());
  const content=data.template||data.tpl||(data.kind==='meeguri-template-v1'?data.template:null);
  const template=content||(data.people&&data.bubbles?data:null);
  const hasReport=!!(data.report&&Array.isArray(data.report.items));
  if(!template&&!hasReport)throw new Error('テンプレートJSONまたはレポートJSONを選択してください。');
  if(!template&&!liteReady)throw new Error('先にテンプレートJSONを読み込んでからレポートJSONを開いてください。');
  if(template){
   const switching=liteReady&&!hasReport;
   if(switching)liteCommitEditor();
   const identities=switching?liteSnapshotSpeakerIdentities():[];
   tpl=normalizeTemplate(template);liteMeId='';liteEnsureSelf();
   if(switching){liteRestoreSpeakerIdentities(identities)}
   else if(hasReport){liteRestoreReportPayload(data)}
   else{liteStartBlankReport();liteReadSelf()}
  }else{
   liteCommitEditor();liteRestoreReportPayload(data);
  }
  liteReady=true;
  liteEls('liteImportModal').classList.add('hidden');
  liteSpeaker=liteCatalogFor()[0]?.key||'__me__';
  liteEls('liteSearch').value='';
  litePersonOptionHTML();liteUpdateSelfControls();liteRenderStickerControls();liteRefreshInfo();liteRefreshSpacing();liteRefreshSerifFont();liteIntroRefresh();liteUpdateFilename();
  await loadStoredFonts();await document.fonts.ready;liteRefreshSerifFont();liteIntroRefresh();
  liteFitZoom();scheduleRender();error.textContent='';if(window.__hist_restoreEventOnTemplateLoad)window.__hist_restoreEventOnTemplateLoad();
  if(template&&!hasReport&&report.items.length)toast('テンプレートを変更しました。会話は保持されています ♡');
 }catch(e){console.error(e);error.textContent='読み込めませんでした: '+e.message;toast(error.textContent)}
}

function liteFitZoom(){
 const w=liteEls('previewScroll').clientWidth-55;
 const percent=clamp(Math.floor(w/tpl.width*100),25,110);
 liteEls('previewZoom').value=percent;liteEls('previewZoom').dispatchEvent(new Event('input'));
}
function litePopulateDialogSpeakers(currentPersonId){
 const p=tpl.people.find(x=>x.id===currentPersonId),m=p&&liteMatchMember(p),me=liteMyPerson();
 const chosen=p?.id===me?.id?'__me__':m?.key||p?._liteProfileKey||p?.id||liteSpeaker||'__me__';
 liteEls('liteDialogSearch').value='';
 liteGalleryHTML('liteDialogSpeaker','',chosen);
}
function liteShowEditor(id,clientX,clientY){
 const it=report.items.find(i=>i.id===id&&i.type==='line');if(!it)return;
 liteActive=id;selectedItem=id;
 const p=tpl.people.find(p=>p.id===it.speaker);
 liteEls('liteEditorWho').textContent='✎ セリフを編集';
 litePopulateDialogSpeakers(it.speaker);
 liteEls('liteSentence').value=it.text;
 const box=liteEls('liteDialogueEditor');box.classList.add('show');
 box.style.left=Math.round(clamp(clientX+8,12,Math.max(12,window.innerWidth-box.offsetWidth-12)))+'px';
 box.style.top=Math.round(clamp(clientY-65,76,Math.max(76,window.innerHeight-box.offsetHeight-14)))+'px';
 liteEls('liteSentence').focus();
 liteEls('liteSentence').setSelectionRange(liteEls('liteSentence').value.length,liteEls('liteSentence').value.length);
}
function liteHideEditor(){liteEls('liteDialogueEditor').classList.remove('show');liteActive=null;selectedItem=null}
function liteCommitEditor(){
 const it=report.items.find(i=>i.id===liteActive);if(it){it.text=liteEls('liteSentence').value;if(!it.text.trim()){report.items=report.items.filter(v=>v.id!==it.id)}else it._liteDraft=false}
 liteHideEditor();scheduleRender();
}
function liteAddAt(pageIndex=0,y=Infinity,x=window.innerWidth/2,screenY=180,forceAfter=null){
 if(!liteReady)return;
 if(liteActive&&!forceAfter)liteCommitEditor();
 const id=liteResolveSpeaker(liteSpeaker);if(!id){toast('話者を選択してください');return}
 const page=pagesData()[pageIndex]||pagesData()[0];let where=report.items.length;
 const begin=report.items.findIndex((it,idx)=>{let pageNum=0;for(let k=0;k<idx;k++)if(report.items[k].type==='pagebreak')pageNum++;return pageNum===pageIndex});
 if(forceAfter){const ix=report.items.findIndex(it=>it.id===forceAfter);where=ix<0?report.items.length:ix+1;}
 else if(page){
  for(const m of page.items){if(y<m.y+m.height*.54){const ix=report.items.indexOf(m.it);if(ix>=0){where=ix;break}}}
  if(where===report.items.length){const nextBreak=report.items.findIndex((it,ix)=>it.type==='pagebreak'&&report.items.slice(0,ix).filter(x=>x.type==='pagebreak').length===pageIndex);if(nextBreak>=0)where=nextBreak;}
 }
 const it={id:uid(),type:'line',speaker:id,text:'',dx:0,dy:0,style:{},_liteDraft:true};report.items.splice(where,0,it);
 scheduleRender();liteShowEditor(it.id,x,screenY);
}
function liteRenderStickerControls(){
 const host=liteEls('liteStickerControls');if(!host)return;
 host.innerHTML=report.stickers.map((s,i)=>`<div class="lite-sticker-row" data-sticker-edit="${s.id}"><div class="lite-line"><strong style="font-size:12px;color:#80618f">写真 ${i+1}</strong><button class="lite-btn" data-sticker-del="${s.id}" style="padding:4px 8px;min-height:24px">削除</button></div><div class="lite-two" style="margin-top:9px"><div class="lite-field"><label>X</label><input type="number" data-sticker-field="x" value="${s.x}" step="5"></div><div class="lite-field"><label>Y</label><input type="number" data-sticker-field="y" value="${s.y}" step="5"></div><div class="lite-field"><label>直径</label><input type="number" data-sticker-field="size" value="${s.size}" min="20" max="500"></div><div class="lite-field"><label>枠の色</label><input type="color" data-sticker-field="outerColor" value="${esc(s.outerColor)}"></div><div class="lite-field"><label>外枠 (px)</label><input type="number" data-sticker-field="outerWidth" value="${s.outerWidth}" min="0" max="30"></div><div class="lite-field"><label>白枠 (px)</label><input type="number" data-sticker-field="innerWidth" value="${s.innerWidth}" min="0" max="30"></div></div><div class="lite-field"><label>ページ（1から）</label><input type="number" data-sticker-field="page" value="${s.page+1}" min="1" max="50"></div></div>`).join('');
}
// All PNG/SVG/report names follow report information, beginning with date.
function liteFilename(){
 const info=report.info||{};
 const date=String(info.date||'no-date').replace(/\//g,'-');
 return safeName([date,tpl.group||'Group',info.title||'タイトル'].join('_'));
}
function liteUpdateFilename(){const el=liteEls('liteProjectName');if(el)el.value=liteFilename()}
const liteDefaultFilename=defaultFilename;
defaultFilename=function(){return liteReady?liteFilename():liteDefaultFilename()};
function liteSaveProject(){
 if(!liteReady)return;
 liteCommitEditor();
 const data=liteReportPayload();
 exportJSON(data,liteFilename()+'.report.json');
 liteUpdateFilename();toast('会話・レポート情報のみを保存しました ♡');
}

const liteBaseDrawPreview=drawPreview;
drawPreview=function(){liteBaseDrawPreview();if(!liteReady)return;
 const pages=latestPages;
 document.querySelectorAll('#previewPages .sheet-card').forEach((card,index)=>{
  const pg=pages[index];if(!pg)return;
  const last=pg.items.at(-1);
  const top=Math.min(pg.height-64,last?last.y+last.height+liteGapValue('blockGap'):firstDialogueTop());
  if(top<pg.height-5){const button=document.createElement('button');button.className='lite-page-add';button.type='button';button.textContent='＋ ここにセリフを追加';button.style.top=(top*zoom)+'px';button.addEventListener('click',e=>{e.stopPropagation();liteAddAt(index,Infinity,e.clientX,e.clientY)});card.appendChild(button)}
 });
};
function liteClickCanvas(e){
 if(!liteReady||e.target.closest('.lite-page-add'))return;
 const svg=e.target.closest('svg[data-page]');if(!svg)return;
 if(e.target.closest('[data-sticker]')||e.target.closest('[data-info]')||e.target.closest('[data-overlay]'))return;
 const point=svgPoint(svg,e),page=Number(svg.dataset.page);
 const line=e.target.closest('[data-item]');
 if(line){const id=line.dataset.item;const it=report.items.find(i=>i.id===id);if(it?.type==='line'){liteShowEditor(id,e.clientX,e.clientY);return}}
 if(point.y<firstDialogueTop()-85){toast('会話エリアをクリックしてセリフを追加');return}
 liteAddAt(page,point.y,e.clientX,e.clientY);
}
function liteRefreshInfo(){
 const loaded=liteReady;
 const info=report.info||{};
 liteEls('liteInfoDate').value=info.date||'';
 liteEls('liteInfoVenue').value=info.location||'';
 liteEls('liteInfoTitle').value=info.title||'タイトル';
 liteUpdateFilename();
 liteEls('liteInfoGroup').textContent=tpl.group||'CONTENT';
 liteInfoRenderMetrics();
 for(const id of ['liteInfoDate','liteInfoVenue','liteInfoTitle'])liteEls(id).disabled=!loaded;
}
function liteInfoRenderMetrics(){
 const host=liteEls('liteReportMetrics');if(!host)return;
 const unset=report.info?.tickets==null||report.info?.tickets==='';
 const t=normalTickets(report.info?.tickets), maxShown=Math.min(t,8);
 const tickets=Array.from({length:maxShown},()=>ticketSymbol()).join('')+(t>8?`<small style="font-size:10px;color:#9875af">+${t-8}</small>`:'');
 const metric=(key,label)=>{
  const r=normalRating(report.info?.[key],key),fill=tpl.info?.fields?.[key]?.starColor||(key==='score'?'#e8b655':'#dd85ad');
  const shapes=Array.from({length:5},(_,i)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ratingGlyphBody(key,clamp(r-i,0,1),'lite_'+key+'_'+i,fill,'#bcb0c3')}</svg>`).join('');
  return `<div class="lite-metric"><div class="lite-metric-label">${label}</div><div class="lite-metric-content"><div class="lite-rating-icons">${shapes}<div class="lite-hitboxes">${Array.from({length:10},(_,i)=>`<button type="button" data-lite-rating="${key}" data-lite-score="${(i+1)/2}" aria-label="${label} ${(i+1)/2} / 5" title="${(i+1)/2} / 5"></button>`).join('')}</div></div><button type="button" class="lite-clear" data-lite-clear="${key}">解除</button></div><span class="lite-metric-score">${report.info?.[key]==null?'未入力':r.toFixed(1)+'/ 5'}</span></div>`;
 };
 host.innerHTML=`<div class="lite-metric"><div class="lite-metric-label">枚数</div><div class="lite-metric-content"><button class="lite-metric-btn" type="button" data-lite-tickets="-1" ${t<=0?'disabled':''}>−</button><span class="lite-metric-num">${unset?'—':t+' 枚'}</span><button class="lite-metric-btn" type="button" data-lite-tickets="1" ${t>=99?'disabled':''}>＋</button><div class="lite-ticket-icons">${tickets}</div><button type="button" class="lite-clear" data-lite-clear-tickets="1">解除</button></div></div>${metric('score','採点')}${metric('response','対応')}`;
}
for(const [id,key] of [['liteInfoDate','date'],['liteInfoVenue','location'],['liteInfoTitle','title']])liteEls(id).addEventListener('input',e=>{if(!liteReady)return;report.info[key]=e.target.value;scheduleRender(false,true)});
liteEls('liteReportMetrics').addEventListener('click',e=>{
 if(!liteReady)return;
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.liteTickets){report.info.tickets=clamp(normalTickets(report.info.tickets)+Number(b.dataset.liteTickets),0,99)}
 else if(b.dataset.liteRating){report.info[b.dataset.liteRating]=Number(b.dataset.liteScore)}
 else if(b.dataset.liteClear){report.info[b.dataset.liteClear]=null}
 else if(b.dataset.liteClearTickets){report.info.tickets=null}
 else return;
 liteInfoRenderMetrics();scheduleRender();
});

// Centered idol intro, saved with report.intro and compatible with existing projects.
liteEls('liteIntroEnabled').addEventListener('change',e=>{
 if(!liteReady)return;
 if(e.target.checked&&!liteIntroPerson()){
  liteIntroUseSelected();
  if(!liteIntroPerson()){e.target.checked=false;return}
 }
 liteIntroSettings().enabled=e.target.checked;
 liteIntroRefresh();scheduleRender();
});
liteEls('liteIntroGallery').addEventListener('click',e=>{
 const button=e.target.closest('[data-lite-member]');
 if(!button)return;
 liteIntroChooseMember(button.dataset.liteMember);
});
liteEls('liteIntroSearch').addEventListener('input',liteIntroRefreshGallery);
liteEls('liteIntroPersonFile').addEventListener('change',async e=>{
 const file=e.target.files?.[0];if(!file)return;
 try{await liteIntroImportPerson(file)}catch(err){toast('人物JSONの読み込みに失敗: '+err.message)}finally{e.target.value=''}
});
for(const [input,key] of [['liteIntroFullName','fullName'],['liteIntroFont','font'],['liteIntroSize','size'],['liteIntroColor','color'],['liteIntroAvatarSize','avatarSize'],['liteIntroBottomGap','bottomGap']]){
 liteEls(input).addEventListener('input',e=>{
  if(!liteReady)return;
  const c=liteIntroSettings();
  c[key]=['size','avatarSize','bottomGap'].includes(key)?Number(e.target.value):e.target.value;
  if(key==='size')c.size=clamp(numVal(c.size,38),18,86);
  if(key==='avatarSize')c.avatarSize=clamp(numVal(c.avatarSize,116),50,240);
  if(key==='bottomGap')c.bottomGap=clamp(numVal(c.bottomGap,32),0,200);
  if(key==='fullName')liteEls('liteIntroStatus').textContent=c.fullName||'アイドル';
  scheduleRender(false,true);
 });
}

liteEls('previewPages').addEventListener('click',liteClickCanvas);
liteEls('litePersonSelect').addEventListener('click',e=>{
 const button=e.target.closest('[data-lite-member]');if(!button)return;
 liteSpeaker=button.dataset.liteMember;
 litePersonOptionHTML();
});
liteEls('liteSerifFont').addEventListener('change',e=>{
 if(!liteReady)return;
 report.layout=report.layout||{};
 report.layout.dialogueFont=e.target.value==='__template__'?null:e.target.value;
 liteRefreshSerifFont();scheduleRender();
});
liteEls('liteResetSerifFont').addEventListener('click',()=>{
 if(!liteReady)return;
 report.layout=report.layout||{};
 report.layout.dialogueFont=null;
 liteRefreshSerifFont();scheduleRender();
});
for(const [id,key] of [['liteLineGap','lineGap'],['liteDialogueGap','blockGap']]){
 liteEls(id).addEventListener('input',e=>liteSetSpacing(key,e.target.value));
}
liteEls('liteResetGaps').addEventListener('click',()=>{
 if(!liteReady)return;
 report.layout=report.layout||{};
 report.layout.lineGap=null;report.layout.blockGap=null;
 liteRefreshSpacing();scheduleRender();
});
liteEls('liteSearch').addEventListener('input',litePersonOptionHTML);
liteEls('litePeopleImport').addEventListener('change',async e=>{
 const files=Array.from(e.target.files||[]);e.target.value='';if(!files.length)return;
 if(typeof window.__chronicleImportPeople!=='function')return toast('人物プロフィールの読み込み機能が利用できません');
 liteEls('litePeopleImportNote').textContent='人物JSONを読み込み中…';
 try{await window.__chronicleImportPeople(files)}catch(err){toast('人物JSONの読み込みに失敗: '+err.message)}
});
liteEls('liteAddLine').onclick=()=>{const pages=pagesData(),p=pages.at(-1);const last=p?.items.at(-1);liteAddAt(p?.index||0,Infinity,window.innerWidth*.62,185)};
liteEls('liteDialogSpeaker').addEventListener('click',e=>{
 const button=e.target.closest('[data-lite-member]');if(!button)return;
 const it=report.items.find(i=>i.id===liteActive&&i.type==='line');if(!it)return;
 const id=liteResolveSpeaker(button.dataset.liteMember);if(!id)return;
 it.speaker=id;liteSpeaker=button.dataset.liteMember;
 litePersonOptionHTML();
 liteGalleryHTML('liteDialogSpeaker',liteEls('liteDialogSearch').value,liteSpeaker);
 scheduleRender();
});
liteEls('liteDialogSearch').addEventListener('input',e=>{
 const it=report.items.find(i=>i.id===liteActive&&i.type==='line'),p=it&&tpl.people.find(x=>x.id===it.speaker);
 liteGalleryHTML('liteDialogSpeaker',e.target.value,p?.id===liteMyPerson()?.id?'__me__':liteMatchMember(p)?.key||p?.id||liteSpeaker);
});
liteEls('liteAddSeparator').onclick=()=>{
 const id=liteActive;const ix=report.items.findIndex(i=>i.id===id);if(ix<0)return;
 const it=report.items[ix];it.text=liteEls('liteSentence').value;
 const sep={id:uid(),type:'separator',dx:0,dy:0};
 if(!it.text.trim())report.items.splice(ix,1,sep);
 else{it._liteDraft=false;report.items.splice(ix+1,0,sep)}
 liteHideEditor();scheduleRender();toast('区切り線を追加しました');
};
liteEls('liteSentence').addEventListener('input',e=>{const it=report.items.find(i=>i.id===liteActive);if(!it)return;it.text=e.target.value;if(!e.isComposing){clearTimeout(liteInputTimer);liteInputTimer=setTimeout(()=>scheduleRender(),240)}});
liteEls('liteSentence').addEventListener('compositionend',()=>{const it=report.items.find(i=>i.id===liteActive);if(it){it.text=liteEls('liteSentence').value;scheduleRender()}});
liteEls('liteSentence').addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();liteCommitEditor()}if(e.key==='Escape'){e.preventDefault();liteCommitEditor()}});
liteEls('liteCloseEditor').onclick=liteCommitEditor;
liteEls('liteDeleteLine').onclick=()=>{const id=liteActive;liteHideEditor();report.items=report.items.filter(it=>it.id!==id);scheduleRender()};
liteEls('liteAddAfter').onclick=()=>{const old=liteActive;liteCommitEditor();liteAddAt(0,Infinity,window.innerWidth*.62,175,old)};
liteEls('liteModePhoto').onclick=()=>{liteSelf.mode='photo';liteUpdateSelfControls();litePersonOptionHTML();scheduleRender()};
liteEls('liteModeName').onclick=()=>{liteSelf.mode='name';liteUpdateSelfControls();litePersonOptionHTML();scheduleRender()};
liteEls('liteMyName').oninput=e=>{liteSelf.name=e.target.value;scheduleRender(false,true)};
liteEls('liteIdolPhotoInput').onchange=async e=>{
 const file=e.target.files?.[0];if(!file)return;
 const selected=liteSpeaker; // avoid applying a slow upload to another member
 try{
  if(selected==='__me__'){toast('アイドルを選択してください');return}
  const img=await fileAsData(file);
  const previous=liteSpeaker;liteSpeaker=selected;
  const p=liteSelectedIdolPerson(true);
  liteSpeaker=previous;
  if(!p){toast('メンバーが見つかりません');return}
  p.image=img;p._litePhotoCustomized=true; // report-specific member photo
  litePersonOptionHTML();scheduleRender();
  toast(personJapaneseName(p)+'の写真を変更しました ♡');
 }catch(err){toast('画像の読込に失敗: '+err.message)}
 finally{e.target.value=''}
};
liteEls('liteIdolPhotoClear').onclick=()=>{
 const p=liteSelectedIdolPerson(false);if(!p||!p.image)return;
 p.image='';p._litePhotoCustomized=true;litePersonOptionHTML();scheduleRender();toast(personJapaneseName(p)+'の写真を削除しました');
};
liteEls('liteMyPhotoInput').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{liteSelf.photo=await fileAsData(file);liteUpdateSelfControls();litePersonOptionHTML();scheduleRender()}catch(err){toast('画像の読込に失敗: '+err.message)}e.target.value=''};
for(const k of [1,2])liteEls('liteMyColor'+k).oninput=e=>{const p=liteMyPerson();if(p){p['color'+k]=e.target.value;scheduleRender();litePersonOptionHTML()}};
liteEls('liteStickerInput').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{const data=await fileAsData(file);const current=pagesData()[0],last=current.items.at(-1);const ypos=clamp((last?.y||firstDialogueTop())+95,100,2500);report.stickers.push({id:uid(),src:data,x:tpl.width/2,y:ypos,size:115,outerColor:'#dd86b6',outerWidth:5,innerWidth:4,page:0,dx:0,dy:0});liteRenderStickerControls();scheduleRender();liteEls('liteStickerDetails').open=true}catch(err){toast('画像の読込に失敗: '+err.message)}e.target.value=''};
liteEls('liteStickerControls').addEventListener('click',e=>{const b=e.target.closest('[data-sticker-del]');if(!b)return;report.stickers=report.stickers.filter(s=>s.id!==b.dataset.stickerDel);liteRenderStickerControls();scheduleRender()});
liteEls('liteStickerControls').addEventListener('input',e=>{const el=e.target.closest('[data-sticker-field]'),card=e.target.closest('[data-sticker-edit]');if(!el||!card)return;const s=report.stickers.find(x=>x.id===card.dataset.stickerEdit);if(!s)return;const key=el.dataset.stickerField;s[key]=key==='outerColor'?el.value:key==='page'?Math.max(0,(Number(el.value)||1)-1):Number(el.value);scheduleRender(false,true)});
// Sticker drag directly on canvas (dialogue bubbles remain click-to-edit).
let liteStickerDrag=null;
liteEls('previewPages').addEventListener('pointerdown',e=>{
 const el=e.target.closest('[data-sticker]');if(!el||!liteReady)return;
 const svg=el.closest('svg[data-page]');if(!svg)return;
 e.stopPropagation();e.preventDefault();
 liteStickerDrag={id:el.dataset.sticker,svg,elem:el,start:svgPoint(svg,e),transform:el.getAttribute('transform')||'',dx:0,dy:0};
 el.setPointerCapture(e.pointerId);
},true);
liteEls('previewPages').addEventListener('pointermove',e=>{const d=liteStickerDrag;if(!d)return;const p=svgPoint(d.svg,e);d.dx=p.x-d.start.x;d.dy=p.y-d.start.y;d.elem.setAttribute('transform',`translate(${d.dx} ${d.dy}) ${d.transform}`);},true);
const liteStickerFinish=e=>{const d=liteStickerDrag;if(!d)return;const s=report.stickers.find(s=>s.id===d.id);if(s){s.dx=(s.dx||0)+Math.round(d.dx);s.dy=(s.dy||0)+Math.round(d.dy)}liteStickerDrag=null;liteRenderStickerControls();scheduleRender()};
liteEls('previewPages').addEventListener('pointerup',liteStickerFinish,true);
liteEls('previewPages').addEventListener('pointercancel',liteStickerFinish,true);
for(const id of ['liteTemplateFile','liteProjectImport'])liteEls(id).addEventListener('change',async e=>{const file=e.target.files[0];if(file)await liteLoadJson(file);e.target.value=''});
liteEls('liteSwitchTemplate').onclick=()=>{liteEls('liteImportModal').classList.remove('hidden');liteEls('liteImportError').textContent=''};
liteEls('liteQuitTemplate').onclick=()=>{liteEls('liteImportModal').classList.add('hidden');liteEls('liteImportError').textContent=''};
liteEls('liteSaveProject').onclick=liteSaveProject;liteEls('liteSaveProject2').onclick=liteSaveProject;
liteEls('liteProjectName').oninput=()=>{};
liteEls('liteExportPng').onclick=()=>{if(liteReady){liteCommitEditor();liteEls('exportPng').click()}};
liteEls('liteExportPng2').onclick=liteEls('liteExportPng').onclick;
liteEls('liteExportSvg').onclick=()=>{if(liteReady){liteCommitEditor();liteEls('exportSvg').click()}};
liteEls('liteNewReport').onclick=()=>{if(!liteReady)return;if(confirm('現在の会話を消して新規レポートを作りますか？')){liteStartBlankReport();toast('新規レポートを作成しました')}};
for(const id of ['liteInfoDate','liteInfoVenue','liteInfoTitle'])liteEls(id).addEventListener('input',()=>requestAnimationFrame(liteUpdateFilename));
// Avoid displaying the previous session from the full studio until a JSON is loaded.
liteEls('previewPages').innerHTML='<div class="lite-empty">⇧ テンプレートJSONを開くと、ここにキャンバスが表示されます。</div>';
liteEls('previewInfo').textContent='テンプレート未読込';
liteRefreshInfo();liteRefreshSpacing();liteRefreshSerifFont();liteIntroRefresh();

window.__meeguriSiteOpenJsonText=async(text,filename)=>liteLoadJson({name:filename||"template.json",text:async()=>text});
window.__meeguriSiteReportPayload=()=>liteReady?liteReportPayload():null;
window.__meeguriSiteTemplateReady=()=>!!liteReady;
window.__meeguriSiteTemplateGroup=()=>tpl.group||"";
