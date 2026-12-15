'use strict';
const copy={
 en:{
 auto:'System',title:['67 keys. ','Your colors.'],sub:'Design a look for your keys, front light and receiver from the Mac menu bar.',
 try:'Pick a theme to preview it',themes:['Rainbow','Sakura Express','Ice Racer','Lava Sunset'],
 note:'Illustration only. This page never connects to your keyboard.',
 status:'In development',release:'No installer yet. The first Mac build will appear on GitHub Releases.',link:'View releases ↗',
 guide:'Before you install',connect:'Which keyboards work?',usb:'Designed for HYZEN67 with V132 firmware on macOS 14 or later. Connect by USB or switch the keyboard to 2.4 GHz with its receiver plugged in. Bluetooth supports typing only.',
 privacy:'Why Input Monitoring?',permissions:'macOS may request Input Monitoring so Hyzen can access the keyboard’s control interface. Hyzen does not record what you type. If prompted, allow Hyzen under System Settings → Privacy & Security → Input Monitoring, then reopen the app.',
 apply:'Does previewing a theme change the keyboard?',save:'Opening a theme previews it on screen. Click Apply to Keyboard to use it. Some lighting modes and accessory settings are saved to the device. Keep it connected while saving.',
 legal:'Independent project. Not affiliated with or endorsed by Lofree.'},
 'zh-Hans':{
 auto:'跟随系统',title:['67 个键，','你的配色。'],sub:'从 Mac 菜单栏，为按键、前灯和接收器搭配灯光。',
 try:'选一个主题，看看效果',themes:['全键彩虹','樱花列车','冰蓝竞速','熔岩落日'],note:'网页仅模拟灯光效果，不会连接你的键盘。',
 status:'开发预览',release:'安装包尚未发布。首个 Mac 版本将在 GitHub Releases 提供。',link:'查看发布页 ↗',
 guide:'使用前须知',connect:'支持哪些键盘和连接方式？',usb:'适用于 HYZEN67（V132）及 macOS 14 或更高版本。用 USB 线连接，或插入接收器并将键盘切至 2.4G。蓝牙仅支持打字。',
 privacy:'为什么需要输入监控？',permissions:'macOS 可能要求授权，Hyzen 才能访问键盘控制接口。Hyzen 不记录打字内容。如有提示，在「系统设置 → 隐私与安全性 → 输入监控」中允许 Hyzen，再重新打开应用。',
 apply:'点开主题会改变键盘灯光吗？',save:'点开主题时只在屏幕上预览。点「应用到键盘」才会切换。部分灯效和配件设置会保存到设备，保存期间请保持连接。',
 legal:'独立开发的第三方项目，与 Lofree 无隶属或背书关系。'},
 'zh-Hant':{
 auto:'跟隨系統',title:['67 個鍵，','你的配色。'],sub:'從 Mac 選單列，為按鍵、前燈和接收器搭配燈光。',
 try:'選個主題，看看效果',themes:['全鍵彩虹','櫻花列車','冰藍競速','熔岩落日'],note:'網頁僅模擬燈光效果，不會連線至你的鍵盤。',
 status:'開發預覽',release:'尚未提供安裝檔。首個 Mac 版本將於 GitHub Releases 發行。',link:'查看發行頁 ↗',
 guide:'使用前須知',connect:'支援哪些鍵盤與連線方式？',usb:'適用於 HYZEN67（V132）及 macOS 14 或以上版本。透過 USB 線連接，或插入接收器並將鍵盤切換至 2.4G。藍牙僅支援打字。',
 privacy:'為什麼需要輸入監控？',permissions:'macOS 可能要求授權，Hyzen 才能存取鍵盤控制介面。Hyzen 不會記錄打字內容。如有提示，請在「系統設定 → 隱私權與安全性 → 輸入監控」中允許 Hyzen，再重新開啟 App。',
 apply:'點開主題會改變鍵盤燈光嗎？',save:'點開主題時只在螢幕上預覽。按下「套用到鍵盤」才會切換。部分燈效與配件設定會儲存至裝置，儲存期間請保持連線。',
 legal:'獨立開發的第三方專案，與 Lofree 無隸屬或背書關係。'}
};
const $=id=>document.getElementById(id);
const rows=[
 'Esc 1 2 3 4 5 6 7 8 9 0 - = ⌫:2 Del',
 'Tab:1.5 Q W E R T Y U I O P [ ] ＼:1.5 Ins',
 'Caps:1.75 A S D F G H J K L ; ’ Enter:2.25 PgUp',
 'Shift:2.18 Z X C V B N M , . / Shift:1.82 ↑ PgDn',
 'Ctrl:1.25 Win:1.25 Alt:1.25 Space:6.5 Alt:1.15 Fn:1.15 _:0.45 ← ↓ →'
];
const caps=[];
function svg(parent,name,attrs){
 const el=document.createElementNS('http://www.w3.org/2000/svg',name);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 parent.append(el);return el;
}
for(const [i,row] of rows.entries()){
 const keys=row.split(' ').map(k=>k.split(':'));
 const unit=884/keys.reduce((t,[k,w])=>t+Number(w||1),0);
 let x=43;
 for(const [k,w] of keys){
  const width=unit*Number(w||1)-4;
  if(k!=='_'){
   const g=svg($('caps'),'g',{transform:'translate('+(x+2)+' '+(60+51*i)+')'});
   svg(g,'rect',{width,height:48,rx:5,fill:'url(#cap)'});
   const face=svg(g,'rect',{x:3,y:2,width:width-6,height:41,rx:4,fill:'#dfe4ea',stroke:'#ffffff', 'stroke-opacity':.7});
   const light=$('light').cloneNode(true);
   light.id='key'+caps.length;
   $('light').parentNode.append(light);
   svg(g,'ellipse',{cx:width/2,cy:32,rx:Math.min(27,width/2),ry:16,fill:'url(#'+light.id+')'});
   const core=svg(g,'rect',{x:width/2-8,y:32,width:16,height:4,rx:2});
   svg(g,'text',{x:width/2,y:17,'text-anchor':'middle','font-size':k.length>2?11:13,'font-weight':550,fill:'#262937'}).textContent=k==='Space'?'':k;
   caps.push({k,t:(x-43)/828,light,core,face});
  }
  x+=width+4;
 }
}
const palettes=[['ff0000','ff6200','fff300','b7ff26','00ff00','00ffb0','00dcff','0034ff','3900ff','c900ff','ff006b'],['ff3986','f998ee','ffbe94'],['1845cc','3979ff','13cffa'],['ffbd26','ff4812','ff1452','7322ff']];
function shade(colors,t){
 const z=Math.min(1,t)*(colors.length-1),a=Math.floor(z),b=Math.ceil(z);
 const val=(i,p)=>parseInt(colors[i].slice(p,p+2),16);
 return 'rgb('+[0,2,4].map(p=>Math.round((1-z+a)*val(a,p)+(z-a)*val(b,p))).join(',')+')';
}
let selected=0;
function paint(n){
 selected=n;
 for(const {k,t,light,core,face} of caps){
  const c=n===2&&['W','A','S','D'].includes(k)?'#ff0000':shade(palettes[n],t);
  for(const stop of light.children)stop.setAttribute('stop-color',c);core.setAttribute('fill',c);face.setAttribute('stroke-opacity','.26');face.setAttribute('stroke',c);
 }
 $('front').setAttribute('fill',['#b7ff26','#ff5799','#ff0000','#ff4318'][n]);
 [...$('themes').children].forEach((button,i)=>button.setAttribute('aria-pressed',String(n===i)));
}
function language(tag){
 if(!/^zh(-|$)/i.test(tag))return 'en';
 return !/-Hans/i.test(tag)&&/-(Hant|TW|HK|MO)(-|$)/i.test(tag)?'zh-Hant':'zh-Hans';
}
function render(){
 const choice=$('language').value;
 const lang=choice==='auto'?language(navigator.language):choice;
 document.documentElement.lang=lang;
 const messages=copy[lang];
 $('language').options[0].textContent=messages.auto;
 document.querySelectorAll('[data-t]').forEach(el=>{
  const value=messages[el.dataset.t];
  if(Array.isArray(value)){const accent=document.createElement('em');accent.textContent=value[1];el.replaceChildren(value[0],accent)}
  else el.textContent=value;
 });
 $('themes').replaceChildren(...messages.themes.map((title,i)=>{
  const btn=document.createElement('button');btn.textContent=title;btn.onclick=()=>paint(i);return btn;
 }));
 paint(selected);
}
try{const saved=localStorage.getItem('hyzen-language');if(saved==='auto'||Object.hasOwn(copy,saved))$('language').value=saved}catch{}
$('language').onchange=()=>{render();try{localStorage.setItem('hyzen-language',$('language').value)}catch{}};
window.addEventListener('languagechange',render);render();
