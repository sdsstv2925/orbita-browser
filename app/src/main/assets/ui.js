const $ = s=>document.querySelector(s)
const paths={
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
  pin:'M8 3h8l-1 8 4 4H5l4-4zM12 15v7',
  split:'M3 4H21V20H3ZM12 4v16',tabs:'M4 5h16M4 11h16m-12 5 4 4 4-4',
  downloads:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',private:'M2 12h20M6 12l2-8 4 2 4-2 2 8M4 17a3 3 0 1 0 6 0 3 3 0 0 0-6 0m10 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0m-4 0h4',
  night:'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11z',
  up:'m6 15 6-6 6 6',reopen:'M3 4v6h6M3 10a9 9 0 1 1 1 7',
  pdf:'M5 2h10l4 4v16H5zM14 2v6h5M8 13h8m-8 4h6',
  folder:'M2 6h7l2 3h11l-2 11H3z',wall:'M3 4h18v16H3zM3 17l6-6 4 4 3-3 5 5M15 8h1',
  shield:'M12 2 3.5 5.5V11q0 7 8.5 11 8.5-4 8.5-11V5.5zM8 11l3 3 5-6',
  unshield:'M12 2 3.5 5.5V11q0 7 8.5 11 8.5-4 8.5-11V5.5zM9 12h6',
  back:'M20 12H4m7-7-7 7 7 7',forward:'M4 12h16m-7-7 7 7-7 7',
  reload:'M20 6v5h-5m5 0a8 8 0 1 0-1.6 6',
  home:'M3 10 12 3l9 7v11h-7v-7h-4v7H3z',star:'m12 2 3.1 6.4 7 1-5.1 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5.1-5 7-1z',
  bookmarks:'M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5z',history:'M3 5v5h5m-5 0a9 9 0 1 1 .8 6M12 7v6l3 2',
  menu:'M3 6h18M3 12h18M3 18h18',new:'M4 12h16M12 4v16',close:'M5 5l14 14M19 5 5 19',
  down:'m6 9 6 6 6-6',search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6',
  globe:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3q-8 9 0 18 8-9 0-18',
  settings:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0m7 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  warn:'M12 3 2 21h20zM12 10v4m0 3v.1'
}
paths.find=paths.search
paths.go=paths.forward
paths.retry=paths.reload
function icon(name){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  svg.setAttribute('viewBox','0 0 24 24')
  svg.innerHTML='<path d="'+paths[name]+'" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
  return svg
}
function el(tag,text,cls){
  const node=document.createElement(tag)
  if(text) node.textContent=text
  if(cls) node.className=cls
  return node
}
function button(label,fn,name){
  const b=el('button',label)
  if(name)b.prepend(icon(name))
  b.onclick=fn
  return b
}
function brand(key){
  const b=el('b',key[0].toUpperCase())
  const logos={
    Google:'<path fill="#4285f4" d="M22 12q0-1-.2-2H12v4h5.6q-.6 2-2.1 3l3.3 2.5Q22 17 22 12"/> <path fill="#34a853" d="M18.8 19.5Q16 22 12 22A10 10 0 0 1 3 16.5l3.4-2.7Q8 18 12 18q2 0 3.5-1"/> <path fill="#fbbc04" d="M3 16.5a10 10 0 0 1 0-9l3.4 2.7a6 6 0 0 0 0 3.6"/> <path fill="#ea4335" d="M3 7.5A10 10 0 0 1 19 4.8l-3 3A6 6 0 0 0 6.4 10.2"/>',
    YouTube:'<rect x="1" y="4.3" width="22" height="15.4" rx="4" fill="red"/><path fill="white" d="M10 8v8l6-4z"/>',
    'Яндекс':'<text x="5" y="20" font-size="22" font-weight="600" fill="#ed3232">Я</text>',
    Telegram:'<circle cx="12" cy="12" r="11.5" fill="#2aa9e8"/><path fill="white" d="M4 12 19 6l-3 13-6-4 6-6-8 5z"/>',
    Wikipedia:'<text x="0" y="19" font-size="22" font-family="serif" fill="#20202a">W</text>',
    GitHub:'<circle cx="12" cy="12" r="11.6" fill="#171723"/><path fill="white" d="M6 9 6 5l4 2h4l4-2v4q4 7-4 8l.5 6h-5l.5-6q-8-1-4-8"/>'
  }
  if(Object.hasOwn(logos,key)) b.innerHTML='<svg class="brand" viewBox="0 0 24 24">'+logos[key]+'</svg>'
  return b
}
const mobile=!window.desktop
document.body.className=mobile?'mobile':desktop.platform==='darwin'?'mac':''
const dlg=$('dialog'), list=$('#list'), bar=$('#url'), tabs=[]
let counter=0, active, timer
const prefs={shortcut:"split",swipe:true,restore:true,night:false,bottom:false,saver:false,enabled:true,exceptions:[],engine:'Google',theme:'Космос',bookmarks:[],history:[],links:[
  ['YouTube','https://youtube.com/'],['Яндекс','https://ya.ru/'],['Telegram','https://web.telegram.org/'],
  ['GitHub','https://github.com/'],['Wikipedia','https://ru.wikipedia.org/']
]}
try{Object.assign(prefs,JSON.parse(localStorage.orbita||'{}'))}catch{}
function save(){
  try{localStorage.orbita=JSON.stringify(prefs)}catch{notify('Не удалось сохранить данные')}
}
function notify(text){
  clearTimeout(timer)
  $('#message').textContent=text
  $('#message').hidden=false
  timer=setTimeout(()=>$('#message').hidden=true,1900)
}
function send(op,id=active.id,url='',settings){
  const msg={op,id,url}
  if(settings)msg.settings=settings
  if(window.desktop)desktop.send(msg)
  else if(window.Android)Android.send(JSON.stringify(msg))
  else window.webkit?.messageHandlers.orbita.postMessage(msg)
}
const androidPrivate=!!window.Android?.isPrivate?.()
const finder=$('#finder'), term=$('#finder input')
let pair=[], closed=[], downloads=[], findTimer
const labelOf=t=>t.title||(t.url?new URL(t.url).hostname:'Новая вкладка')
let leaving=false
function remember(){
  if(androidPrivate||leaving)return
  try{
    if(!prefs.restore){localStorage.removeItem('orbitaSession');return}
    const normal=tabs.filter(t=>!t.private)
    const data={active:Math.max(0,normal.indexOf(active)),pair:pair.map(t=>normal.indexOf(t)),
      tabs:normal.map(t=>({url:t.url,title:t.title,group:t.group,pinned:t.pinned}))}
    localStorage.orbitaSession=JSON.stringify(data)
  }catch{}
}
function restore(){
  if(!prefs.restore || androidPrivate)return false
  let data
  try{data=JSON.parse(localStorage.orbitaSession)}catch{return false}
  if(!Array.isArray(data?.tabs)||!data.tabs.length)return false
  for(const item of data.tabs){
    const url=web(item?.url)||''
    tabs.push({id:++counter,title:url?String(item.title||''):'',url,group:String(item?.group||'').slice(0,24),pinned:!!item?.pinned,sleeping:!!url})
  }
  active=tabs[data.active]||tabs[0]
  const panes=Array.isArray(data.pair)?data.pair.map(i=>tabs[i]):[]
  if(panes.length===2 && panes.includes(active) && panes[0]!==panes[1] && panes.every(t=>t?.url))pair=panes
  select(active)
  return true
}
function wake(t){
  if(t?.sleeping && t.url){
    t.sleeping=false
    t.loading=true
    send('load',t.id,t.url,{private:!!t.private})
  }
}
function suspend(){
  if(!prefs.saver)return
  let changed=false
  for(const t of tabs){
    if(t===active||pair.includes(t)||t.private||t.sleeping||t.loading||!t.url||t.error)continue
    if(Date.now()-(t.last||Date.now())<900000)continue
    send('close',t.id)
    delete t.cookieOrigin
    t.id=++counter
    t.sleeping=true
    t.back=t.forward=false
    changed=true
  }
  if(changed)draw()
}
setInterval(suspend,60000)
const divider=$('#divider'), stageRoot=$('#stage')
const verticalStack=()=>getComputedStyle(stageRoot).flexDirection==='column'
let dragging=null,splitFrame=0
function splitSizes(){
  if(!pair.length)return
  const stacked=verticalStack(), key=stacked?'topShare':'leftShare'
  const ratio=Math.max(25,Math.min(75,Number(prefs[key])||50))
  stageRoot.children[0].style.flexGrow=ratio
  stageRoot.children[1].style.flexGrow=100-ratio
  divider.setAttribute('aria-orientation',stacked?'horizontal':'vertical')
  divider.setAttribute('aria-valuenow',ratio)
  divider.setAttribute('aria-valuetext',ratio+'% и '+(100-ratio)+'%')
}
function setSplit(value){
  prefs[verticalStack()?'topShare':'leftShare']=Math.min(75,Math.max(25,Math.round(value)))
  if(!splitFrame)splitFrame=requestAnimationFrame(()=>{splitFrame=0;sync()})
}
divider.onpointerdown=e=>{
  if(e.button!==0||dragging!==null)return
  dragging=e.pointerId
  divider.setPointerCapture(dragging)
  divider.classList.add('drag')
}
divider.onpointermove=e=>{
  if(e.pointerId!==dragging)return
  const r=stageRoot.getBoundingClientRect(),d=divider.getBoundingClientRect()
  setSplit(100*(verticalStack()?(e.clientY-r.top-d.height/2)/(r.height-d.height):(e.clientX-r.left-d.width/2)/(r.width-d.width)))
}
divider.onlostpointercapture=()=>{dragging=null;divider.classList.remove('drag');if(!androidPrivate)save()}
divider.ondblclick=()=>{setSplit(50);if(!androidPrivate)save()}
divider.onkeydown=e=>{
  if(!['ArrowLeft','ArrowUp','ArrowDown','ArrowRight','Enter','Home','End'].includes(e.key))return
  e.preventDefault()
  const n=Number(divider.getAttribute('aria-valuenow'))
  setSplit(({Enter:50,Home:25,End:75})[e.key]||n+(['ArrowLeft','ArrowUp'].includes(e.key)?-5:5))
  if(!androidPrivate)save()
}
let swipe
$('#bar').addEventListener('touchstart',e=>{
  swipe=window.Android&&prefs.swipe!==false&&e.touches.length===1&&document.activeElement!==bar?e.touches[0]:null
},{passive:true})
$('#bar').addEventListener('touchend',e=>{
  if(!swipe)return
  const dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY
  swipe=null
  if(Math.abs(dx)>58&&Math.abs(dx)>2*Math.abs(dy)&&tabs.length>1){
    if(e.cancelable)e.preventDefault()
    action(dx<0?'next':'previous')
  }
},{passive:false})
function nativeToggle(title,state,change){
  const label=el('label',null,'entry toggle'),box=el('input')
  box.type='checkbox';box.checked=state
  box.onchange=()=>change(box.checked)
  label.append(el('span',title),box);list.append(label)
}
function securityPanel(){
  panel('Безопасность')
  list.dataset.security='yes'
  const locked=!!Android.protectedMode?.()
  row(locked?'Отключить блокировку':'Включить блокировку',()=>send('lock'),'lock',locked?'Включена · подтверждение через Android':'Биометрия или код устройства')
  list.append(el('small','После сворачивания, при открытии PDF или инкогнито Android может снова запросить подтверждение. При включённой защите снимки основного окна запрещены.','hint'))
  nativeToggle('Автозаполнение Android',!!Android.canFill?.(),enabled=>send('autofill',active.id,'',{enabled}))
  row('Настройки Android',()=>send('fillSettings'),'settings','Найдите «Автозаполнение» в системе')
  list.append(el('small','Пароли предлагает системная служба на страницах HTTPS. Поддержка зависит от сайта, WebView и менеджера паролей. В инкогнито функция отключена.','hint'))
  preference('Очистка при выходе через меню','cleanExit')
  list.append(el('small','Команда «Выйти» закроет вкладки, очистит историю, кэш и cookie. Вы выйдете из аккаунтов. Закладки, файлы и локальное хранилище сайтов останутся. Обычное сворачивание ничего не удаляет.','hint'))
  row('Настройки для сайта',protection,'shield','Блокировка трекеров и сторонние cookie')
  list.append(el('small','Включена проверка опасных ресурсов через Android Safe Browsing, если её поддерживает WebView. Она не выявляет все угрозы.','hint'))
}
function exitApp(){
  const clear=!!prefs.cleanExit&&!androidPrivate
  const exit=()=>{
    if(clear){
      leaving=true;prefs.history=[];closed=[];save()
      try{localStorage.removeItem('orbitaSession')}catch{}
    }
    send('exit',active.id,'',{clear})
  }
  if(!clear)return exit()
  panel('Выйти и очистить данные?')
  list.append(el('p','Вкладки закроются. История, кэш и cookie будут удалены. Для входа на сайты понадобится авторизация.','hint'),
    button('Отмена',menuPanel),button('Очистить и выйти',exit))
}
function folderPanel(){
  panel('Папка загрузок')
  const name=el('input'),form=el('form')
  name.value=Android.subfolder?.()??'Orbita';name.maxLength=48
  name.placeholder='Подпапка внутри Download'
  list.append(el('p','Укажите имя папки внутри системной папки Download. Оставьте поле пустым для сохранения прямо в Download. Другую папку можно выбрать через «Сохранить копию».','hint'))
  const submit=el('button','Сохранить','primary')
  submit.type='submit';form.append(name,submit);list.append(form)
  form.onsubmit=e=>{
    e.preventDefault()
    const value=name.value.trim()
    if(!/^[\p{L}\p{M}\p{N} _-]*$/u.test(value)){
      name.setCustomValidity('Используйте буквы, цифры, дефис, пробел и подчёркивание');name.reportValidity();return
    }
    send('folderName',active.id,'',{value});filePanel()
  }
  name.oninput=()=>name.setCustomValidity('')
}
function translatePanel(){
  const url=new URL(active.url)
  url.search='';url.hash=''
  panel('Перевести страницу')
  const language=el('select')
  for(const [code,label] of Object.entries({ru:'Русский',en:'Английский',pt:'Португальский',es:'Испанский',fr:'Французский',de:'Немецкий',uk:'Украинский'}))language.add(new Option(label,code))
  language.setAttribute('aria-label','Язык перевода')
  list.append(el('p','Google Переводчик получит адрес ниже без параметров и откроет перевод в новой вкладке. Используйте только для общедоступных страниц. Не вводите пароли на переведённой странице.','hint'),el('b',url.href,'hint'),language,
    button('Отмена',menuPanel),button('Передать адрес и перевести',()=>newTab('https://translate.google.com/translate?sl=auto&tl='+language.value+'&u='+encodeURIComponent(url.href)),'globe'))
}
function groupPanel(){
  panel('Группа вкладки')
  const name=el('input')
  name.maxLength=24;name.placeholder='Название группы';name.value=active.group||''
  const apply=text=>{active.group=text.trim().slice(0,24);draw();tabPicker()}
  list.append(name,button('Сохранить группу',()=>apply(name.value),'tabs'))
  for(const group of new Set(tabs.map(t=>t.group).filter(Boolean)))row(group,()=>apply(group),'folder')
  if(active.group)row('Убрать из группы',()=>apply(''),'close')
}
function pinTab(){
  active.pinned=!active.pinned
  tabs.sort((a,b)=>Number(!!b.pinned)-Number(!!a.pinned))
  select(active)
}
function toolbarPanel(){
  panel('Панель и жесты')
  preference('Адресная строка внизу','bottom')
  preference('Смахивание по адресу меняет вкладку','swipe')
  const label=el('label','Быстрая кнопка','entry'),select=el('select')
  for(const [key,text] of Object.entries({split:'Два сайта',downloads:'Загрузки',bookmarks:'Закладки',history:'История',home:'Главная',new:'Новая вкладка',find:'Найти'}))select.add(new Option(text,key))
  select.setAttribute('aria-label','Быстрая кнопка')
  select.value=prefs.shortcut
  select.onchange=()=>{prefs.shortcut=select.value;save();home()}
  label.append(select);list.append(label)
}

function sync(){
  if(!active||leaving)return
  const showing=!!active.url && !active.error
  if(pair.some(t=>!t.url||t.error||!tabs.includes(t))||!pair.includes(active))pair=[]
  const visible=pair.length?pair:[active]
  const stage=$('#stage')
  stage.hidden=!showing
  stage.classList.toggle('pair',!!pair.length)
  splitSizes()
  $('[data-action=split]').classList.toggle('on',!!pair.length&&(!window.Android||prefs.shortcut==='split'))
  const panes=[]
  if(showing && !dlg.open){
    visible.forEach((t,i)=>{
      const pane=stage.children[i]
      pane.classList.toggle('current',t===active)
      pane.firstElementChild.textContent=(t===active?'●  ':'')+new URL(t.url).hostname
      pane.firstElementChild.onclick=()=>select(t)
      const r=pane.lastElementChild.getBoundingClientRect()
      panes.push({id:t.id,x:Math.round(r.x),y:Math.round(r.y),width:Math.round(r.width),height:Math.round(r.height)})
    })
  }
  send('show',panes.length?active.id:0,'',{panes,night:!!prefs.night,focus:!finder.hidden||document.activeElement===bar})
}
window.addEventListener('resize',()=>requestAnimationFrame(sync))
$('#tabs').addEventListener('wheel',e=>{
  if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){
    e.preventDefault()
    $('#tabs').scrollLeft+=e.deltaY
  }
},{passive:false})
function tabPicker(split=false){
  if(split && pair.length){pair=[];select(active);return}
  panel(split?'Два сайта':'Открытые вкладки')
  const input=el('input')
  input.placeholder=split?'Адрес второго сайта или поиск':'Название или адрес вкладки'
  input.type='search'
  list.append(input)
  const a=active
  function choose(t){
    if(!split)return select(t)
    pair=[a,t]
    select(t)
  }
  function commit(value){
    const url=resolve(value,prefs.engine)
    if(!url)return
    const t={id:++counter,url,title:'',sleeping:true,private:a.private}
    tabs.push(t)
    choose(t)
  }
  if(split&&!a.url){
    const first=el('input')
    first.placeholder='Адрес первого сайта'
    list.prepend(first)
    input.placeholder='Адрес второго сайта'
    const open=()=>{
      const u=resolve(first.value,prefs.engine), v=resolve(input.value,prefs.engine)
      if(!u||!v){(u?input:first).focus();return}
      Object.assign(a,{url:u,title:'',sleeping:true})
      commit(input.value)
    }
    const ok=button('Открыть два сайта',open,'split')
    ok.className='primary'
    list.append(ok)
    input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();open()}}
    first.focus()
    return
  }
  if(split)list.append(button('Открыть рядом',()=>commit(input.value),'split'))
  if(!split&&window.Android){
    const groups=el('div',null,'group')
    groups.append(button(active.pinned?'Открепить':'Закрепить',pinTab,'pin'),button('Группа',groupPanel,'folder'))
    list.append(groups)
  }
  const rows=[]
  let lastGroup
  const ordered=[...tabs].sort((a,b)=>(a.group||'').localeCompare(b.group||''))
  for(const t of ordered){
    if(split && (t===active||!t.url||t.error||!!t.private!==!!active.private))continue
    if(t.group&&lastGroup!==t.group){
      lastGroup=t.group
      list.append(el('b',t.group,'hint'))
    }
    const item=row((t.pinned?'★ ':'')+labelOf(t),()=>choose(t),t.private?'private':'globe',t.url)
    if(t===active)item.classList.add('activeRow')
    rows.push(item)
  }
  input.oninput=()=>rows.forEach(x=>x.hidden=!x.textContent.toLowerCase().includes(input.value.toLowerCase()))
  input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(split)commit(input.value);else rows.find(x=>!x.hidden)?.firstChild.click()}}
  if(!mobile)input.focus()
}
function endFind(){
  clearTimeout(findTimer)
  if(finder.hidden)return
  send('findStop')
  term.value=''
  $('#finder small').textContent=''
  finder.hidden=true
}
function findText(direction=0){
  clearTimeout(findTimer)
  if(!term.value){send('findStop');$('#finder small').textContent='';return}
  send('find',active.id,'',{text:term.value,direction})
}
finder.onsubmit=e=>{e.preventDefault();findText(1)}
term.oninput=()=>{clearTimeout(findTimer);findTimer=setTimeout(()=>findText(),170)}
term.onkeydown=e=>{
  if(e.key==='Escape'){e.preventDefault();endFind();sync()}
  if(e.key==='Enter'&&e.shiftKey){e.preventDefault();findText(-1)}
}
$('#finder [data-icon=up]').onclick=()=>findText(-1)
$('#finder [data-icon=close]').onclick=()=>{endFind();sync()}
function reopen(){
  const t=closed.pop()
  if(!t){notify('Нет закрытых вкладок');return}
  newTab(t.url)
}
function preference(label,key){
  const wrapper=el('label',null,'entry toggle'),box=el('input')
  box.type='checkbox';box.checked=!!prefs[key]
  box.onchange=()=>{
    prefs[key]=box.checked
    save();home();remember();sync()
  }
  wrapper.append(el('span',label),box)
  list.append(wrapper)
}
function wallpapers(){
  panel('Обои новой вкладки')
  const input=el('input')
  input.type='file';input.accept='image/png,image/jpeg,image/webp'
  const hint=el('p','Выбери фото или рисунок. Уменьшенная копия сохранится только на устройстве.','hint')
  input.onchange=async()=>{
    const file=input.files[0]
    if(!file)return
    try{
      if(file.size>30000000)throw Error()
      const img=new Image()
      img.src=await new Promise((ok,fail)=>{
        const reader=new FileReader()
        reader.onload=()=>ok(reader.result);reader.onerror=fail
        reader.readAsDataURL(file)
      })
      await img.decode()
      const scale=Math.min(1,1800/Math.max(img.width,img.height))
      const c=el('canvas')
      c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale)
      c.getContext('2d').drawImage(img,0,0,c.width,c.height)
      localStorage.orbitaWall=c.toDataURL('image/jpeg',.78)
      home();dlg.close()
    }catch{hint.textContent='Не удалось сохранить обои. Попробуй изображение меньшего размера.'}
  }
  list.append(hint,input,button('Вернуть пейзаж',()=>{localStorage.removeItem('orbitaWall');home();dlg.close()},'reload'))
}
function sizeText(n){
  if(!n)return ''
  return n>=1048576?(n/1048576).toFixed(1)+' МБ':Math.ceil(n/1024)+' КБ'
}
function fileCommand(cmd,item){
  send('files',active.id,'',{cmd,key:item?.key||''})
}
function filePanel(){
  panel('Загрузки и файлы')
  const group=el('div',null,'group')
  group.append(button('Открыть PDF',()=>fileCommand('pick'),'pdf'),button('Файлы',()=>fileCommand('folder'),'folder'))
  list.append(group)
  if(window.Android)row('Открыть фото или видео',()=>fileCommand('media'),'wall')
  if(window.Android&&!androidPrivate&&Android.api?.()>=29)row('Папка загрузок',folderPanel,'folder','Download/'+(Android.subfolder?.()??'Orbita'))
  list.append(el('div',null,'fileList'))
  renderFiles()
  fileCommand('list')
}
function renderFiles(){
  const container=$('.fileList')
  if(!container)return
  const status={done:'Готово',running:'Загрузка',failed:'Ошибка',paused:'Пауза',cancelled:'Отменено',missing:'Файл перемещён'}
  container.replaceChildren()
  if(!downloads.length)container.append(el('p','Пока нет загрузок','hint'))
  for(const item of downloads){
    const file=el('div',null,'file'),controls=el('div')
    const add=(text,cmd)=>controls.append(button(text,()=>fileCommand(cmd,item)))
    file.append(el('b',item.name),el('small',[status[item.state]||item.state,sizeText(item.bytes)].filter(Boolean).join(' · ')))
    if(['running','paused'].includes(item.state)){
      const p=el('progress')
      if(item.total>0){p.max=item.total;p.value=item.bytes||0}
      file.append(p)
      if(!mobile||item.manual)add(item.state==='paused'?'Продолжить':'Пауза','pause')
      add('Отменить','cancel')
    }else{
      if(item.state==='done'){
        if(/\.pdf$/i.test(item.name)||mobile)add('Открыть','open')
        if(window.Android){add('Сохранить копию','saveAs');add('Поделиться','share')}
        if(!mobile)add('В папке','reveal')
        add('Удалить','delete')
      }
      if(!mobile||item.manual||item.state!=='done')add('Из списка','forget')
    }
    file.append(controls);container.append(file)
  }
}
function menuPanel(){
  panel(window.Android?'Орбита · 0.4.0':'Орбита · 0.3')
  const group=el('div',null,'group')
  list.append(group)
  const actions={new:'Новая вкладка',private:'Инкогнито',split:pair.length?'Один сайт':'Два сайта',downloads:'Загрузки и PDF',find:'Найти на странице',night:prefs.night?'Выключить ночь':'Ночная тема'}
  for(const [k,v] of Object.entries(actions)){
    if(androidPrivate&&k==='private'){group.append(button('Выйти из инкогнито',()=>action('private'),'private'));continue}
    const b=button(v,()=>action(k),k)
    b.disabled=k==='find'&&(!active.url||!!active.error)
    group.append(b)
  }
  if(window.Android&&active.url){
    row(active.desktopMode?'Мобильная версия':'Версия для компьютера',()=>{dlg.close();send('desktopMode',active.id,'',{enabled:!active.desktopMode})},'globe')
    row('Режим чтения',()=>{dlg.close();send('reader')},'bookmarks')
    if(!androidPrivate&&active.url.startsWith('https://'))row('Перевести страницу',translatePanel,'globe')
  }
  if(active.url)row('На главную',()=>action('home'),'home')
  if(active.forward)row('Вперёд',()=>action('forward'),'forward')
  if(active.loading||active.url)row(active.loading?'Остановить':'Обновить',()=>{dlg.close();action('reload')},'reload')
  if(closed.length)row('Вернуть закрытую вкладку',reopen,'reopen')
  for(const [k,v] of Object.entries({bookmarks:'Закладки',history:'История',shield:'Реклама и трекеры',settings:'Настройки'}))row(v,()=>action(k),k)
  if(window.Android&&!androidPrivate)row('Выйти',exitApp,'close')
}
function receive(msg){
  if(leaving)return
  if(msg.securityChanged){if(dlg.open&&list.dataset.security)securityPanel();return}
  if(msg.files){
    downloads=msg.files
    $('[data-action=downloads]').classList.toggle('on',downloads.some(x=>x.state==='running'))
    if(dlg.open)renderFiles()
    return
  }
  if(msg.notice){notify(msg.notice);return}
  if(msg.find && msg.id===active?.id){$('#finder small').textContent=msg.find;return}
  if(msg.focus && !dlg.open && pair.length){
    const t=pair.find(x=>x.id===msg.focus)
    if(t&&t!==active){endFind();active=t;bar.blur();draw();sync()}
    return
  }
  if(msg.filterStatus){
    filterStatus=msg.filterStatus
    if(active)drawShield()
    return
  }
  if(msg.action==='open'){if(web(msg.url))newTab(msg.url,!!msg.private||androidPrivate);return}
  if(msg.action){action(msg.action);return}
  const t=tabs.find(t=>t.id===msg.id)
  if(!t||!t.url||t.sleeping)return
  if(Number.isInteger(msg.blocked)){
    t.blocked=msg.blocked
    if(t===active)drawShield()
    return
  }
  if(web(msg.url)) t.url=msg.url
  for(const key of ['back','forward','title','loading','cookieOrigin','desktopMode']) if(msg[key]!==undefined)t[key]=msg[key]
  if(msg.error){t.error=msg.error;t.loading=false}
  if(msg.visited&&!msg.error){
    t.error=null
    if(!t.private)prefs.history=[[t.title||t.url,t.url],...prefs.history.filter(item=>item[1]!==t.url)].slice(0,200)
    save()
  }
  if(!t.private && t.title && prefs.history[0]?.[1]===t.url && prefs.history[0][0]!==t.title){
    prefs.history[0][0]=t.title;save()
  }
  draw()
  if(msg.error){if(pair.includes(t)){pair=[];select(t)}else if(t===active)sync()}
  else if(pair.includes(t)&&msg.visited)sync()
}
window.receive=receive
window.desktop?.listen(receive)
function newTab(url,incognito=androidPrivate){
  const tab={id:++counter,url:'',title:'',private:incognito}
  tabs.push(tab)
  select(tab)
  if(url)go(url)
  else if(!mobile)bar.focus()
}
function select(t){
  if(!t)return
  if(active!==t)endFind()
  if(active)active.last=Date.now()
  if(!pair.includes(t))pair=[]
  active=t
  wake(t)
  pair.forEach(wake)
  dlg.close()
  bar.blur()
  draw()
  sync()
  $('#tabs .active').scrollIntoView({block:'nearest',inline:'nearest'})
}
function closeTab(t){
  const i=tabs.indexOf(t)
  if(i<0)return
  if(t.url&&!t.private){closed.unshift({url:t.url});closed=closed.slice(0,20)}
  const other=pair.includes(t)?pair.find(p=>p!==t):null
  if(other)pair=[]
  if(active===t)endFind()
  tabs.splice(i,1)
  send('close',t.id)
  if(!tabs.length&&androidPrivate){send('private',0);return}
  if(!tabs.length)newTab()
  else if(active===t)select(other||tabs[Math.min(i,tabs.length-1)])
  else if(other)select(active)
  else draw()
}
function go(value){
  const url=resolve(value,prefs.engine)
  if(!url)return notify('Проверьте адрес сайта')
  dlg.close()
  document.activeElement?.blur()
  $('#query').value=''
  endFind()
  Object.assign(active,{url,title:'',loading:true,error:null,blocked:0})
  send('load',active.id,url,{private:!!active.private})
  draw()
  sync()
}
function draw(){
  remember()
  drawShield()
  $('#privateNote').hidden=!active.private
  document.body.classList.toggle('incognito',!!active.private)
  $('[data-action=tabs]').title='Все вкладки · '+tabs.length
  $('#tabs').replaceChildren(...tabs.map(t=>{
    const tab=el('div',null,'tab'+(active===t?' active':''))
    const label=t.title||(t.url?new URL(t.url).hostname:'Новая вкладка')
    tab.classList.toggle('dual',pair.includes(t))
    tab.classList.toggle('private',!!t.private)
    tab.classList.toggle('sleeping',!!t.sleeping)
    tab.title=(t.private?'Инкогнито · ':'')+label
    tab.onclick=()=>select(t)
    tab.onauxclick=e=>{if(e.button===1)closeTab(t)}
    const close=button('',e=>{e.stopPropagation();closeTab(t)},'close')
    close.title='Закрыть вкладку'
    tab.append(icon(t.pinned?'pin':t.private?'private':t.url?'globe':'home'),el('span',(t.group?t.group+' · ':'')+label),close)
    return tab
  }))
  if(document.activeElement!==bar)bar.value=active.url
  $('#status').replaceChildren(icon(!active.url?'search':active.url.startsWith('http:')?'warn':'globe'))
  $('[data-action=back]').disabled=!active.back
  $('[data-action=forward]').disabled=!active.forward
  const star=$('[data-action=star]')
  star.disabled=!active.url
  star.classList.toggle('saved',prefs.bookmarks.some(x=>x[1]===active.url))
  const reload=$('[data-action=reload]')
  reload.replaceChildren(icon(active.loading?'close':'reload'))
  reload.title=active.loading?'Остановить':'Обновить'
  $('#home').hidden=!!active.url
  $('#failed').hidden=!active.error
  $('#failed p').textContent=active.error||''
}
function home(){
  if(window.Android){
    const slot=$('nav [data-action=split]')
    const key=['downloads','bookmarks','history','home','new','find'].includes(prefs.shortcut)?prefs.shortcut:'split'
    slot.replaceChildren(icon(key))
    slot.title=({downloads:'Загрузки',bookmarks:'Закладки',history:'История',home:'Главная',new:'Новая вкладка',find:'Найти',split:'Два сайта'})[key]
    slot.onclick=()=>action(key)
  }
  document.body.dataset.theme=prefs.theme
  document.body.classList.toggle('bottom',prefs.bottom)
  document.body.classList.toggle('night',prefs.night)
  try {
    const wall=localStorage.orbitaWall
    $('#wall').hidden=!wall
    $('canvas').hidden=!!wall
    if(wall)$('#wall').src=wall
  }catch{}
  $('#engine').replaceChildren(brand(prefs.engine),icon('down'))
  $('#engine').title=prefs.engine+' · Выбрать поисковик'
  if(mobile)$('#query').placeholder='Поиск или адрес'
  const links=$('#links')
  links.replaceChildren()
  prefs.links.forEach(([name,url])=>{
    const b=button('',()=>go(url))
    b.title=url
    b.append(brand(name),el('span',name))
    links.append(b)
  })
  if(prefs.links.length<6){
    const b=button('',addLink), plus=el('b',null,'add')
    plus.append(icon('new'));b.append(plus,el('span','Добавить'));links.append(b)
  }
}
function panel(title){
  delete list.dataset.security
  dlg.scrollTop=0
  $('#list').replaceChildren()
  $('dialog h2').textContent=title
  send('show',0)
  if(!dlg.open)dlg.showModal()
}
function row(title,fn,name,detail){
  const item=el('div',null,'entry')
  const b=button('',fn,name)
  const span=el('span',title)
  if(detail)span.append(el('small',detail))
  b.append(span);item.append(b);list.append(item)
  return item
}
function addLink(){
  panel('Добавить сайт')
  const form=el('form'), name=el('input'),url=el('input')
  name.placeholder='Название';name.maxLength=28
  url.placeholder='Адрес сайта';url.maxLength=2048
  name.required=url.required=true
  const ok=el('button','Добавить','primary')
  form.append(name,url,ok)
  form.onsubmit=e=>{
    e.preventDefault()
    const value=resolve(url.value,prefs.engine)
    if(!name.value.trim()){name.focus();return}
    if(!value||Object.values(engines).some(prefix=>value.startsWith(prefix)&&!web(url.value))){
      url.setCustomValidity('Введите адрес сайта');url.reportValidity();return
    }
    prefs.links.push([name.value.trim(),value])
    save();home();dlg.close()
  }
  url.oninput=()=>url.setCustomValidity('')
  list.append(form);name.focus()
}
const titles={bookmarks:'Закладки',history:'История',links:'Быстрые ссылки'}
function collection(key){
  panel(titles[key])
  const entries=prefs[key]
  if(!entries.length)list.append(el('p','Здесь пока пусто'))
  entries.forEach(([label,url],i)=>{
    const item=row(label,()=>go(url),'globe',url)
    const remove=button('',()=>{entries.splice(i,1);save();draw();home();collection(key)},'close')
    remove.title='Удалить';item.append(remove)
  })
  if(key==='history'&&entries.length) row('Очистить историю',()=>{closed=[];prefs.history=[];save();collection(key)})
  if(key==='links'&&entries.length<6)row('Добавить сайт',addLink,'new')
}
function settings(){
  panel('Настройки')
  if(window.Android){
    if(!androidPrivate)row('Безопасность',securityPanel,'lock')
    row('Загрузки и PDF',filePanel,'downloads')
    row('Панель и жесты',toolbarPanel,'settings')
  }
  preference('Адресная строка внизу','bottom')
  preference('Ночная тема','night')
  if(!androidPrivate)preference('Восстанавливать вкладки','restore')
  preference('Экономия памяти','saver')
  list.append(el('small','Экономия памяти выгружает неактивные вкладки через 15 минут. Несохранённые данные исчезнут.','hint'))
  row('Свои обои',wallpapers,'wall')
  for(const [text,key,options] of [['Поисковик','engine',Object.keys(engines)],['Оформление','theme',['Космос','Мята','Закат','Ночь','AMOLED']]]){
    const label=el('label',text,'entry'),s=el('select')
    options.forEach(x=>s.append(new Option(x,x)))
    s.setAttribute('aria-label',text)
    s.value=prefs[key]
    s.onchange=()=>{prefs[key]=s.value;save();home()}
    label.append(s);list.append(label)
  }
  row('Реклама и трекеры',protection,'shield')
  row('Быстрые ссылки',()=>collection('links'),'settings')
}

const shield = $('[data-action=shield]')
const onAppleMobile = mobile && !!window.webkit?.messageHandlers?.orbita
let filterStatus = onAppleMobile?'waiting':'ready'
function configure() {
  send('filter',0,'',{enabled:prefs.enabled,exceptions:prefs.exceptions})
}
function hostOfTab(){
  return active.url ? new URL(active.url).hostname.replace(/\.$/,'') : ''
}
function protectionState() {
  if(!prefs.enabled)return 'Отключена'
  if(prefs.exceptions.includes(hostOfTab()))return 'Отключена для сайта'
  if(filterStatus==='waiting')return 'Загрузка правил…'
  if(filterStatus==='failed')return 'Правила недоступны'
  return 'Включена'
}
function drawShield() {
  const status=protectionState(), enabled=status==='Включена'
  const n=active.blocked||0
  shield.classList.toggle('protected',enabled)
  shield.replaceChildren(icon(enabled?'shield':'unshield'))
  if(enabled && active.url && n)shield.append(el('small',n>99?'99+':String(n)))
  shield.title='Защита · '+status+(active.url&&!onAppleMobile?' · Заблокировано '+n:'')
  if($('#blocked'))$('#blocked').textContent=String(n)
  if($('#protectionStatus'))$('#protectionStatus').textContent=status
}
function switchRow(title,checked,change,disabled=false) {
  const label=el('label',null,'entry toggle')
  const box=el('input')
  box.type='checkbox'
  box.checked=checked
  box.disabled=disabled
  box.onchange=()=>{
    change(box.checked)
    save()
    configure()
    drawShield()
    protection()
  }
  label.append(el('span',title),box)
  list.append(label)
}
function protection() {
  panel('Реклама и трекеры')
  const host=hostOfTab(), box=el('div',null,'protectionInfo')
  const status=el('strong',protectionState())
  status.id='protectionStatus'
  box.append(icon('shield'),status,el('small',host||'Настройки браузера'))
  if(host&&!onAppleMobile){
    const value=el('b',String(active.blocked||0))
    value.id='blocked'
    const line=el('div','Заблокировано на странице')
    line.append(value)
    box.append(line)
  }
  list.append(box)
  switchRow('Блокировать рекламу и трекеры',prefs.enabled,v=>prefs.enabled=v)
  if(host){
    switchRow('Защита на этом сайте',prefs.enabled&&!prefs.exceptions.includes(host),v=>{
      prefs.exceptions=prefs.exceptions.filter(h=>h!==host)
      if(!v)prefs.exceptions.push(host)
    },!prefs.enabled)
    if(window.Android && active.url.startsWith('https://')){
      const tab=active, origin=new URL(tab.url).origin
      if(!androidPrivate){
        for(const [permission,title] of [['fill','Автозаполнение на сайте'],['popup','Окна по нажатию на сайте']]){
          const available=permission!=='fill'||Android.canFill?.()!==false
          nativeToggle(title,available&&Android.permits?.(permission,origin)!==false,allow=>{
            send('sitePolicy',tab.id,origin,{permission,allow})
          })
          if(!available)list.lastChild.querySelector('input').disabled=true
        }
        list.append(el('small','Эти два разрешения сохраняются для сайта. Отключение окон может помешать входу через Google.','hint'))
      }
      switchRow('Сторонние cookie для входа',tab.cookieOrigin===origin,allow=>{
        tab.cookieOrigin=allow?origin:''
        send('cookies',tab.id,origin,{allow})
      })
      list.append(el('p','Только для этого сайта в этой вкладке до перехода на другой сайт или закрытия вкладки. Сторонние cookie могут использоваться для отслеживания.','hint'))
    }
    list.append(el('p','Обновите страницу, чтобы применить изменения к уже загруженным элементам.','hint'))
    list.append(button('Обновить страницу',()=>{dlg.close();send('reload')},'reload'))
  }
  if(prefs.exceptions.length){
    row('Исключения ('+prefs.exceptions.length+')',exceptionsPanel,'globe')
  }
  list.append(el('p','4 134 правила на устройстве · AdAway и дополнения Орбиты. Встроенная в видео реклама может остаться.','hint'))
}
function exceptionsPanel(){
  panel('Исключения')
  row('К настройкам защиты',protection,'back')
  for(const host of prefs.exceptions){
    const entry=el('div',null,'entry')
    const remove=button('',()=>{
      prefs.exceptions=prefs.exceptions.filter(h=>h!==host)
      save(); configure(); drawShield()
      if(prefs.exceptions.length)exceptionsPanel()
      else protection()
    },'close')
    remove.title='Удалить из исключений'
    entry.append(el('span',host),remove)
    list.append(entry)
  }
}

function action(key){
  switch(key){
    case 'new': newTab();break
    case 'tabs':tabPicker();break
    case 'split':tabPicker(true);break
    case 'downloads':filePanel();break
    case 'private':
      if(window.Android){dlg.close();send('private')}
      else newTab('',true)
      break
    case 'night':prefs.night=!prefs.night;save();home();dlg.close();sync();break
    case 'reopen':reopen();break
    case 'find':
      if(!active.url||active.error)return
      dlg.close();finder.hidden=false;sync();term.focus();term.select();break
    case 'close': closeTab(active);break
    case 'next':case 'previous': select(tabs[(tabs.indexOf(active)+(key==='next'?1:-1)+tabs.length)%tabs.length]);break
    case 'home':
      endFind();pair=[];send('close');Object.assign(active,{url:'',title:'',error:null,back:false,forward:false,loading:false,cookieOrigin:'',desktopMode:false})
      select(active);break
    case 'address': dlg.close();bar.focus();bar.select();sync();break
    case 'back':case 'forward':
      if(active[key]){dlg.close();active.error=null;send(key);sync()}break
    case 'retry':case 'reload':
      if(active.error)go(active.url)
      else if(active.url)send(active.loading?'stop':'reload')
      break
    case 'star':{
      if(!active.url)return
      const i=prefs.bookmarks.findIndex(x=>x[1]===active.url)
      if(i<0)prefs.bookmarks.unshift([active.title||active.url,active.url])
      else prefs.bookmarks.splice(i,1)
      notify(i<0?'Закладка добавлена':'Закладка удалена');save();draw();break
    }
    case 'bookmarks':case 'history':collection(key);break
    case 'settings':settings();break
    case 'shield':protection();break
    case 'menu':menuPanel();break
  }
}
for(const b of document.querySelectorAll('[data-action],[data-icon]')){
  b.prepend(icon(b.dataset.action||b.dataset.icon))
  if(b.dataset.action)b.onclick=()=>action(b.dataset.action)
}
$('#engine').onclick=()=>{
  panel('Поисковик')
  Object.keys(engines).forEach(key=>row(key,()=>{prefs.engine=key;save();home();dlg.close()},'search'))
}
$('.heading button').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}}
dlg.onclose=()=>{if(!dlg.open)sync()}
$('#bar').onsubmit=e=>{e.preventDefault();go(bar.value)}
$('#search').onsubmit=e=>{e.preventDefault();go($('#query').value)}
bar.onfocus=()=>bar.select()
bar.onblur=()=>bar.value=active.url
bar.onkeydown=e=>{if(e.key==='Escape')bar.blur()}
function clock(){
  const time=new Date()
  $('#time').textContent=time.toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'})
  $('#date').textContent=time.toLocaleDateString('ru',{weekday:'long',day:'numeric',month:'long'})
}
clock();setInterval(clock,10000)
configure()
home();if(!restore())newTab()
