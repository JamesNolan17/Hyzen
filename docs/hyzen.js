'use strict';
const copy={
 'zh-Hans':{
 auto:'跟随系统',why:'为什么做 Hyzen',status:'开发预览',
 lead:'我只想把',end:'调成红色。',
 sub:'其他键照旧，前灯继续跑。在洛斐的网页驱动里没找到这个组合，于是我给自己的 HYZEN67 写了个 Mac 菜单栏应用。',
 themes:['冰蓝竞速','全键彩虹','樱花列车','熔岩落日'],red:'WASD 常红',base:'键区底色',frontOn:'前灯流星',pause:'暂停前灯',play:'播放前灯',normal:'WASD 跟随底色',
 note:'灯光为网页模拟，不会连接键盘。',
 whyWeb:'换个灯，还得专门开 Chrome？',
 web:'洛斐 HUB 通过 WebHID 连接键盘。平时用 Safari 的话，想调个灯，还得换到支持 WebHID 的浏览器，再打开驱动网页。',
 menu:'现在点菜单栏的 H 就能打开收藏的方案。想把方向键也改成红色，选中它们，加入 WASD 那一组，起个名字存下来就行。断网也能用。',
 compare:'对比「变换」和「全键彩虹」 ↑',cycle:'原厂变换',rainbow:'全键彩虹',back:'返回配色',together:'按键一起换色，一次只有一种颜色。',fixed:'从左到右排成彩虹，每个键的颜色固定。',motionOff:'减少动态效果已开启，显示静帧。',motionToggle:'播放或暂停灯效',
 whyFront:'四个键红了，前灯却停了。',
 four:'第一次自己给按键上色时，Mac 接管了灯光，桌上的那道流星就不动了。后来我们在 V132 固件里找到了原厂界面没列出的逐键常亮模式。',
 front:'改色时发一次配色，约两秒后前灯就能接着跑。逐键设色还有个好处。想要一排静止的彩虹，就不用凑合着看整把键盘一起变色了。',
 whyBlack:'怎么一开机，又只剩前灯了？',
 power:'实测时，接收器还插着，前灯也亮着。读回来的 67 个键，颜色全对。低头一看，键区却是黑的。原来断电后，临时写进去的灯色得再发一遍。',
 restore:'让 Hyzen 留在菜单栏。它检测到键盘重新上线或从 USB 切到 2.4G 后，会等你停下打字，核对配置，再把上次的配色发回去。补色只写临时灯色。',
 guide:'想在自己的键盘上试试？',release:'我们还在测试第一个公开版本。准备好后，Mac 安装包会放在 GitHub Releases。',link:'查看发布页 ↗',
 connect:'支持哪款键盘？',usb:'目前在银色 HYZEN67 多模版、V132 固件上验证。Mac 需要 macOS 14 或更高版本。USB 有线和 2.4G 接收器都能调灯，蓝牙只支持打字。接收器本身也可以调色。',
 hub:'还需要用洛斐 HUB 吗？',factory:'改键、录宏和设置磁轴触发行程，仍请用洛斐 HUB。Hyzen 可以切换整盘机械轴和磁轴模式。调灯时请先关掉其他驱动，以免同时写入。',
 privacy:'为什么会提示允许输入监控？',permissions:'macOS 可能要求这项权限才能访问键盘的控制接口。Hyzen 不记录你输入的内容。如有提示，在「系统设置 → 隐私与安全性 → 输入监控」中允许 Hyzen，按系统提示重新打开应用。',
 apply:'所有动画都能和前灯一起跑吗？',save:'逐键常亮可以搭配键盘自带的前灯动画。Mac 连续播放自编逐键动画时，前灯会暂停。前灯按整条设置，暂不支持随意指定每颗灯珠的颜色。',
 legal:'Hyzen 是独立开发的第三方应用，与洛斐无隶属关系。',credit:'银色版产品图来自洛斐官网 ↗'},
 'zh-Hant':{
 auto:'跟隨系統',why:'為什麼做 Hyzen',status:'開發預覽',
 lead:'我只想把',end:'調成紅色。',
 sub:'其他鍵維持原色，前燈繼續跑。在洛斐的網頁驅動程式裡找不到這個組合，於是我替自己的 HYZEN67 寫了個 Mac 選單列 App。',
 themes:['冰藍競速','全鍵彩虹','櫻花列車','熔岩落日'],red:'WASD 常紅',base:'按鍵底色',frontOn:'前燈流星',pause:'暫停前燈',play:'播放前燈',normal:'WASD 跟隨底色',
 note:'燈光為網頁模擬，不會連線至鍵盤。',
 whyWeb:'換個燈，還得特地開 Chrome？',
 web:'洛斐 HUB 透過 WebHID 連接鍵盤。平常用 Safari 的話，想調個燈，還得換到支援 WebHID 的瀏覽器，再開啟驅動程式網頁。',
 menu:'現在點選選單列的 H 就能開啟收藏的方案。想把方向鍵也改成紅色，選取後加入 WASD 那一組，取個名字儲存就好。離線也能用。',
 compare:'比較「變換」與「全鍵彩虹」 ↑',cycle:'原廠變換',rainbow:'全鍵彩虹',back:'返回配色',together:'按鍵一起換色，一次只有一種顏色。',fixed:'從左到右排成彩虹，每個鍵的顏色固定。',motionOff:'已開啟減少動態效果，顯示靜態畫面。',motionToggle:'播放或暫停燈效',
 whyFront:'四個鍵紅了，前燈卻停了。',
 four:'第一次自己替按鍵上色時，Mac 接手控制燈光，桌上的那道流星就不動了。後來我們在 V132 韌體裡找到原廠介面沒列出的逐鍵恆亮模式。',
 front:'改色時傳一次配色，約兩秒後前燈就會繼續跑。逐鍵設定顏色還有個好處。想要一排靜止的彩虹，就不用看整把鍵盤一起變色了。',
 whyBlack:'怎麼一開機，又只剩前燈了？',
 power:'實測時，接收器還插著，前燈也亮著。讀回來的 67 個鍵，顏色全對。低頭一看，按鍵卻全暗了。原來斷電後，暫時寫入的燈色得再傳一次。',
 restore:'讓 Hyzen 留在選單列。偵測到鍵盤重新連線，或從 USB 切換到 2.4G 後，Hyzen 會等你停下打字，核對設定，再把上次的配色傳回去。補色只會暫時寫入燈色。',
 guide:'想用自己的鍵盤試試？',release:'我們還在測試第一個公開版本。準備好後，Mac 安裝檔會放在 GitHub Releases。',link:'查看發行頁 ↗',
 connect:'支援哪款鍵盤？',usb:'目前已在銀色 HYZEN67 多模版、V132 韌體上驗證。需要 macOS 14 或以上版本。USB 有線和 2.4G 接收器都能調燈，藍牙僅支援打字。接收器本身也可以調色。',
 hub:'還需要使用洛斐 HUB 嗎？',factory:'重新指定按鍵、錄製巨集和設定磁軸觸發行程，仍請使用洛斐 HUB。Hyzen 可以切換整把鍵盤的機械軸與磁軸模式。調燈時請先關閉其他驅動程式，以免同時寫入。',
 privacy:'為什麼會提示允許輸入監控？',permissions:'macOS 可能需要這項權限才能存取鍵盤控制介面。Hyzen 不會記錄你輸入的內容。如有提示，請在「系統設定 → 隱私權與安全性 → 輸入監控」中允許 Hyzen，依系統提示重新開啟 App。',
 apply:'所有動畫都能和前燈一起跑嗎？',save:'逐鍵恆亮可以搭配鍵盤內建的前燈動畫。Mac 連續播放自訂逐鍵動畫時，前燈會暫停。前燈以整條為單位設定，目前無法任意指定每顆燈珠的顏色。',
 legal:'Hyzen 是獨立開發的第三方 App，與洛斐無隸屬關係。',credit:'銀色版產品圖來自洛斐官網 ↗'},
 en:{
 auto:'System',why:'Why Hyzen?',status:'In development',
 lead:'I just wanted ',end:' in red.',
 sub:'Keep the other keys as they were and the front light moving. I couldn’t find that combination in Lofree’s web driver, so I built a Mac menu bar app for my HYZEN67.',
 themes:['Ice Racer','Rainbow','Sakura Express','Lava Sunset'],red:'Keep WASD red',base:'Key colors',frontOn:'Meteor front light',pause:'Pause front light',play:'Play front light',normal:'WASD follows theme',
 note:'Simulated lighting. This page never connects to your keyboard.',
 whyWeb:'Open Chrome just to change a color?',
 web:'Lofree HUB uses WebHID to talk to the keyboard. In Safari, that meant switching browsers and opening the driver page just to adjust the lights.',
 menu:'Now I click the H in the menu bar to open a favorite. Want red arrows too? Select them, add them to the same group as WASD and save the result under a new name. It works offline.',
 compare:'Compare Color Cycle and Rainbow ↑',cycle:'Factory Color Cycle',rainbow:'Rainbow',back:'Back to themes',together:'Every key changes at once. One color at a time.',fixed:'A rainbow across the board. Each key keeps its color.',motionOff:'Reduced motion is on. Showing a still frame.',motionToggle:'Play or pause lighting',
 whyFront:'The keys turned red, but the front light froze.',
 four:'The first time I set the keys from my Mac, the streak of light on my desk stopped moving. Then we found a static per-key mode in firmware V132 that the factory interface didn’t expose.',
 front:'Hyzen sends the colors once. About two seconds later, the front light resumes on its own. Setting each key independently also gives you a fixed rainbow, where the factory Color Cycle changes all the keys together.',
 whyBlack:'Why was only the front light on?',
 power:'After a power cycle, the receiver was still plugged in and the front light was on. All 67 keys reported the right colors. I looked down. Every key was dark. The temporary colors needed to be sent again.',
 restore:'Leave Hyzen in the menu bar. When it sees the keyboard reconnect or switch from USB to 2.4 GHz, it waits for a pause in typing, checks the profile and sends your last colors again. Restoring colors only updates temporary memory.',
 guide:'Want to try it?',release:'We’re testing the first public build. When it’s ready, the Mac installer will be on GitHub Releases.',link:'View releases ↗',
 connect:'Which keyboards work?',usb:'Tested with the silver, multi-mode HYZEN67 on V132 firmware and macOS 14 or later. Lighting works over USB or the 2.4 GHz receiver, which has its own lighting controls. Bluetooth supports typing only.',
 hub:'Do I still need Lofree HUB?',factory:'Keep HUB for remapping keys, recording macros and tuning magnetic actuation. Hyzen can switch the whole keyboard between mechanical and magnetic modes. Close the other driver before making changes.',
 privacy:'Why does macOS ask for Input Monitoring?',permissions:'macOS may require this permission to access the keyboard’s control interface. Hyzen does not record what you type. If prompted, allow Hyzen under System Settings → Privacy & Security → Input Monitoring and reopen it as directed.',
 apply:'Can the front light run with every animation?',save:'Static per-key colors work with the built-in front animations. Streaming a custom animation from your Mac pauses the front light. The strip is controlled as a whole, without individual LED editing.',
 legal:'Independent app. Not affiliated with or endorsed by Lofree.',credit:'Silver keyboard photos by Lofree ↗'}
};
const $=id=>document.getElementById(id);
const rows=[
 'Esc 1 2 3 4 5 6 7 8 9 0 - = ⌫ Del',
 'Tab Q W E R T Y U I O P [ ] ＼ Ins',
 'Caps A S D F G H J K L ; ’ Enter PgUp',
 'Shift Z X C V B N M , . / Shift ↑ PgDn',
 'Ctrl Win Alt Space Alt Fn _ ← ↓ →'
];
// Edges measured on Lofree’s top view, in thousandths of the original square.
const seams=[
 [143,188.5,232.5,277.5,322.5,367,412,456.5,501.5,545.5,590.5,635.5,679.5,724.5,814,859],
 [143,211,255.5,300,345,389.5,434,479,523,568,613,657.5,702,747,813.5,859],
 [143,221.5,266.5,311,355.5,400,445.5,489.5,534.5,579.5,624,669,713.5,813.5,859],
 [143,244.5,289,333.5,378.5,422.5,467,512.5,557,601.5,646.5,691.5,769,813.5,859],
 [143,199,255,311,591,646.5,702,724,769.5,813.5,859]
];
const edges=[409,454,499,543.5,588,633],caps=[];
function svg(parent,name,attrs){
 const el=document.createElementNS('http://www.w3.org/2000/svg',name);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 parent.append(el);return el;
}
rows.forEach((line,r)=>line.split(' ').forEach((key,c)=>{
 if(key==='_')return;
 const left=seams[r][c],right=seams[r][c+1],x=(left+right)/2,y=edges[r+1]-10;
 const g=svg($('caps'),'g',{'data-key':key});
 const halo=$('halo').cloneNode(true);
 halo.id='lamp'+caps.length;
 $('halo').parentNode.append(halo);
 svg(g,'ellipse',{cx:x,cy:y-3,rx:22,ry:20,fill:'url(#'+halo.id+')'});
 const core=svg(g,'rect',{x:x-8,y:y-3,width:16,height:6,rx:3});
 caps.push({key,halo,core,x:(left-143)/716});
}));
function missing(img){
 if(img.id!=='top'){img.parentElement.hidden=true;return}
 if(!$('fallback').hasAttribute('data-ready')){
   rows.forEach((line,r)=>line.split(' ').forEach((key,c)=>{
    if(key==='_')return;
    const left=seams[r][c],right=seams[r][c+1];
    svg($('fallback'),'rect',{x:left+1,y:edges[r]+1,width:right-left-2,height:42,rx:4,fill:'#e3e5ec'});
    svg($('fallback'),'text',{x:(left+right)/2,y:edges[r]+15,'font-size':10,'text-anchor':'middle'}).textContent=key;
   }));
   $('fallback').setAttribute('data-ready','true');
 }
 $('fallback').setAttribute('visibility','visible');
 img.hidden=true;
}
document.querySelectorAll('img').forEach(img=>{
 img.addEventListener('error',()=>missing(img));
 if(img.complete&&!img.naturalWidth)missing(img)
});
const palettes=[
 ['1845cc','3979ff','13cffa'],
 ['ff0000','ff4200','ffb600','fff300','b7ff26','00ff00','00ffb0','00dcff','0034ff','3900ff','c900ff','ff006b'],
 ['ff3986','f998ee','ffbe94'],['ffbd26','ff4812','ff1452','7322ff']
];
function shade(n,t){
 const colors=palettes[n];
 const stops=n===1?[0,56,112,154,192,280,392,448,560,616,728,824].map(x=>x/884):colors.map((_,i)=>i/(colors.length-1));
 const hi=stops.findIndex(v=>v>=t);
 if(hi<1)return '#'+colors[hi===0?0:colors.length-1];
 const ratio=(t-stops[hi-1])/(stops[hi]-stops[hi-1]);
 const value=(i,p)=>parseInt(colors[i].slice(p,p+2),16);
 return '#'+[0,2,4].map(p=>Math.round((1-ratio)*value(hi-1,p)+ratio*value(hi,p)).toString(16).padStart(2,'0')).join('');
}
let selected=0,pinned=true,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
let strings=copy.en,comparison='';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
$('front').classList.add('meteor');
for(const rect of $('front').children){
 rect.setAttribute('x','130');rect.setAttribute('width','245');rect.setAttribute('fill','url(#trail)');
}
function paint(n){
 selected=n;
 for(const {key,x,halo,core} of caps){
  const color=comparison==='cycle'?'#ff2727':comparison==='rainbow'?shade(1,x):pinned&&['W','A','S','D'].includes(key)?'#ff0000':shade(n,x);
  for(const stop of halo.children)stop.setAttribute('stop-color',color);
  core.setAttribute('fill',color);
 }
 const accent=comparison?'#b7ff26':['#ff0000','#b7ff26','#ff5799','#ff4318'][n];
 for(const stop of $('trail').children)stop.setAttribute('stop-color',accent);
 $('front').classList.toggle('stopped',paused);
 $('comparison').hidden=!comparison;
 $('preview').classList.toggle('comparing',!!comparison);
 $('cycle').setAttribute('aria-pressed',String(comparison==='cycle'));
 $('rainbow').setAttribute('aria-pressed',String(comparison==='rainbow'));
 $('caps').classList.toggle('cycling',comparison==='cycle');
 $('caps').classList.toggle('stopped',paused);
 $('play').classList.toggle('paused',paused);
 $('play').title=comparison?strings.motionToggle:paused?strings.play:strings.pause;
 $('play').setAttribute('aria-label',$('play').title);
 $('pin').setAttribute('aria-checked',String(pinned));
 [...$('themes').children].forEach((button,i)=>button.setAttribute('aria-pressed',String(n===i)));
 $('lighting').textContent=comparison==='cycle'?strings.together+(reduced.matches&&paused?' '+strings.motionOff:''):comparison==='rainbow'?strings.fixed:[strings.themes[n],pinned?strings.red:strings.normal,strings.frontOn].join(' · ');
}
$('compare').onclick=()=>{
 comparison='cycle';paint(selected);
 $('preview').scrollIntoView({block:'center'});
 $('cycle').focus({preventScroll:true});
};
$('cycle').onclick=()=>{comparison='cycle';paint(selected)};
$('rainbow').onclick=()=>{comparison='rainbow';paint(selected)};
$('back').onclick=()=>{comparison='';paint(selected);$('themes').children[selected].focus({preventScroll:true})};
reduced.addEventListener('change',()=>{paused=reduced.matches;paint(selected)});
$('play').onclick=()=>{paused=!paused;paint(selected)};
$('pin').onclick=()=>{pinned=!pinned;paint(selected)};
function language(tag){
 if(!/^zh(-|$)/i.test(tag))return 'en';
 return !/-Hans/i.test(tag)&&/-(Hant|TW|HK|MO)(-|$)/i.test(tag)?'zh-Hant':'zh-Hans';
}
function render(){
 const choice=$('language').value;
 const lang=choice==='auto'?language(navigator.language):choice;
 document.documentElement.lang=lang;
 strings=copy[lang];
 $('language').options[0].textContent=strings.auto;
 document.querySelectorAll('[data-t]').forEach(el=>{el.textContent=strings[el.dataset.t]});
 $('themes').setAttribute('aria-label',strings.base);
 $('themes').replaceChildren(...strings.themes.map((title,i)=>{
  const btn=document.createElement('button');btn.textContent=title;btn.onclick=()=>paint(i);return btn;
 }));
 paint(selected);
}
try{const saved=localStorage.getItem('hyzen-language');if(saved==='auto'||Object.hasOwn(copy,saved))$('language').value=saved}catch{}
$('language').onchange=()=>{render();try{localStorage.setItem('hyzen-language',$('language').value)}catch{}};
window.addEventListener('languagechange',render);render();
