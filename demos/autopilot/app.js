window.RZ={
 logo:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 2h2v7.2l5.1-5.1 1.4 1.4L14.4 10.6H22v2h-7.6l5.1 5.1-1.4 1.4L13 14.8V22h-2v-7.2l-5.1 5.1-1.4-1.4 5.1-5.1H2v-2h7.6L4.5 5.5l1.4-1.4L11 9.2z"/></svg>',
 nav:[['Dashboard','ads.html'],['Ads Planner','planner.html'],['Creatives','setup.html?step=4'],['Audiences','setup.html?step=3'],['Competitors','setup.html?step=2'],['Tracking','tracking.html'],['Integrations','integrations.html'],['Business Profile','profile.html'],['Billing','']]
};
RZ.shell=function(active,opts){opts=opts||{};var side='<aside class="side"><div class="logo"><span style="color:var(--p)">'+RZ.logo+'</span>Ryze</div><nav>'+RZ.nav.map(function(n){var tag=n[0]==='Ads Planner'?'<span class="tag">NEW</span>':(n[0]==='Tracking'?'<span class="tag">BETA</span>':'');return '<a href="'+(n[1]||'#')+'" class="'+(n[0]===active?'on':'')+'">'+n[0]+tag+'</a>'}).join('')+'</nav><div class="foot"><div>Ad account · 7,006</div><div class="acct"><span class="av"></span><div><b>BREW &amp; CO.</b>Active plan</div></div></div></aside>';document.body.insertAdjacentHTML('afterbegin','<div class="shell">'+side+'<main class="main" id="main"></main></div>');return document.getElementById('main')};
RZ.q=function(k,d){var v=new URLSearchParams(location.search).get(k);return v===null?d:v};
if(RZ.q('theme')==='dark')document.documentElement.classList.add('dark');
document.addEventListener('DOMContentLoaded',function(){if(RZ.q('theme')==='dark')document.body.classList.add('dark')});
