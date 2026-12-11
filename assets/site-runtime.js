/* Meeguri Pages: safe static-file catalog loader and cross-page report autosave.
 * It never sends event history or reports to GitHub or an external server.
 */
(() => {
  'use strict';
  const page = document.body.dataset.sitePage || 'diary';
  const $ = id => document.getElementById(id);
  const clean = v => String(v || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  document.querySelectorAll('[data-page-link]').forEach(a => {
    if (a.dataset.pageLink === page) a.setAttribute('aria-current', 'page');
  });
  const status = $('siteLibraryStatus');
  const buttons = $('siteTemplateChoices');
  const reloadButton = $('siteReloadProfiles');
  const groups = {sakurazaka:'櫻坂46',hinatazaka:'日向坂46',nogizaka:'乃木坂46',others:'その他'};
  let catalog = window.MEEGURI_CATALOG || {people:[],templates:[]};
  let currentTemplatePath = '';
  let dirtyTimer = 0;
  let restoring = false;
  let profileLoading = false;
  let localTemplateText = '';
  let saveSerial = Promise.resolve();

  const relativePath = path => './' + String(path).replace(/^\.\/?/, '').split('/').map(encodeURIComponent).join('/');
  function message(t){if(status)status.textContent=t}
  function openSiteDb(){return new Promise((ok,no)=>{
    if (!('indexedDB' in window)) return no(new Error('IndexedDB not available'));
    const req=indexedDB.open('meeguri-pages-site-v1',1);
    req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('state'))req.result.createObjectStore('state')};
    req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error);
  })}
  async function idbGet(key){const db=await openSiteDb();try{return await new Promise((ok,no)=>{const tx=db.transaction('state','readonly');const req=tx.objectStore('state').get(key);req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error)})}finally{db.close()}}
  async function idbSet(key,val){const db=await openSiteDb();try{await new Promise((ok,no)=>{const tx=db.transaction('state','readwrite');tx.objectStore('state').put(val,key);tx.oncomplete=ok;tx.onerror=()=>no(tx.error)})}finally{db.close()}}

  // A fallback for branch-based GitHub Pages (Actions manifests are preferred).
  // The GitHub REST API lists file paths, not private user event data.
  async function fallbackGithubCatalog(){
    const host=location.hostname.toLowerCase();
    if(!host.endsWith('.github.io'))return null;
    const owner=host.slice(0,-'.github.io'.length), parts=location.pathname.split('/').filter(Boolean);
    const repo=parts[0]||owner+'.github.io';
    const root=`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/`;
    const dirs=['data/templates','data/people/sakurazaka','data/people/hinatazaka','data/people/nogizaka','data/people/others'];
    let responses=await Promise.all(dirs.map(async d=>{
      try{const res=await fetch(root+d,{headers:{Accept:'application/vnd.github+json'}});
        if(!res.ok)return [];const list=await res.json();return Array.isArray(list)?list.filter(f=>f.type==='file'&&f.name.endsWith('.json')).map(f=>({path:f.path,name:f.name,size:f.size,group:d.split('/').at(-1)})):[];
      }catch{return []}
    }));
    return {templates:responses[0].map(x=>({path:x.path,name:x.name.replace(/\.json$/i,''),bytes:x.size})), people:responses.slice(1).flat().map(x=>({path:x.path,name:x.name,group:x.group}))};
  }
  async function getCatalog(){
    if((catalog.people?.length||0)||(catalog.templates?.length||0))return catalog;
    // The workflow-generated manifest is empty until JSON files are uploaded.
    // On GitHub we can still discover new files before the next action deploy.
    const github=await fallbackGithubCatalog();
    if(github && (github.people.length||github.templates.length))catalog=github;
    return catalog;
  }
  async function importCatalogPeople(force=false){
    if(profileLoading)return;
    profileLoading=true;reloadButton.disabled=true;
    try{
      await Promise.resolve(window.__meeguriSiteHistoryReady);
      const sources=force?[]:(window.__meeguriSiteProfileSources?.()||[]);
      const localName = entry => ({sakurazaka:'Sakurazaka46',hinatazaka:'Hinatazaka46',nogizaka:'Nogizaka46',others:'others'}[entry.group]||'others')+'__'+entry.path.split('/').at(-1);
      const keyGroup={sakurazaka:'Sakurazaka46',hinatazaka:'Hinatazaka46',nogizaka:'Nogizaka46',others:'other'};
      const people=(catalog.people||[]).filter(x=>!sources.some(p=>p.source===localName(x)||(p.source===x.path.split('/').at(-1)&&p.group===keyGroup[x.group])));
      if(!people.length){message(`${catalog.people.length} 人のJSONを確認済み · 読み込み不要`);return}
      let done=0,failed=0;
      const files=[];
      // Limit concurrent requests for slower mobile connections.
      for(let i=0;i<people.length;i+=5){
        const batch=people.slice(i,i+5);
        await Promise.all(batch.map(async entry=>{
          try{
            const res=await fetch(relativePath(entry.path),{cache:'default'});
            if(!res.ok)throw Error(`HTTP ${res.status}`);
            const text=await res.text();
            if(!text.includes('"person"')&&!text.includes('"color1"'))throw Error('Not a person JSON');
            files.push(new File([text],localName(entry),{type:'application/json'}));
          }catch(err){failed++;console.warn('Profile fetch failed',entry.path,err)}
          done++;message(`人物JSON: ${done}/${people.length} 読み込み · ${failed} エラー`);
        }));
      }
      if(files.length)await window.__chronicleImportPeople(files);
      message(`人物プロフィール ${window.__meeguriSiteProfileCount?.()||0} 人を利用できます${failed?` · ${failed}件の取得エラー`:''}`);
    }catch(err){console.warn(err);message('人物JSON自動読み込みエラー: '+err.message)}
    finally{profileLoading=false;reloadButton.disabled=false}
  }
  async function loadTemplate(entry){
    if(page!=='report'){
      // Store requested choice and navigate to the actual report editor page.
      location.href='./report-editor.html?template='+encodeURIComponent(entry.path);
      return;
    }
    const btn=Array.from(buttons.querySelectorAll('[data-template-path]')).find(b=>b.dataset.templatePath===entry.path);
    if(btn)btn.disabled=true;
    message('テンプレートを読み込み中… '+entry.name);
    try{
      const res=await fetch(relativePath(entry.path));if(!res.ok)throw Error(`HTTP ${res.status}`);
      const text=await res.text();
      restoring=true;
      await window.__meeguriSiteOpenJsonText(text,entry.path.split('/').at(-1));
      if(!window.__meeguriSiteTemplateReady())throw Error('Template was not accepted by the report editor');
      currentTemplatePath=entry.path;localTemplateText='';
      await idbSet('templateSource',{path:entry.path});
      message('✓ テンプレートを読み込みました · '+entry.name);
      // Switching templates keeps the original dialogue, as in Chronicle V2.5.
      markDirty();
    }catch(err){console.error(err);message('テンプレートの読込失敗: '+err.message)}
    finally{restoring=false;if(btn)btn.disabled=false}
  }
  function renderCatalog(){
    buttons.innerHTML='';
    const ts=catalog.templates||[];
    if(!ts.length&&page==='report'){
      const label=document.createElement('span');label.className='site-dim';label.textContent='テンプレートを data/templates/ に追加 → GitHub Pages を再公開してください。';buttons.appendChild(label);
    }
    for(const t of ts){
      const b=document.createElement('button');b.className='site-template-button';b.type='button';b.dataset.templatePath=t.path;
      b.textContent=`✧ ${t.name} を開く`;
      b.addEventListener('click',()=>loadTemplate(t));buttons.appendChild(b);
    }
  }
  // The website uses report-only saves. Templates remain separate repository files.
  async function saveReportNow(){
    if(page!=='report'||restoring||!window.__meeguriSiteTemplateReady?.())return;
    const payload=window.__meeguriSiteReportPayload?.();if(!payload)return;
    const state={payload,templatePath:currentTemplatePath,savedAt:new Date().toISOString()};
    // Serialize overlapping IndexedDB writes; protect other pages' event data.
    saveSerial=saveSerial.catch(()=>{}).then(()=>idbSet('reportDraft',state));
    return saveSerial;
  }
  function markDirty(){if(page!=='report'||restoring)return;clearTimeout(dirtyTimer);dirtyTimer=setTimeout(()=>{void saveReportNow().catch(console.warn)},700)}
  window.__meeguriSiteReportDirty=markDirty;
  window.addEventListener('pagehide',()=>{if(page==='report')void saveReportNow()});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&page==='report')void saveReportNow()});
  // Preserve in-browser edits before cross-page navigation.
  document.querySelectorAll('.site-global-nav a').forEach(a=>a.addEventListener('click',async e=>{
    if(a.getAttribute('aria-current')==='page')return;
    e.preventDefault();const url=a.href;
    try{clearTimeout(dirtyTimer);if(page==='report')await saveReportNow();await window.__meeguriSiteSaveHistoryNow?.()}catch(err){console.warn('Saving before page change',err)}
    location.href=url;
  }));
  // Also support a template imported manually from the phone; keep it in local IndexedDB.
  if(page==='report'){
    $('liteTemplateFile')?.addEventListener('change', async e=>{
      const file=e.target.files?.[0];if(!file)return;
      try{
        localTemplateText=await file.text();
        currentTemplatePath='';
        await idbSet('localTemplateText',localTemplateText);
        await idbSet('templateSource',{path:''});
        markDirty();
      }catch(err){console.warn('Could not retain local template',err)}
    });
  }
  async function restoreReport(){
    if(page!=='report')return;
    try{
      restoring=true;
      const [saved,src]=await Promise.all([idbGet('reportDraft'),idbGet('templateSource')]);
      const wanted=new URLSearchParams(location.search).get('template');
      const remotePath=wanted||(src?.path??saved?.templatePath??'');
      let templateText='';
      if(remotePath){
        const response=await fetch(relativePath(remotePath));
        if(!response.ok)throw Error('保存済みテンプレートの取得に失敗しました');
        templateText=await response.text();currentTemplatePath=remotePath;
      }else{
        templateText=await idbGet('localTemplateText')||'';
        localTemplateText=templateText;
      }
      if(templateText){
        await window.__meeguriSiteOpenJsonText(templateText,remotePath||'local.template.json');
        if(saved?.payload&& !wanted){
          await window.__meeguriSiteOpenJsonText(JSON.stringify(saved.payload),'previous.report.json');
          message('✓ 前回のレポートを復元しました');
        }else message('✓ テンプレートを開きました');
      }
    }catch(err){console.warn('Could not restore report draft',err);message('保存済みレポート復元エラー: '+err.message)}
    finally{restoring=false}
  }
  reloadButton?.addEventListener('click',()=>importCatalogPeople(true));
  (async function start(){
    try{await Promise.resolve(window.__meeguriSiteHistoryReady);await getCatalog();renderCatalog();
      if(!catalog.people.length){message('人物JSON未登録 · data/people/ にアップロードしてください');}
      else await importCatalogPeople();
      if(page==='report')await restoreReport();
      if(page==='ranking')document.querySelector('.hist-chart-panel')?.scrollIntoView({block:'start'});
    }catch(err){console.error('Site startup',err);message('サイト起動エラー: '+err.message)}
  })();
})();
