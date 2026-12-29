import {$,main,dialog,esc,icon,btn,link} from './ui.js'
const fmt=n=>n.toLocaleString('en-US')
const labels={llm:'大模型算法',agent:'Agent 开发',driving:'自动驾驶感知',embodied:'具身感知',vla:'VLA 视觉语言动作',infra:'AI Infra',all:'六岗精选解析'}
const topics={llm:'Transformer · 预训练 · 对齐与推理',agent:'智能体框架 · 工具调用 · RAG',driving:'多传感器融合 · 3D 检测 · BEV',embodied:'视觉定位 · 三维重建 · 机器人抓取',vla:'动作表示 · 策略学习 · 真机部署',infra:'CUDA · 分布式训练 · 推理引擎',all:'每个岗位精选 10 题，附图解与出处'}
const key='interview-study-v1'
let data,books=[],items=[],byId,progress={},pending,version=0,page='',originRoute='',rows=[],previousTop=0,timer,clock,expires=0,noticeTimer
const state=id=>progress[id]||{}
const book=id=>books.find(b=>b.id===id)
const title=t=>{document.title=t+' · AI 校招追问室'}
const here=()=>{
  if(location.hash.startsWith('#/'))return location.hash.slice(2)||'home'
  const oldId=location.hash.slice(1)
  if(byId?.has(oldId))return 'read/'+oldId
  const track=new URLSearchParams(location.search).get('track')
  return book(track)?'book/'+track:'home'
}
const go=path=>{if(path===here())render();else location.hash='/'+path}
const readURL=q=>'read/'+(q.sourceId!==q.id?q.sourceId+'/'+q.book:q.id)
const stats=()=>items.filter(q=>state(q.id).last)
const latest=()=>stats().sort((a,b)=>state(b.id).last-state(a.id).last)[0]
let persistent=true
try{progress=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{persistent=false}
function update(id,values){
  progress[id]={...state(id),...values}
  try{localStorage.setItem(key,JSON.stringify(progress))}catch{persistent=false}
}
function toast(msg){
  const el=$('#toast')
  el.textContent=msg;el.classList.add('on')
  clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>el.classList.remove('on'),3200)
}
function modal(name,inner,cls=''){
  dialog.className=cls
  dialog.innerHTML='<div class="dialog-head"><h2 id="dialog-name">'+name+'</h2><button data-act="close" aria-label="关闭">'+icon('close',22)+'</button></div>'+inner
  dialog.showModal()
}
function header(){
  const tab=page==='study'?'study':page==='samples'?'samples':'home'
  const nav=(k,label)=>link(k,label,k===tab?'active':'')
  $('#header').innerHTML=link('home','<img src="./logo.svg" width="36" height="36" alt="">AI 校招追问室','brand')+
    '<nav>'+nav('home','题库广场')+nav('samples','免费试读')+nav('study','我的学习')+'</nav><div class="head-side">'+btn('share',icon('share',16)+(page==='read'?'分享题目':'分享页面'),'secondary small')+'</div>'
}
const search=(value='')=>'<form class="search" id="search">'+icon('search',19)+'<input type="search" name="q" value="'+esc(value)+'" placeholder="搜索题目、公司或知识点" aria-label="搜索题库" maxlength="80" required><button aria-label="搜索">'+icon('search',16)+'</button></form>'
function home(){
  title('AI 岗位面经手册')
  const recent=latest()
  const cards=[...books,{id:'all'}].map(b=>{
    const id=b.id,all=id==='all',n=all?data.free:items.filter(q=>q.book===id).length
    return link(all?'samples':'book/'+id,'<img class="book-art" src="./art/'+id+'.svg" alt=""><div class="card-index">'+(all?icon('spark',16)+' 免费试读':icon('book',16)+' '+b.chapters.length+' 章')+'</div><h3>'+labels[id]+'</h3><p>'+topics[id]+'</p><div class="card-foot"><span><b>'+fmt(n)+'</b> 道题</span><strong>'+(all?'阅读解析':'进入题库')+'</strong></div>','book-card '+id)
  }).join('')
  main.innerHTML='<section class="hero"><div class="hero-copy"><div class="season">'+icon('spark',17)+' 2026 实习 · 秋招</div><h1>AI 岗位面经手册</h1><div class="numbers"><span><b>'+fmt(data.unique)+'</b> 道面试题</span><span><b>'+data.chapters+'</b> 个章节</span><span><b>'+data.free+'</b> 道免费解析</span></div><div class="actions">'+
   (recent?link(readURL(recent),icon('book')+'继续学习','primary'):link('samples',icon('book')+'免费试读','primary'))+btn('shuffle',icon('dice')+'随机练一题','secondary','trial')+'</div></div><img class="hero-art" src="./art/hero.svg" alt=""></section>'+
   '<div class="bar"><h2>按岗位选题库</h2>'+search()+'</div><section class="grid">'+cards+'</section>'
}
const modes={trial:'有解析',all:'全部题目',core:'岗位必会',hot:'高频优先',images:'带图解',code:'代码自测',recent:'最近练习',saved:'我的收藏',review:'待复习',master:'已掌握'}
function crumb(label,path='home',back='题库广场'){
  return '<div class="crumb">'+link(path,esc(back))+'<span>/</span>'+esc(label)+'</div>'
}
const badges=q=>'<span class="mini">'+esc(q.company)+' · '+esc(q.batch)+'</span><span class="mini">'+esc(q.tag)+'</span><span class="mini">难度 '+q.stars+'/5</span><span class="mini">同考点 '+q.mentions+' 篇</span>'+(q.core?'<span class="chip">必会</span>':'')+(q.free&&q.hasImage?'<span class="chip cyan">图解</span>':'')+(q.free&&q.hasCode?'<span class="chip grey">代码</span>':'')
function row(q,cross){
  const st=state(q.id)
  return link(readURL(q),'<div class="row-main"><div class="row-title"><span>'+(cross?labels[q.book]:esc(q.number))+'</span>'+esc(q.title)+'</div><div class="badges">'+badges(q)+(st.saved?icon('save',15):'')+(st.rating?'<span class="chip good">'+(st.rating===2?'已掌握':'待复习')+'</span>':'')+'</div></div><div class="row-tip">'+(q.free?'<span class="free">有解析</span>':'<span class="recite">自答</span>')+'</div>','row')
}
let filter={},listPath='',pool=[],role
const unique=a=>[...new Set(a)]
function select(k,name,values){
  return '<select data-filter="'+k+'" aria-label="'+name+'"><option value="">'+name+'</option>'+values.map(item=>{
    const [value,label]=Array.isArray(item)?item:[item,item]
    return '<option value="'+esc(value)+'" '+(String(value)===String(filter[k])?'selected':'')+'>'+esc(label)+'</option>'
  }).join('')+'</select>'
}
function catalog(id,mode){
  role=page==='book'?book(id):null
  const kw=page==='search'?decodeURIComponent(id||'').trim().slice(0,80):''
  const study=page==='study',trial=page==='samples'
  if((page==='book'&&!role)||(page==='search'&&!kw))return go('home')
  const restore=listPath===here()
  if(!restore){filter={mode:study?'recent':mode==='trial'?'trial':'all',n:1};previousTop=0}
  listPath=here()
  pool=study?stats():trial?items.filter(q=>q.free):role?items.filter(q=>q.book===id):items.filter(q=>[q.id,q.sourceId,q.title,q.company,q.tag,q.subject,labels[q.book]].some(s=>s.toLowerCase().includes(kw.toLowerCase())))
  const heading=study?'我的学习':trial?labels.all:role?labels[id]:'搜索结果'
  title(heading)
  const meta=study?(persistent?'记录保存在当前浏览器':'当前浏览器不支持持久保存')+' · 已练习 '+pool.length+' 题':trial?pool.length+' 道完整解析 · '+data.figures+' 张原理图 · '+pool.filter(q=>q.hasCode).length+' 道代码自测':role?role.chapters.length+' 章 · '+fmt(pool.length)+' 题 · 10 道免费解析':'查找“'+esc(kw)+'”'
  const extra=role?btn('trial-toggle',filter.mode==='trial'?'查看全部':'本册试读','primary small'):page==='search'?search(kw):study?btn('privacy','记录说明','secondary small'):btn('shuffle',icon('dice',16)+'随机练习','primary small')
  main.innerHTML=crumb(heading)+'<div class="book-head">'+(role||trial?'<img src="./art/'+(trial?'all':id)+'.svg" alt="">':'')+'<div><h1>'+heading+'</h1><p>'+meta+'</p></div><div class="actions">'+extra+'</div></div>'+
  '<div class="catalog '+(role?'':'wide')+'">'+(role?'<aside class="panel chapters"><h3>章节目录</h3><div id="chapter-nav"></div></aside>':'')+'<section class="panel bank"><div id="filters"></div><div id="rows"></div></section></div>'
  listRows()
  if(restore)window.scrollTo(0,previousTop)
}
function listRows(){
  const f=filter,b=role,trial=page==='samples',study=page==='study'
  if(b)$('[data-act="trial-toggle"]').textContent=f.mode==='trial'?'查看全部':'本册试读'
  if(b){
    const ch=(n,text)=>btn('chapter',n?'<span>'+String(n).padStart(2,'0')+'</span>'+esc(text):icon('layers',16)+text,(+f.chapter||0)===n?'selected':'',n)
    $('#chapter-nav').innerHTML=ch(0,'全部章节')+b.chapters.map((s,i)=>ch(i+1,s)).join('')
    const entry=$('#chapter-nav .selected')
    if(innerWidth<=910)$('#chapter-nav').scrollLeft=Math.max(0,entry.offsetLeft-45)
  }
  const tabset=study?['recent','saved','review','master']:trial?['all','hot','images','code']:['all','trial','core','hot','images','code']
  const studyCount=k=>pool.filter(q=>k==='recent'||k==='saved'&&state(q.id).saved||k==='review'&&state(q.id).rating===1||k==='master'&&state(q.id).rating===2).length
  $('#filters').innerHTML='<div class="tabs">'+tabset.map(k=>btn('mode',(trial&&k==='all'?'全部试读':modes[k])+(study?' '+studyCount(k):''),f.mode===k?'active':'',k)).join('')+'</div><div class="selects">'+
  (b?select('dir','岗位方向',Object.keys(b.directions))+select('group','连续追问',b.groups.map((g,i)=>[i+1,g.title])):select('book','全部岗位',books.map(b=>[b.id,labels[b.id]])))+
  select('subject','题目分类',unique(pool.map(q=>q.subject)))+select('company','公司',unique(pool.map(q=>q.company)).sort((x,y)=>x.localeCompare(y,'zh-CN')))+select('batch','招聘类型',['实习','秋招'])+select('stars','难度',[1,2,3,4,5].map(v=>[v,v+' 星']))+btn('reset','重置','muted')+'</div>'
  const series=b?.groups[Number(f.group)-1]?.ids
  rows=pool.filter(q=>{
    if(['book','chapter','company','subject','stars','batch'].some(k=>f[k]&&String(q[k])!==String(f[k])))return false
    if(f.dir&&!b.directions[f.dir].includes(q.chapter)||series&&!series.includes(q.id))return false
    const st=state(q.id)
    return ({trial:q.free,core:q.core,images:q.hasImage&&q.free,code:q.hasCode&&q.free,saved:!!st.saved,review:st.rating===1,master:st.rating===2})[f.mode]??true
  })
  if(series)rows.sort((a,b)=>series.indexOf(a.id)-series.indexOf(b.id))
  else if(f.mode==='hot')rows.sort((a,b)=>b.mentions-a.mentions)
  else if(study)rows.sort((a,b)=>state(b.id).last-state(a.id).last)
  else if(!b&&!trial)rows.sort((a,b)=>Number(b.free)-Number(a.free))
  if(page==='search'&&!f.book){
    const seen=new Set()
    rows=rows.filter(q=>!seen.has(q.sourceId)&&seen.add(q.sourceId))
  }
  const size=20,pages=Math.max(1,Math.ceil(rows.length/size))
  f.n=Math.min(f.n,pages)
  const pg=(n,label)=>btn('page',label,'secondary small',n)
  $('#rows').innerHTML='<div class="counts">共 '+fmt(rows.length)+' 题 · '+rows.filter(q=>q.free).length+' 道有解析'+(rows.length?btn('shuffle',icon('dice',16)+'随机一题','accent'):'')+'</div>'+
    (rows.length?rows.slice((f.n-1)*size,f.n*size).map(q=>row(q,!b)).join(''):'<div class="empty">这里还没有题目。<br>'+link('samples','练习精选题','accent')+'</div>')+
    (pages>1?'<div class="pager">'+(f.n>1?pg(f.n-1,'上一页'):'')+f.n+' / '+pages+(f.n<pages?pg(f.n+1,'下一页'):'')+'</div>':'')
}
// 旧书锚点使用原题号。先在指定册查找，再回到原收录册。
const selected=(id,slug)=>slug&&book(slug)?items.find(q=>q.book===slug&&(q.sourceId===id||q.id===id))||byId.get(id):byId.get(id)
function marks(id){
  const s=state(id)
  $('#marks').innerHTML=btn('save',icon('save',16)+(s.saved?'已收藏':'收藏'),s.saved?'chosen':'')+btn('rate','待复习',s.rating===1?'chosen':'',1)+btn('rate',icon('check',16)+'已掌握',s.rating===2?'chosen':'',2)
}
function clockLabel(){
  const left=expires?Math.max(0,Math.ceil((expires-Date.now())/1000)):90
  const el=$('#countdown')
  if(!el)return
  el.textContent=left?String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0'):'时间到'
  if(!left){clearInterval(clock);expires=0;$('#start').textContent='重新计时'}
}
async function reader(id,rev,slug){
  const q=selected(id,slug)
  if(!q)throw new Error('没有找到这道题')
  id=q.id
  title(q.title);pending=q
  if(!$('#math'))document.head.insertAdjacentHTML('beforeend','<link id="math" rel="stylesheet" href="./math.css">')
  const b=book(q.book)
  let idx=rows.findIndex(item=>item.id===id)
  if(idx===-1){
    rows=items.filter(item=>item.book===q.book&&(!q.free||item.free))
    idx=rows.findIndex(item=>item.id===id)
    originRoute='book/'+q.book+(q.free?'/trial':'')
    listPath=''
  }
  const a=q.free?await json('samples/'+q.id+'.json'):null
  if(rev!==version)return
  update(id,{last:Date.now()})
  const side=(n,label)=>rows[n]?link(readURL(rows[n]),label,'secondary small'):'<span></span>'
  const info=a?[q.company,a.date,a.role,a.round,a.platform].filter(Boolean).map(esc).join(' · '):''
  const answer=a?
    '<details class="answer" '+(state('_settings').blind?'':'open')+'><summary><span>参考解析</span><small>点击展开或收起</small>'+icon('down',16)+'</summary>'+
      '<div class="solution">'+a.answerHtml+'</div><div class="source"><div>面经来源 · '+info+'</div><a target="_blank" rel="noopener noreferrer" href="'+esc(a.sourceUrl)+'">'+esc(a.sourceTitle||'查看原帖')+'</a>'+(a.sourceNote?'<p>'+esc(a.sourceNote)+'</p>':'')+'</div></details>':
    '<div class="self"><h3>对照自查</h3><p>本题提供题干练习。完整解析尚未开放，可以先用下面的清单检查自己的回答。</p>'+checklist(q.subject).map(i=>'<label><input type="checkbox">'+i+'</label>').join('')+link('book/'+q.book+'/trial','阅读本册的 10 道精选解析','accent')+'</div>'
  main.innerHTML='<div class="read-wrap">'+crumb(labels[q.book],originRoute||'book/'+q.book,'返回题单')+'<article class="panel reader"><div class="read-label">'+esc(b.chapters[q.chapter-1])+' · '+esc(q.number)+(a?' · 免费试读':' · 自答练习')+'</div><h1>'+(a?a.promptHtml:esc(q.title))+'</h1><div class="badges">'+badges(q)+'</div>'+
  '<section class="prompt-hint"><div class="hintbar"><strong>'+icon('clock',17)+'先试着回答</strong><b id="countdown">01:30</b><button id="start" data-act="time">开始计时</button></div>'+
    (a?'<p>'+esc(a.hint)+'</p>':'')+'<details id="draft" '+(!a||state(q.id).draft?'open':'')+'><summary>我的作答</summary><textarea aria-label="我的作答" maxlength="4000" placeholder="写下思路，内容自动保存在当前浏览器">'+esc(state(q.id).draft)+'</textarea><small id="saved-note">仅保存在当前浏览器</small></details></section>'+
    (a?a.checkHtml:'')+answer+'<div class="study-tools">'+(a?'<label><input id="blind" type="checkbox" '+(state('_settings').blind?'checked':'')+'> 默认收起解析</label>':'<span>自评结果</span>')+'<div id="marks"></div></div></article>'+
    '<div class="pager reader-nav">'+side(idx-1,'上一题')+'<span>'+(idx+1)+' / '+rows.length+'</span>'+side(idx+1,'下一题')+'</div></div>'
  marks(q.id)
  for(const fig of main.querySelectorAll('figure.principle'))fig.insertAdjacentHTML('beforeend',btn('zoom','放大图解 '+icon('search',15),'accent zoom-figure'))
  for(const anchor of main.querySelectorAll('.reader a[href^="#"]:not([href^="#/"])')){
    const target=selected(anchor.hash.slice(1),q.book)
    if(target){
      anchor.href='#/'+readURL(target)
      if(!target.free)anchor.insertAdjacentHTML('beforeend','<span class="mini-note">自答</span>')
    }else anchor.replaceWith(document.createTextNode(anchor.textContent))
  }
}
function checklist(subject){
  return ({
    '基础原理':['能否直接说明核心概念和适用条件？','能否说清关键步骤间的因果关系？','能否指出一个失效边界？'],
    '项目深挖':['有没有说明自己具体负责的工作？','有没有交代对照方案和评价指标？','结果的改善能归因到哪里？'],
    '方法与选型':['选型要满足哪些目标和约束？','两个候选方法的差异能解释清楚吗？','条件如何变化会让你改变选择？'],
    '情景与排障':['能否明确要复现的现象？','有没有能区分不同原因的观测手段？','如何验证修复有效，怎样防止回归？'],
    '部署与评测':['是否明确运行环境和评测口径？','是否同时考虑效果、时延和资源消耗？','上线后通过哪些指标发现退化？'],
    '代码与算法':['有没有澄清输入输出和边界？','能否说明算法为什么正确？','能否分析复杂度并给出测试用例？']
  })[subject]||['有没有直接回应面试官的问题？','能否用具体经历支持判断？','是否说明了自己的贡献和收获？']
}
function about(){
  modal('题库与来源','<p>这份手册覆盖 2026 年实习及秋招的六个岗位方向。各册合计 '+fmt(data.total)+' 条记录，按原题号去重后有 '+fmt(data.unique)+' 道题可检索和自答。每册开放 10 道完整解析，共 '+data.free+' 道。</p><p>问题根据公开面经归纳，解析由题库独立整理。带解析的题目在文末列出原帖、日期口径和必要说明。部分平台查看原帖需要登录。</p><p>同考点篇数反映样本中出现相关考点的原帖数量，不能直接推算面试命中概率。难度为 1 至 5 级，供安排练习顺序参考。</p>')
}
function privacy(){
  modal('学习记录说明','<p>收藏、自评和答题笔记只存储在当前浏览器。清理浏览器数据、使用无痕窗口或更换设备可能导致记录无法恢复。请勿在作答区填写私人信息。</p><p>'+(persistent?'本机已有 '+stats().length+' 条练习记录。':'当前浏览器未开启本地存储，刷新后可能丢失记录。')+'</p>'+(stats().length?btn('askclear','清除本机记录','secondary small'):''))
}
async function json(file){
  const r=await fetch('./'+file)
  if(!r.ok)throw new Error('暂时无法加载，请稍后重试')
  return r.json()
}
async function render(){
  const rev=++version
  clearInterval(clock);expires=0;dialog.close()
  const prev=page,[name,id,mode]=here().split('/')
  page=name
  if(['study','book','search','samples'].includes(prev)&&page==='read'){
    originRoute=listPath;previousTop=window.scrollY
  }
  if(page==='home'){rows=[];listPath='';originRoute=''}
  header()
  window.scrollTo(0,0)
  try{
    if(page==='read'){main.innerHTML='<div class="loading"></div>';await reader(id,rev,mode)}
    else if(['study','book','search','samples'].includes(page))catalog(id,mode)
    else home()
  }catch(e){main.innerHTML='<div class="empty">'+esc(e.message)+'<br>'+link('home','回到题库广场','accent')+'</div>'}
}
function randomPick(value){
  if(value==='trial'){
    rows=items.filter(q=>q.free);originRoute='samples';listPath=''
  }
  if(!rows.length)return toast('请先放宽筛选条件')
  go(readURL(rows[Math.floor(Math.random()*rows.length)]))
}
document.addEventListener('click',async event=>{
  const fig=event.target.closest('figure.principle')
  if(fig&&!dialog.open){
    const large=fig.cloneNode(true)
    large.querySelector('.zoom-figure')?.remove()
    return modal('原理图',large.outerHTML,'zoom')
  }
  const el=event.target.closest('[data-act]')
  if(!el)return
  const {act,value}=el.dataset
  switch(act){
    case 'close':dialog.close();break
    case 'about':about();break
    case 'privacy':privacy();break
    case 'askclear':modal('清除本机学习记录？','<p>将删除这台设备上此站点的所有笔记、收藏和练习记录，删除后无法恢复。</p><div class="actions">'+btn('close','取消','secondary')+btn('clear','确认清除','primary')+'</div>');break
    case 'clear':progress={};try{localStorage.removeItem(key)}catch{}dialog.close();render();break
    case 'share':
      try{await navigator.clipboard.writeText(location.href);toast('链接已复制，可以分享给朋友')}
      catch{modal('复制链接','<input readonly aria-label="页面链接" value="'+esc(location.href)+'" class="url">');dialog.querySelector('input').select()}
      break
    case 'shuffle':randomPick(value);break
    case 'trial-toggle':{
      const target='book/'+role.id+(filter.mode==='trial'?'':'/trial')
      listPath='';go(target);break
    }
    case 'chapter':filter.chapter=+value;filter.group='';filter.dir='';filter.n=1;listRows();$('.catalog').scrollIntoView();break
    case 'mode':filter.mode=value;filter.n=1;listRows();break
    case 'page':filter.n=+value;listRows();$('.catalog').scrollIntoView();break
    case 'reset':filter={mode:page==='study'?'recent':'all',n:1};listRows();break
    case 'save':update(pending.id,{saved:!state(pending.id).saved});marks(pending.id);break
    case 'rate':update(pending.id,{rating:state(pending.id).rating===+value?0:+value});marks(pending.id);break
    case 'time':{
      clearInterval(clock)
      if(expires){expires=0;el.textContent='开始计时'}
      else{
        expires=Date.now()+90000;el.textContent='重置计时';clock=setInterval(clockLabel,250)
        if($('.answer'))$('.answer').open=false
        $('#draft').open=true
      }
      clockLabel();break
    }
  }
})
document.addEventListener('change',e=>{
  const k=e.target.dataset.filter
  if(k){
    filter[k]=e.target.value;filter.n=1
    if(k==='dir'||k==='group'){filter[k==='dir'?'group':'dir']='';filter.chapter=0}
    listRows()
  }
  if(e.target.id==='blind'){update('_settings',{blind:e.target.checked});$('.answer').open=!e.target.checked}
})
document.addEventListener('input',e=>{
  if(e.target.matches('#draft textarea')){
    update(pending.id,{draft:e.target.value})
    $('#saved-note').textContent=persistent?'已保存至当前浏览器':'保存失败，请复制保留作答内容'
  }
})
document.addEventListener('submit',e=>{
  e.preventDefault()
  const kw=new FormData(e.target).get('q')?.trim()
  if(kw){listPath='';go('search/'+encodeURIComponent(kw))}
})
try{
  data=await json('catalog.json')
  books=data.books;items=data.entries;byId=new Map(items.map(q=>[q.id,q]))
  window.addEventListener('hashchange',render);await render()
}catch{main.innerHTML='<div class="empty">题库加载失败，请刷新重试。</div>'}
