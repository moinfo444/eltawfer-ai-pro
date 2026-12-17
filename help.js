(()=>{const P='user-guide.pdf';
const css=document.createElement('style');css.textContent=`#hb{position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:998;background:#9675F5;color:#fff;border:0;border-radius:30px;padding:12px 18px;font:700 15px Tajawal,sans-serif;cursor:pointer}
#hd{width:min(900px,95vw);height:90vh;padding:0;border:0;border-radius:14px;background:#25213F;color:#fff}#hd[open]{display:flex;flex-direction:column}
#hd nav{display:flex;gap:10px;flex-wrap:wrap;padding:10px}#hd nav>*{background:#39C6B5;color:#000;border:0;border-radius:8px;padding:8px 14px;text-decoration:none;font:700 14px Tajawal,sans-serif;cursor:pointer}#hd iframe{flex:1;border:0;background:#fff}`;
document.head.append(css);
const b=document.createElement('button');b.id='hb';b.type='button';b.textContent='📘 دليل الاستخدام';
const d=document.createElement('dialog');d.id='hd';d.dir='rtl';
d.innerHTML=`<nav><a href="${P}" target="_blank" rel="noopener">فتح في صفحة جديدة</a><a href="${P}" download>تحميل الدليل</a><button type="button">إغلاق ✕</button></nav><iframe title="دليل الاستخدام"></iframe>`;
document.body.append(b,d);
b.onclick=()=>{d.querySelector('iframe').src=P;d.showModal()};d.querySelector('button').onclick=()=>d.close();})();
