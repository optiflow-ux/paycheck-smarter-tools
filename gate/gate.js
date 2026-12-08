/* Paycheck Smarter: adapts the MailerLite landing to ?kw=. "split" is the page as built. */
(function(){
var K={"split": {"name": "Couple's Paycheck Split", "links": [["Open the calculator", "https://optiflow-ux.github.io/paycheck-smarter-tools/fair-share/"], ["Get the printable page", "https://drive.google.com/file/d/1E8sNMt42FBPPaCMR5FZMnPDi_iBBt9AQ/view?usp=sharing"]]}, "safe": {"name": "Safe To Spend page", "eyebrow": "Free Safe To Spend page", "h1": "Know what you can<br><em>spend today.</em>", "sub": "Your balance, minus what still has to leave, divided by the days to payday. Plus an emergency fund ladder.", "button": "Send me the free page", "links": [["Open the Safe To Spend page", "https://optiflow-ux.github.io/paycheck-smarter-tools/safe-to-spend/"]]}, "dates": {"name": "Due Date Mover", "eyebrow": "Free Due Date Mover + goal tracker", "h1": "Move the bill that<br><em>lands on the worst day.</em>", "sub": "Map your bills on the month, get the words for the call, and give every paycheck a box toward your goal.", "button": "Send me the free tool", "links": [["Open the Due Date Mover", "https://optiflow-ux.github.io/paycheck-smarter-tools/due-date-mover/"]]}, "tally": {"name": "Small Stuff Tally", "eyebrow": "Free Small Stuff Tally", "h1": "Keep the coffee.<br><em>Just count it.</em>", "sub": "Set one ceiling for the week, tap a mark for every small buy and see what is left.", "button": "Send me the free tally", "links": [["Open the Small Stuff Tally", "https://optiflow-ux.github.io/paycheck-smarter-tools/small-stuff-tally/"]]}, "audit": {"name": "Ten Minute Bill Audit", "eyebrow": "Free Ten Minute Bill Audit", "h1": "Two bills.<br><em>One short call each.</em>", "sub": "The exact words for every call and the yearly amount you get back.", "button": "Send me the free audit", "links": [["Open the Bill Audit", "https://optiflow-ux.github.io/paycheck-smarter-tools/bill-audit/"]]}, "plan": {"name": "1-Page Payday Plan", "eyebrow": "Free printable, two pages", "h1": "Give every dollar<br><em>a job on payday.</em>", "sub": "Page one plans your next 7 days. Page two splits each paycheck in four, with your own numbers.", "button": "Send me the free plan", "links": [["Get the Payday Plan", "https://optiflow-ux.github.io/paycheck-smarter-tools/plan/The_1-Page_Payday_Plan.pdf"]]}, "gifts": {"name": "Gift Budget by Payday sheet", "eyebrow": "Free printable, two pages", "h1": "Make December<br><em>stop being a surprise.</em>", "sub": "One name, one amount and one payday per gift, plus a Christmas countdown.", "button": "Send me the free sheet", "links": [["Get the gift sheet", "https://optiflow-ux.github.io/paycheck-smarter-tools/gift-budget/The_Gift_Budget_by_Payday.pdf"]]}, "script": {"name": "money talk lines", "eyebrow": "Free: 3 lines for the money talk", "h1": "Start the money talk<br><em>without the fight.</em>", "sub": "Three opening lines you can say tonight.", "button": "Send me the lines", "links": [["Read the 3 lines", "https://optiflow-ux.github.io/paycheck-smarter-tools/money-talk/"]]}, "reset": {"name": "Paycheck Reset, days 1 and 2", "eyebrow": "Free: days 1 and 2 of the reset", "h1": "Reset your paycheck,<br><em>ten minutes a day.</em>", "sub": "Day 1: know where you stand. Day 2: put bills on their real dates.", "button": "Send me days 1 and 2", "links": [["Read days 1 and 2", "https://optiflow-ux.github.io/paycheck-smarter-tools/reset/"]]}};
var kw=(new URLSearchParams(location.search).get('kw')||'split').toLowerCase().replace(/[^a-z]/g,'');
/* The headline block starts hidden (see #ps-top style in the page): show it once it says the right thing. */
function show(){ var st=document.createElement('style'); st.textContent='#ps-top{opacity:1!important;animation:none!important}'; document.head.appendChild(st); }
var c=K[kw]; if(!c||kw==='split'){ show(); return; }
var css=document.createElement('style');
css.textContent='.ps-trust,.ps-stage,.ps-steps,.ps-cta,.ps h2{display:none!important}';
document.head.appendChild(css);
document.title=c.name+' | Paycheck Smarter';
function set(el,html){ if(el&&el.getAttribute('data-kw')!==kw){ el.innerHTML=html; el.setAttribute('data-kw',kw); } }
function run(){
  set(document.querySelector('.ps-eyebrow'),c.eyebrow);
  set(document.querySelector('.ps h1'),c.h1);
  set(document.querySelector('.ps-sub'),c.sub);
  document.querySelectorAll('.ml-subscribe-form p').forEach(function(p){
    if(/We use your email/.test(p.textContent)) set(p,'We use your email to open your free '+c.name+' and send a few short emails about your money. Your address is stored with our email provider, MailerLite. Unsubscribe any time with the link in every email.');
  });
  document.querySelectorAll('.ml-submit-wrapper *').forEach(function(e){
    if(!e.childElementCount && /Send me/.test(e.textContent)) set(e,c.button);
  });
  document.querySelectorAll('.ml-form-success').forEach(function(s){
    set(s,'<div style="text-align:center;font-family:system-ui,sans-serif;color:#2B1708"><p style="font-size:20px;font-weight:700;margin:0 0 16px">You\'re in!</p>'+c.links.map(function(l){return '<p style="margin:0 0 12px"><a href="'+l[1]+'" style="display:block;background:#F2A65A;color:#2B1708;text-decoration:none;font-weight:700;padding:18px;border-radius:999px">'+l[0]+'</a></p>';}).join('')+'<p style="font-size:14px;margin:8px 0 0">A few short emails will follow.</p></div>');
  });
}
run(); show(); new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});
})();
