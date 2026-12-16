/* ALHAYAT TRAVEL: شريط موافقة الكوكيز + تحميل التحليلات بعد الموافقة فقط */
(function(){
 var GA_ID='G-MNFGL38VG6'; /* ضع هنا معرّف Google Analytics 4 مثل G-XXXXXXXXXX. بدونه لا تُحمَّل أي تحليلات */
 var K='alh_consent',ls=function(){try{return window.localStorage}catch(e){return null}};
 function get(){var s=ls();try{return s&&s.getItem(K)}catch(e){return null}}
 function set(v){var s=ls();try{s&&s.setItem(K,v)}catch(e){}}
 function loadGA(){
  if(!GA_ID||window.__gaLoaded)return;window.__gaLoaded=1;
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GA_ID);document.head.appendChild(s);
  window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
  gtag('js',new Date());gtag('config',GA_ID,{anonymize_ip:true});
 }
 var lang=(document.documentElement.lang||'').slice(0,2);
 if(lang!=='ar'&&lang!=='en'&&lang!=='tr'){var sv='';try{sv=localStorage.getItem('alh_lang')}catch(e){}lang=sv==='ar'?'ar':'en'}
 var T={en:{t:'We use essential storage to run the site and, with your permission, analytics to improve it. Partner content you open (such as flight results) may use its own cookies.',a:'Accept analytics',r:'Essential only',p:'Cookie policy'},
        tr:{t:'Siteyi çalıştırmak için zorunlu depolama, izninizle de siteyi geliştirmek için analiz kullanırız. Açtığınız iş ortağı içerikleri (uçuş sonuçları gibi) kendi çerezlerini kullanabilir.',a:'Analize izin ver',r:'Yalnızca zorunlu',p:'Çerez politikası'},
        ar:{t:'نستخدم تخزينًا أساسيًا لتشغيل الموقع، ومع موافقتك أدوات تحليل لتحسينه. قد يستخدم محتوى الشركاء الذي تفتحه (مثل نتائج الرحلات) كوكيز خاصة به.',a:'قبول التحليلات',r:'الأساسي فقط',p:'سياسة الكوكيز'}}[lang];
 function show(){
  if(document.getElementById('alhCookie'))return;
  var b=document.createElement('div');b.id='alhCookie';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookies');b.dir=lang==='ar'?'rtl':'ltr';
  b.style.cssText='position:fixed;z-index:2147483000;inset-inline:.75rem;bottom:.75rem;max-width:44rem;margin-inline:auto;background:#0D1527;color:#e2e8f0;border:1px solid #334155;border-radius:1rem;padding:.9rem 1rem;box-shadow:0 20px 50px rgba(0,0,0,.6);font:600 13px/1.6 Cairo,system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:.6rem;align-items:center';
  var p=document.createElement('p');p.style.cssText='margin:0;flex:1 1 16rem;color:#cbd5e1;font-weight:500';p.textContent=T.t+' ';
  var a=document.createElement('a');a.href='/'+lang+'/cookies/';a.textContent=T.p;a.style.cssText='color:#38bdf8';p.appendChild(a);
  var w=document.createElement('div');w.style.cssText='display:flex;gap:.5rem;flex:0 0 auto';
  function btn(txt,primary,fn){var x=document.createElement('button');x.type='button';x.textContent=txt;x.style.cssText='cursor:pointer;border-radius:.7rem;padding:.5rem .9rem;font:800 13px Cairo,system-ui,sans-serif;border:1px solid '+(primary?'#0ea5e9':'#475569')+';background:'+(primary?'#0ea5e9':'transparent')+';color:'+(primary?'#020617':'#e2e8f0');x.onclick=fn;return x}
  w.appendChild(btn(T.r,false,function(){set('essential');b.remove()}));
  w.appendChild(btn(T.a,true,function(){set('all');b.remove();loadGA()}));
  b.appendChild(p);b.appendChild(w);document.body.appendChild(b);
 }
 window.alhOpenConsent=show;
 var v=get();
 if(v==='all')loadGA();else if(!v){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show()}
})();
