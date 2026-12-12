{
var VER='17';
document.head.insertAdjacentHTML('beforeend','<style>@media(min-width:900px){.cards{grid-template-columns:repeat(3,minmax(0,1fr))}}#qrfix{position:fixed;right:.8em;bottom:.8em;width:7em;background:#fff;padding:.35em .35em .2em;border-radius:.6em;text-align:center;z-index:5;color:#0b1d12;font:800 .95em/1.3 Rubik,sans-serif;letter-spacing:.12em;box-shadow:0 .3em 1em #0006}#qrfix svg{width:100%;height:auto;display:block}body.hasqr main{padding-right:8.6em}</style>');
var $=function(s){return document.querySelector(s)};
var app=$('#app'),ov=$('#ov');
var hb=document.createElement('button');hb.className='btn sm alt hb';hb.setAttribute('data-a','home');hb.textContent='← All games';hb.hidden=true;$('header .logo').insertAdjacentElement('afterend',hb);
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function rnd(a){return a[Math.random()*a.length|0]}
function nk(){return Math.random().toString(36).slice(2,8)}
var TEAMS=[['Holly','var(--c0)'],['Frost','var(--c1)'],['Tinsel','var(--c2)'],['Evergreen','var(--c3)']];
function tn(i){return TEAMS[i]?TEAMS[i][0]:''}
function tc(i){return TEAMS[i]?TEAMS[i][1]:'var(--line)'}

var ICON={
trivia:'<svg viewBox="0 0 64 64"><circle cx="32" cy="30" r="24" fill="var(--c0)"/><path d="M20 50l-4 10 14-7z" fill="var(--c0)"/><text x="32" y="43" text-anchor="middle" font-family="Lilita One,sans-serif" font-size="34" fill="#fff">?</text></svg>',
sketch:'<svg viewBox="0 0 64 64"><path d="M6 56c10-6 14 2 24-4s10-10 20-8" fill="none" stroke="var(--c1)" stroke-width="4" stroke-linecap="round"/><path d="M18 44l4-12 26-26 8 8-26 26z" fill="var(--c2)"/><path d="M18 44l4-12 8 8z" fill="#f4d9b0"/><path d="M48 6l8 8 3-3-8-8z" fill="var(--c0)"/></svg>',
duel:'<svg viewBox="0 0 64 64"><rect x="2" y="20" width="18" height="18" rx="3" fill="var(--c1)"/><rect x="23" y="20" width="18" height="18" rx="3" fill="var(--c2)"/><rect x="44" y="20" width="18" height="18" rx="3" fill="#ffffff33"/><rect x="2" y="42" width="18" height="18" rx="3" fill="var(--c1)"/><rect x="23" y="42" width="18" height="18" rx="3" fill="var(--c1)"/><rect x="44" y="42" width="18" height="18" rx="3" fill="var(--c1)"/></svg>',
name:'<svg viewBox="0 0 64 64"><rect x="4" y="12" width="56" height="42" rx="6" fill="var(--c0)"/><rect x="9" y="28" width="46" height="21" rx="2" fill="#fff8ef"/><rect x="14" y="17" width="36" height="6" rx="3" fill="#fff"/><path d="M16 42c4-8 7-8 9 0s5 8 8-1 6-8 8 0 4 4 7 1" fill="none" stroke="#10200f" stroke-width="3" stroke-linecap="round"/></svg>',
scram:'<svg viewBox="0 0 64 64"><rect x="3" y="8" width="26" height="26" rx="4" fill="var(--c1)" transform="rotate(-8 16 21)"/><rect x="35" y="14" width="26" height="26" rx="4" fill="var(--c2)" transform="rotate(9 48 27)"/><rect x="18" y="34" width="26" height="26" rx="4" fill="var(--c0)" transform="rotate(-4 31 47)"/><text x="16" y="29" text-anchor="middle" font-family="Lilita One,sans-serif" font-size="19" fill="#0b1d12">W</text><text x="48" y="35" text-anchor="middle" font-family="Lilita One,sans-serif" font-size="19" fill="#0b1d12">R</text><text x="31" y="55" text-anchor="middle" font-family="Lilita One,sans-serif" font-size="19" fill="#fff">O</text></svg>',
clue:'<svg viewBox="0 0 64 64"><path d="M6 10h52v34H26l-12 12V44H6z" fill="var(--c3)"/><circle cx="32" cy="27" r="11" fill="none" stroke="#0b1d12" stroke-width="4"/><path d="M24 35l16-16" stroke="#0b1d12" stroke-width="4"/></svg>'};
var GAMES=[
{k:'trivia',t:'Trivia Night',d:'Five questions, everyone for themselves. Most right answers: 2 points. Second place: 1 point.',m:'Play on phones'},
{k:'sketch',t:'Sketch Race',d:'Take turns drawing holiday things while everyone guesses on their phones. Right guess +1; fast drawers earn up to +2.',m:'Play on phones'},
{k:'duel',t:'Word Duel',d:'Teams take turns guessing one five-letter word on their phones. The team that solves it: 1 point each.',m:'Play on phones'},
{k:'clue',t:'Clue Rush',d:'Describe the word without the banned ones. Teammates type guesses; the other team buzzes. Most words: 1 point each.',m:'Play on phones'},
{k:'scram',t:'Scramble Showdown',d:'Teams race to unscramble 8 holiday words on their phones. First right answer scores for your team. Most words: 1 point each.',m:'Play on phones'},
{k:'name',t:'Name Game',d:'Eight holiday movie characters, 20 seconds each. Type their first name on your phone. Most right: 1 point.',m:'Play on phones'}];

var S={roster:[],teamCount:2,scores:[0,0,0,0],turn:0,pts:{},prized:[]};
try{var sv=JSON.parse(localStorage.getItem('crunch-games')||'{}');if(sv&&sv.roster)S.roster=sv.roster;if(sv&&sv.teamCount)S.teamCount=sv.teamCount;if(sv&&sv.pts)S.pts=sv.pts;if(sv&&sv.prized)S.prized=sv.prized}catch(e){}
function save(){try{localStorage.setItem('crunch-games',JSON.stringify({roster:S.roster,teamCount:S.teamCount,pts:S.pts,prized:S.prized}))}catch(e){}}
var PRIZE=5;
function shuffleTeams(){if(S.roster.length<2)return;shuffle(S.roster).forEach(function(p,i){p.t=i%S.teamCount});save()}
/* every player on team t gets n points; anyone reaching PRIZE gets a prize popup */
function award(t,n){
  if(t==null||t<0||t>=S.teamCount)return;S.scores[t]+=n;
  S.roster.forEach(function(p){if(p.t===t)awardP(p.n,n)});
}
/* one player gains (or loses) points; never below zero */
function awardP(name,n){
  if(!name)return;var b=S.pts[name]||0,a=Math.max(0,b+n);S.pts[name]=a;
  if(b<PRIZE&&a>=PRIZE&&S.prized.indexOf(name)<0){S.prized.push(name);prize(name)}
  save();
}
var recent=[],screen='home',G=null,isPhone=false;
function teamsArr(){var a=[];for(var i=0;i<S.teamCount;i++)a.push({i:i,name:TEAMS[i][0],col:TEAMS[i][1],members:S.roster.filter(function(p){return p.t===i})});return a}
function teamOf(n){for(var i=0;i<S.roster.length;i++)if(S.roster[i].n===n)return S.roster[i].t;return null}
function pickPlayer(t,quiet){
  var pool=S.roster.filter(function(p){return p.t===t});
  if(!pool.length)pool=S.roster.filter(function(p){return p.t==null});
  if(!pool.length)return null;
  var fresh=pool.filter(function(p){return recent.indexOf(p.n)<0});
  if(!fresh.length){recent=recent.filter(function(n){return !pool.some(function(p){return p.n===n})});fresh=pool}
  var p=rnd(fresh);recent.push(p.n);
  if(!quiet)spin(pool.map(function(x){return x.n}),p.n,t);
  return p.n;
}

/* ---------- rendering ---------- */
function go(s){screen=s;render(true)}
function render(auto){
  if(isPhone){renderPhone(true);return}
  var fa=document.activeElement,fk=null;
  if(fa&&app.contains(fa))fk=fa.id||((fa.getAttribute('data-a')||'')+'|'+(fa.getAttribute('data-v')||''));
  var V={home:vHome,players:vPlayers,trivia:vTrivia,tres:vResults,name:vName,nres:vNres,scram:vScram,sketch:vSketch,duel:vDuel,clue:vClue};
  app.innerHTML=(V[screen]||vHome)();
  $('#score').innerHTML=screen==='home'||screen==='sketch'||screen==='players'||screen==='trivia'||screen==='tres'||screen==='name'||screen==='nres'?'':vScore();
  hb.hidden=screen==='home';
  if(screen==='sketch')drawTV();
  var el=null;
  if(auto)el=app.querySelector('[data-auto]');
  if(!el&&fk){el=document.getElementById(fk);if(!el){var all=app.querySelectorAll('[data-a]');for(var i=0;i<all.length;i++)if((all[i].getAttribute('data-a')+'|'+(all[i].getAttribute('data-v')||''))===fk){el=all[i];break}}}
  if(!el)el=app.querySelector('[data-auto]')||app.querySelector('button,input');
  qrCorner();fit();
  if(ov.hidden&&el)el.focus({preventScroll:false});
  push();
}
/* scale text so each TV screen fills the display without scrolling */
function fit(){
  var b=document.body;b.style.fontSize='';app.className=screen==='home'?'home':'';
  if(isPhone||innerWidth<700)return;
  var f=parseFloat(getComputedStyle(b).fontSize),H=innerHeight,W=innerWidth;
  function need(){return app.offsetTop+app.scrollHeight}
  for(var i=0;i<5;i++){var r=H/need();if(Math.abs(r-1)<.02)break;f=Math.max(12,Math.min(48,f*Math.max(.6,Math.min(r,1.5))));b.style.fontSize=f+'px'}
  for(i=0;i<12&&(need()>H||document.documentElement.scrollWidth>W)&&f>12;i++){f=f*.96;b.style.fontSize=f+'px'}
}
var fitT;addEventListener('resize',function(){clearTimeout(fitT);fitT=setTimeout(function(){if(!isPhone)render()},200)});
function vScore(){var on=G&&G.turnTeam!=null?G.turnTeam:-1;return teamsArr().map(function(t){return '<div class="pod'+(t.i===on?' on':'')+'" style="--tc:'+t.col+'"><span>'+t.name+'</span><b>'+(S.scores[t.i]||0)+'</b></div>'}).join('')}
function vHome(){
  return '<div class="hero"><div class="marquee"><h1>Holiday game night, on the big screen</h1><p>New random teams every game. First to '+PRIZE+' points wins a prize! Everyone joins on their phone — scan the code. Use the remote to pick a game.</p></div>'+qrBox()+'</div>'+
  '<div class="cards">'+GAMES.map(function(g,i){return '<button class="card" data-a="start" data-v="'+g.k+'"'+(i===0?' data-auto':'')+'>'+ICON[g.k]+'<span class="ct">'+g.t+'</span><span class="cd">'+g.d+'</span><span class="cm">'+g.m+'</span></button>'}).join('')+'</div>'+
  '<div class="row"><button class="btn" data-a="go" data-v="players">Players &amp; teams ('+S.roster.length+')</button><button class="btn alt" data-a="phone">Use this device as a phone controller</button></div>'+vBoard();
}
function vBoard(){
  var ps=S.roster.slice().sort(function(a,b){return (S.pts[b.n]||0)-(S.pts[a.n]||0)||(a.n<b.n?-1:1)}),top=ps.length?(S.pts[ps[0].n]||0):0;
  if(!ps.length)return '<div class="lb"><h3>Leaderboard</h3><p class="dim">Add players under Players &amp; teams to start earning points.</p></div>';
  return '<div class="lb"><h3>Leaderboard <span class="dim">· first to '+PRIZE+' points wins a prize</span></h3><div class="lbr">'+ps.slice(0,12).map(function(p,i){var sc=S.pts[p.n]||0,won=S.prized.indexOf(p.n)>=0,lead=sc>0&&sc===top;
    return '<div class="lbt'+(lead?' lead':'')+'" style="--tc:'+(won||lead?'var(--c2)':'var(--dim)')+'"><span class="lbn">'+(i+1)+'</span><div><b>'+esc(p.n)+'</b><small>'+(won?'Prize won!':(PRIZE-sc)+' to go')+'</small></div><span class="lbs">'+sc+'</span></div>'}).join('')+'</div></div>';
}
function vPlayers(){
  var tm=teamsArr(),un=S.roster.filter(function(p){return p.t==null});
  function chip(p){var i=S.roster.indexOf(p);return '<span class="pchip"><button class="n" data-a="cycle" data-v="'+i+'" title="Move to next team">'+esc(p.n)+' <small class="dim">'+(S.pts[p.n]||0)+'</small></button><button class="x" data-a="del" data-v="'+i+'" aria-label="Remove '+esc(p.n)+'">×</button></span>'}
  return '<div class="hero"><div style="flex:1"><h1>Players &amp; teams</h1>'+
  '<form id="addf" class="row"><input id="nm" maxlength="16" autocomplete="off" placeholder="Type a name" data-auto><button class="btn">Add</button></form></div>'+qrBox()+'</div>'+
  '<div class="row"><span>Teams:</span>'+[2,3,4].map(function(n){return '<button class="btn sm '+(S.teamCount===n?'on':'alt')+'" data-a="tc" data-v="'+n+'">'+n+'</button>'}).join('')+
  '<button class="btn sm" data-a="shuffle">Shuffle into teams</button><button class="btn sm alt" data-a="rndp">Pick a random player</button><button class="btn sm alt" data-a="rndt">Pick a random team</button><button class="btn sm alt" data-a="rscore">Reset points</button><button class="btn sm" data-a="home">Done — back to games</button></div>'+
  (S.roster.length?'<p class="dim">Teams are shuffled at random each time a game starts. Select a name to move it to another team.</p>':'<p class="dim">No players yet. Add names here, or have people join from their phones and pick “I’m new”.</p>')+
  '<div class="tcols">'+tm.map(function(t){return '<div class="tcol" style="--tc:'+t.col+'"><h3>Team '+t.name+'</h3>'+(t.members.map(chip).join('')||'<span class="dim">Nobody yet</span>')+'</div>'}).join('')+
  (un.length?'<div class="tcol" style="--tc:var(--line)"><h3>No team yet</h3>'+un.map(chip).join('')+'</div>':'')+'</div>';
}

/* ---------- random pick overlay ---------- */
var ovQ=[];
function showOv(fn){if(ov.hidden)fn();else ovQ.push(fn)}
function spin(pool,final,team,label){
  if(!ov.hidden){ovQ.push(function(){spin(pool,final,team,label)});return}
  ov.hidden=false;var k=0,delay=45,steps=pool.length>1?16:1;
  var col=team!=null&&team>=0?tc(team):'var(--c2)',sub=label||(team!=null&&team>=0?'Up next for Team '+tn(team):'Random pick');
  function tick(){
    var done=k>=steps;
    ov.innerHTML='<div class="spin" style="--tc:'+col+'"><p>'+esc(sub)+'</p><div class="big">'+esc(done?final:rnd(pool))+'</div>'+(done?'<button class="btn" id="ovok" data-a="ovclose">Let’s go</button>':'')+'</div>';
    if(!done){k++;delay*=1.17;setTimeout(tick,delay)}else{$('#ovok').focus()}
  }
  tick();
}
function announce(title,rows){
  if(!ov.hidden){ovQ.push(function(){announce(title,rows)});return}
  ov.hidden=false;
  ov.innerHTML='<div class="spin"><p>'+esc(title)+'</p><div class="ann">'+rows.map(function(r){return '<div style="--tc:'+tc(r.t)+'"><small>Team '+tn(r.t)+'</small><b>'+esc(r.n||'Anyone')+'</b></div>'}).join('')+'</div><button class="btn" id="ovok" data-a="ovclose">Let’s go</button></div>';
  $('#ovok').focus();
}
function closeOv(){ov.hidden=true;ov.innerHTML='';prizeUp='';render(true);var f=ovQ.shift();if(f)f()}
function announceTeams(){
  showOv(function(){ov.hidden=false;
    ov.innerHTML='<div class="spin"><p>New random teams!</p><div class="ann tm">'+teamsArr().map(function(t){return '<div style="--tc:'+t.col+'"><small>Team '+t.name+'</small><span>'+(t.members.map(function(p){return esc(p.n)}).join('<br>')||'—')+'</span></div>'}).join('')+'</div><button class="btn" id="ovok" data-a="ovclose">Let’s go</button></div>';
    $('#ovok').focus()});
}
var GIFT='<svg class="gift" viewBox="0 0 64 64"><rect x="8" y="26" width="48" height="32" rx="4" fill="var(--c0)"/><rect x="4" y="18" width="56" height="12" rx="3" fill="#ff6b5e"/><rect x="28" y="18" width="8" height="40" fill="var(--c2)"/><path d="M32 18c-6-12-20-12-16-2 2 4 10 3 16 2zm0 0c6-12 20-12 16-2-2 4-10 3-16 2z" fill="var(--c2)"/></svg>';
var prizeUp='';
/* a prize pauses everything right away: timers stop while the overlay is up and phones can't play until it's closed */
function prize(name){
  function show(){ov.hidden=false;prizeUp=name;
    ov.innerHTML='<div class="spin prize">'+GIFT+'<div class="big">'+esc(name)+'</div><p class="pz">wins a prize!</p><p style="font-size:1.4em;margin:.2em 0 .8em">Game paused — go open some unclaimed mail! 📬</p><button class="btn" id="ovok" data-a="ovclose">Back to the game</button></div>';
    $('#ovok').focus();push()}
  if(ov.hidden)show();else ovQ.unshift(show);
}

/* ---------- trivia (everyone for themselves) ---------- */
/* pick n questions, skipping ones this TV has already asked until the list runs out */
function pickQs(list,n,tag){
  var k='crunch-games-seen-'+tag,seen=[];try{seen=JSON.parse(localStorage.getItem(k)||'[]')}catch(e){}
  var out=shuffle(list.filter(function(r){return seen.indexOf(r[0])<0})).slice(0,n);
  if(out.length<n){seen=[];out=out.concat(shuffle(list.filter(function(r){return out.indexOf(r)<0})).slice(0,n-out.length))}
  seen=seen.concat(out.map(function(r){return r[0]}));try{localStorage.setItem(k,JSON.stringify(seen))}catch(e){}
  return out;
}
function trAsk(){G.ph='ask';G.ans={};G.key=nk();G.turnTeam=null;G.left=20;G.run=true;G.end=trReveal}
function trReveal(){
  if(G.ph!=='ask')return;G.run=false;var c=G.qs[G.i].c;G.right=[];
  Object.keys(G.ans).forEach(function(n){if(G.ans[n]===c){G.right.push(n);G.pc[n]=(G.pc[n]||0)+1}});
  G.ph='reveal';render(true);
}
function trBoard(){
  var names={};S.roster.forEach(function(p){names[p.n]=1});phones.forEach(function(p){if(p.name)names[p.name]=1});Object.keys(G.pc).forEach(function(n){names[n]=1});
  return Object.keys(names).map(function(n){return{n:n,c:G.pc[n]||0}}).sort(function(a,b){return b.c-a.c||(a.n<b.n?-1:1)});
}
function trNext(){
  G.i++;if(G.i<G.qs.length){trAsk();render(true);return}
  var sc=[];trBoard().forEach(function(r){if(r.c>0&&sc.indexOf(r.c)<0)sc.push(r.c)});
  G.won=sc[0]?trBoard().filter(function(r){return r.c===sc[0]}).map(function(r){return r.n}):[];
  G.sec=sc[1]?trBoard().filter(function(r){return r.c===sc[1]}).map(function(r){return r.n}):[];
  go('tres');G.won.forEach(function(n){awardP(n,2)});G.sec.forEach(function(n){awardP(n,1)});
}
function vTrivia(){
  var q=G.qs[G.i],rev=G.ph==='reveal';
  var opts=q.o.map(function(t,j){var cl='opt';if(rev)cl+=j===q.c?' ok':' no';return '<div class="'+cl+'"><b>'+'ABCD'[j]+'</b><span>'+esc(t)+'</span></div>'}).join('');
  var foot;
  if(!rev){var names=Object.keys(G.ans);foot='<p class="dim">Locked in: '+names.length+' of '+phones.size+(names.length?' · '+names.map(esc).join(', '):'')+'</p><button class="btn alt" data-a="treveal" data-auto>Reveal now</button>'}
  else foot='<p class="msg">'+(G.right.length?'Got it: '+G.right.map(esc).join(', '):'Nobody got that one.')+'</p><button class="btn" data-a="tnext" data-auto>'+(G.i===G.qs.length-1?'See final scores':'Next question')+'</button>';
  var lead=trBoard().filter(function(r){return r.c>0}).slice(0,5);
  var tally='<span class="tag plain">'+(lead.length?'Leaders: '+lead.map(function(r){return esc(r.n)+' '+r.c}).join(' · '):'Everyone answer on your phone')+'</span>';
  return '<div class="top"><span class="tag plain">Question '+(G.i+1)+' of '+G.qs.length+'</span>'+tally+'<span class="timer" id="timer">'+(G.run?G.left:'')+'</span></div><h1 class="q">'+esc(q.q)+'</h1><div class="opts">'+opts+'</div>'+foot;
}
function vResults(){
  var w=G.won||[],sc=G.sec||[],and=function(a){return a.length<2?a[0]:a.slice(0,-1).join(', ')+' and '+a[a.length-1]};
  var h=!w.length?'Nobody scored this time':w.length>1?esc(and(w))+' tie for first!':esc(w[0])+' wins Trivia Night!';
  var rows=trBoard().slice(0,12).map(function(r,i){var pts=w.indexOf(r.n)>=0?2:sc.indexOf(r.n)>=0?1:0;
    return '<div class="lbt'+(pts===2?' lead':'')+'" style="--tc:'+(pts===2?'var(--c2)':pts?'var(--c1)':'var(--dim)')+'"><span class="lbn">'+(i+1)+'</span><div><b>'+esc(r.n)+'</b><small>'+r.c+' correct</small></div><span class="lbs">'+(pts?'+'+pts:'')+'</span></div>'}).join('');
  return '<h1>'+h+'</h1><p class="dim">Most right answers: +2 points (ties included). Second place: +1 point.</p><div class="lb"><div class="lbr">'+rows+'</div></div><div class="row"><button class="btn" data-a="start" data-v="trivia" data-auto>Play again</button><button class="btn alt" data-a="home">All games</button></div>';
}

/* ---------- name game (everyone for themselves) ---------- */
function lev(a,b){if(Math.abs(a.length-b.length)>1)return 9;var p=[],i,j,c;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){c=[i];for(j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
function nmOk(g,ch){
  var full=norm(g),first=norm(String(g).trim().split(/\s+/)[0]),cands=[ch[0]].concat(ch[4]||[]).map(norm);
  return cands.some(function(x){return x===full||x===first||(x.length>=5&&(lev(x,full)<=1||lev(x,first)<=1))});
}
function nmAsk(){G.ph='ask';G.got=[];G.key=nk();G.turnTeam=null;G.left=20;G.run=true;G.end=nmReveal}
function nmReveal(){if(G.ph!=='ask')return;G.run=false;G.ph='reveal';render(true)}
function nmGuess(name,g){
  if(G.ph!=='ask'||!name||G.got.indexOf(name)>=0)return false;
  g=String(g||'').slice(0,30);if(!norm(g)||!nmOk(g,G.list[G.i]))return false;
  G.got.push(name);G.pc[name]=(G.pc[name]||0)+1;
  var need=[];phones.forEach(function(p){if(p.name&&need.indexOf(p.name)<0)need.push(p.name)});
  if(need.length&&need.every(function(n){return G.got.indexOf(n)>=0})){nmReveal();return false}
  return true;
}
function nmNext(){
  G.i++;if(G.i<G.list.length){nmAsk();render(true);return}
  var best=0;Object.keys(G.pc).forEach(function(n){best=Math.max(best,G.pc[n])});
  G.won=best?trBoard().filter(function(r){return r.c===best}).map(function(r){return r.n}):[];
  go('nres');G.won.forEach(function(n){awardP(n,1)});
}
function vName(){
  var ch=G.list[G.i],rev=G.ph==='reveal',lead=trBoard().filter(function(r){return r.c>0}).slice(0,5);
  var top='<div class="top"><span class="tag plain">Character '+(G.i+1)+' of '+G.list.length+'</span><span class="tag plain">'+(lead.length?'Leaders: '+lead.map(function(r){return esc(r.n)+' '+r.c}).join(' · '):'Type the first name on your phone')+'</span><span class="timer" id="timer">'+(G.run?G.left:'')+'</span></div>';
  var card='<div class="ccard" style="--tc:var(--c2);width:30em"><small>'+esc(ch[2])+'</small><h2>'+(rev?esc(ch[1]):'? ? ?')+'</h2><p style="font-size:1.35em;font-weight:600;margin:0">'+esc(ch[3])+'</p></div>';
  var foot=rev?'<p class="msg">'+(G.got.length?'Got it: '+G.got.map(esc).join(', '):'Nobody got that one.')+'</p><button class="btn" data-a="nnext" data-auto>'+(G.i===G.list.length-1?'See who won':'Next character')+'</button>'
    :'<p class="dim">Got it: '+G.got.length+' of '+phones.size+(G.got.length?' · '+G.got.map(esc).join(', '):'')+'</p><button class="btn alt" data-a="nreveal" data-auto>Reveal now</button>';
  return top+card+foot;
}
function vNres(){
  var w=G.won||[],and=function(a){return a.length<2?a[0]:a.slice(0,-1).join(', ')+' and '+a[a.length-1]};
  var h=!w.length?'Nobody scored this time':w.length>1?esc(and(w))+' tie for first!':esc(w[0])+' wins the Name Game!';
  var rows=trBoard().slice(0,12).map(function(r,i){var win=w.indexOf(r.n)>=0;
    return '<div class="lbt'+(win?' lead':'')+'" style="--tc:'+(win?'var(--c2)':'var(--dim)')+'"><span class="lbn">'+(i+1)+'</span><div><b>'+esc(r.n)+'</b><small>'+r.c+' of '+G.list.length+' right</small></div><span class="lbs">'+(win?'+1':'')+'</span></div>'}).join('');
  return '<h1>'+h+'</h1><p class="dim">Most right answers: +1 point (ties included).</p><div class="lb"><div class="lbr">'+rows+'</div></div><div class="row"><button class="btn" data-a="start" data-v="name" data-auto>Play again</button><button class="btn alt" data-a="home">All games</button></div>';
}

/* ---------- scramble showdown (teams) ---------- */
var SCRAM=['reindeer','stocking','sleigh','mistletoe','chimney','nutcracker','wreath','snowman','ornament','gingerbread','candy cane','snowflake','tinsel','eggnog','fruitcake','poinsettia','workshop','icicle','sledding','presents','chestnuts','carolers','garland','jingle bells','hot cocoa','north pole','snowball','fireplace','holly','manger','blizzard','mittens','cookies','yule log','nativity','advent','tree topper','wrapping paper','ribbon','elves','sugarplum','partridge','evergreen','frosty','scarf','sweater','lights','chestnut','toboggan','snow globe'].map(function(w){return[w]});
function scramble(w){return w.split(' ').map(function(x){var y,n=0;do{y=shuffle(x.split('')).join('');n++}while(y===x&&n<20);return y}).join(' ').toUpperCase()}
function scAsk(){G.word=G.list[G.i][0];G.mix=scramble(G.word);G.ph='ask';G.win='';G.wt=-1;G.key=nk();G.turnTeam=null;G.left=30;G.run=true;G.end=scReveal}
function scReveal(){if(G.ph!=='ask')return;G.run=false;G.ph='reveal';render(true)}
function scGuess(name,g){
  if(G.ph!=='ask'||!name)return false;var t=teamOf(name);if(t==null||t<0||t>=S.teamCount)return false;
  if(norm(g)!==norm(G.word))return false;
  G.win=name;G.wt=t;G.tp[t]++;S.scores[t]++;G.run=false;G.ph='reveal';render(true);return false;
}
function scNext(){
  G.i++;if(G.i<G.list.length){scAsk();render(true);return}
  var mx=Math.max.apply(null,G.tp.slice(0,S.teamCount));G.won=[];if(mx>0)for(var t=0;t<S.teamCount;t++)if(G.tp[t]===mx)G.won.push(t);
  G.ph='final';G.turnTeam=null;S.scores=[0,0,0,0];render(true);G.won.forEach(function(t){award(t,1)});
}
function vScram(){
  if(G.ph==='final'){var w=G.won,tm=teamsArr().sort(function(a,b){return G.tp[b.i]-G.tp[a.i]});
    return '<h1>'+(!w.length?'Nobody scored this time':w.length>1?'It’s a tie! 1 point to everyone on '+w.map(function(t){return 'Team '+tn(t)}).join(' and '):'Team '+tn(w[0])+' wins Scramble Showdown! 1 point each')+'</h1><div class="tcols">'+tm.map(function(t){return '<div class="tcol" style="--tc:'+t.col+'"><h3>Team '+t.name+'</h3><div class="timer">'+G.tp[t.i]+'</div><span class="dim">words</span></div>'}).join('')+'</div><div class="row"><button class="btn" data-a="start" data-v="scram" data-auto>Play again</button><button class="btn alt" data-a="home">All games</button></div>'}
  var rev=G.ph==='reveal';
  var top='<div class="top"><span class="tag plain">Word '+(G.i+1)+' of '+G.list.length+'</span><span class="tag plain">First to unscramble it on their phone scores for their team</span><span class="timer" id="timer">'+(G.run?G.left:'')+'</span></div>';
  var card='<div class="ccard" style="--tc:'+(rev&&G.wt>=0?tc(G.wt):'var(--c1)')+';width:30em;text-align:center"><small>'+(rev?'The word was':'Unscramble this holiday word')+'</small><h2 style="letter-spacing:.22em;font-size:2.6em;margin:.3em 0">'+esc(rev?G.word.toUpperCase():G.mix)+'</h2></div>';
  var foot=rev?'<p class="msg">'+(G.win?esc(G.win)+' got it for Team '+tn(G.wt)+'! +1':'Time’s up — nobody got it.')+'</p><button class="btn" data-a="scnext" data-auto>'+(G.i===G.list.length-1?'See who won':'Next word')+'</button>'
    :'<button class="btn alt" data-a="screveal" data-auto>Skip word</button>';
  return top+card+foot;
}

/* ---------- sketch race (no teams) ---------- */
var SKHOL=['reindeer','snowball fight','gingerbread house','candy cane','stocking','sleigh','ugly sweater','mistletoe','chimney','nutcracker','ice skating','wreath','elf','snow angel','hot cocoa','christmas tree','present','santa','ornament','north pole','snowman','igloo','snow globe','penguin','polar bear','sledding','mittens','icicle','fireplace','cookies and milk','christmas lights','angel','sleigh bells','holly','candle','menorah','dreidel','gift bow','manger','three wise men','rudolph','grinch','caroling','toy workshop','elf on the shelf','eggnog','fruitcake','snowplow','ski lift','snowboard','earmuffs','scarf','fireworks','party hat','ball drop','advent calendar','tinsel','tree topper','toy train','teddy bear','rocking horse','jack in the box','drum','snowflake','blizzard','shoveling snow','snow fort','hockey','ice fishing','skating rink','candy canes on a tree','santa stuck in the chimney','gingerbread man','christmas morning','wrapping presents'];
function skRound(){
  var w,n=0;do{w=rnd(SKHOL);n++}while(G.used.indexOf(w)>=0&&n<80);G.used.push(w);
  G.word=w;G.ph='intro';G.peek=false;G.key=nk();G.run=false;G.win='';G.msg='';G.turnTeam=null;G.strokes={};G.clr=0;G.wrong=[];G.dr=null;
  var names=S.roster.map(function(p){return p.n}),onPh=names.filter(phoneOf);if(onPh.length)names=onPh;
  if(names.length){var fresh=names.filter(function(x){return G.drawn.indexOf(x)<0});if(!fresh.length){G.drawn=[];fresh=names}
    G.dr=rnd(fresh);G.drawn.push(G.dr);spin(names,G.dr,null,'Next drawer')}
}
function norm(x){return String(x||'').toLowerCase().replace(/[^a-z]/g,'')}
function isRight(g,w){var a=norm(g),b=norm(w==null?G.word:w);return a===b||a===b+'s'||a+'s'===b||a===b+'es'}
function skBonus(){var el=60-G.left;return el<30?2:el<45?1:0}
function skWin(name){
  if(G.ph!=='play'||!name||name===G.dr)return;var db=G.dr?skBonus():0;G.run=false;G.ph='end';G.win=name;
  G.msg=name+' got it! +1'+(db?' · '+G.dr+' +'+db:'');render(true);awardP(name,1);if(db)awardP(G.dr,db);
}
function skTimeout(){G.ph='end';G.msg='Time’s up! Nobody got it'+(G.dr?' — '+G.dr+' loses a point':'');render(true);if(G.dr)awardP(G.dr,-1)}
function skGuess(name,g){
  if(G.ph!=='play'||!name||name===G.dr)return false;
  g=String(g||'').replace(/\s+/g,' ').trim().slice(0,30);if(!g)return false;
  if(isRight(g)){skWin(name);return false}
  G.wrong.push({n:name,g:g});if(G.wrong.length>5)G.wrong.shift();return true;
}
function vSketch(){
  var d=G.dr,who=d?esc(d):'Someone';
  var rules='<p class="dim">Right guess: +1 · Drawer: +2 if guessed in under 30s, +1 under 45s · Nobody gets it in 60s: drawer −1</p>';
  if(G.ph==='intro')return '<h1>'+who+' is drawing something holiday!</h1>'+rules+'<p>The word is on '+who+'’s phone. Everyone else: get ready to type your guesses on your phones.</p>'+
    '<div class="row"><button class="btn" data-a="sstart" data-auto>Start 60-second round</button></div>';
  var box='<div class="cvbox"><canvas id="cv"></canvas></div>';
  var side;
  if(G.ph==='play'){var b=skBonus();
    side='<div class="top"><span class="timer" id="timer">'+G.left+'</span><span class="tag plain">'+who+' earns +'+b+' if guessed now</span></div>'+
      '<p class="wr">'+(G.wrong.length?G.wrong.map(function(x){return '<s>'+esc(x.g)+'</s>'}).join(' '):'<span class="dim">Wrong guesses show up here</span>')+'</p>'+
      '<div class="row"><button class="btn sm alt" data-a="spass">End round</button></div>';
  }else side='<h1>'+esc(G.msg)+'</h1><p class="msg">The word was <b>'+esc(G.word)+'</b></p><div class="row"><button class="btn" data-a="snext" data-auto>Next drawer</button><button class="btn alt" data-a="home">All games</button></div>';
  return '<div class="split">'+box+'<div>'+side+'</div></div>';
}
var drawQ=false;
function drawTV(){
  var cv=$('#cv');if(!cv||!G||!G.strokes)return;var r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;
  if(cv.width!==Math.round(r.width*d)){cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d)}
  var x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,r.width,r.height);
  x.lineCap=x.lineJoin='round';x.lineWidth=Math.max(2,r.width/110);x.strokeStyle='#2a0a10';
  Object.keys(G.strokes).forEach(function(id){var s=G.strokes[id],pen=false;x.beginPath();
    for(var k=0;k+1<s.length;k+=2){if(s[k]==null||s[k+1]==null){pen=false;continue}var px=s[k]/1000*r.width,py=s[k+1]/1000*r.height;if(!pen){x.moveTo(px,py);x.lineTo(px+.1,py);pen=true}else x.lineTo(px,py)}x.stroke()});
}

/* ---------- word duel ---------- */
function judge(g,w){var r=[0,0,0,0,0],cnt={},i;for(i=0;i<5;i++){if(g[i]===w[i])r[i]=2;else cnt[w[i]]=(cnt[w[i]]||0)+1}for(i=0;i<5;i++){if(r[i]!==2&&cnt[g[i]]>0){r[i]=1;cnt[g[i]]--}}return r}
function duelTimeout(){
  if(G.done)return;var was=G.turn;G.turn=(G.turn+1)%S.teamCount;G.turnTeam=G.turn;G.cur='';
  G.msg='Time’s up for Team '+tn(was)+'!';G.left=60;G.run=true;render(true);
}
function duelSubmit(w,team){
  w=String(w).toLowerCase();if(!/^[a-z]{5}$/.test(w)){G.msg='Guesses need exactly 5 letters.';render();return}
  G.rows.push({w:w,t:team,r:judge(w,G.word)});G.cur='';
  if(w===G.word){G.done=true;G.run=false;G.turnTeam=null;G.msg='Team '+tn(team)+' solved it! +1 point each';G.award=team}
  else if(G.rows.length>=6){G.done=true;G.run=false;G.turnTeam=null;G.msg='Out of rows. The word was '+G.word.toUpperCase()+'.'}
  else{G.turn=(G.turn+1)%S.teamCount;G.turnTeam=G.turn;G.msg='';G.left=60;G.run=true}
  render(G.done);if(G.award!=null){var a=G.award;G.award=null;award(a,1)}
}
function vDuel(){
  var rows='';for(var i=0;i<6;i++){var row=G.rows[i],h='';
    if(row){for(var j=0;j<5;j++)h+='<span class="tile t'+row.r[j]+'">'+row.w[j]+'</span>';rows+='<div class="wrow" style="--tc:'+tc(row.t)+'"><i></i>'+h+'</div>'}
    else if(i===G.rows.length&&!G.done){for(j=0;j<5;j++)h+='<span class="tile">'+(G.cur[j]||'')+'</span>';rows+='<div class="wrow" style="--tc:'+tc(G.turn)+'"><i></i>'+h+'</div>'}
    else{for(j=0;j<5;j++)h+='<span class="tile"></span>';rows+='<div class="wrow"><i></i>'+h+'</div>'}}
  var st={};G.rows.forEach(function(r){for(var j=0;j<5;j++){var c=r.w[j];st[c]=Math.max(st[c]==null?-1:st[c],r.r[j])}});
  var head=G.done?'<p class="msg">'+esc(G.msg)+'</p><div class="row"><button class="btn" data-a="dnext" data-auto>Next word</button><button class="btn alt" data-a="home">All games</button></div>':
    '<p><span class="tag" style="--tc:'+tc(G.turn)+'">Team '+tn(G.turn)+'’s guess</span> <span class="timer" id="timer" style="font-size:1.6em;vertical-align:middle;margin:0 .3em">'+G.left+'</span> <span class="dim">'+(G.msg?esc(G.msg):'Team '+tn(G.turn)+': type your guess on your phones.')+'</span></p>';
  var key='<div class="legend"><span><i class="tile t2">a</i>Right letter, right spot</span><span><i class="tile t1">a</i>In the word, wrong spot</span><span><i class="tile t0">a</i>Not in the word</span></div>';
  return '<h1>Word Duel</h1>'+head+'<div class="duel"><div class="board">'+rows+'</div><div>'+key+'</div></div>';
}

/* ---------- clue rush ---------- */
function clRound(){G.team=G.order;G.turnTeam=G.team;G.ph='intro';G.got=0;G.cw=[];G.msg='';G.key=nk();G.run=false;G.giver=pickPlayer(G.team)}
function clNext(){G.ci=(G.ci+1)%G.deck.length;G.key=nk()}
function clGuess(name,g){
  if(G.ph!=='play'||name===G.giver||teamOf(name)!==G.team)return false;
  g=String(g||'').replace(/\s+/g,' ').trim().slice(0,30);if(!g)return false;
  if(isRight(g,G.deck[G.ci][0])){G.got++;G.cg[G.team]++;S.scores[G.team]++;G.msg=name+' got “'+G.deck[G.ci][0]+'”! New word';G.cw=[];clNext();render();return false}
  G.cw.push(g);if(G.cw.length>4)G.cw.shift();return true;
}
function vClue(){
  var who=G.giver?esc(G.giver):'Someone on Team '+tn(G.team);
  if(G.ph==='intro')return '<h1>'+who+' gives clues for Team '+tn(G.team)+'</h1>'+
    '<p>'+who+': your card is on your phone — describe the word without saying any banned words.</p><p>Team '+tn(G.team)+': type your guesses on your phones.</p><p>Everyone else: your phones show the banned words. Hit <b>Buzz</b> if '+who+' says one.</p>'+
    '<div class="row"><button class="btn" data-a="cstart" data-auto>Start 60-second round</button></div>';
  if(G.ph==='end')return '<h1>Team '+tn(G.team)+' got '+G.got+'!</h1><div class="row"><button class="btn" data-a="cnext" data-auto>'+(G.order+1<S.teamCount?'Next team':'See who won')+'</button></div>';
  if(G.ph==='final'){var w=G.won,tm=teamsArr().sort(function(a,b){return G.cg[b.i]-G.cg[a.i]});
    return '<h1>'+(!w.length?'Nobody scored this time':w.length>1?'It’s a tie! 1 point to everyone on '+w.map(function(t){return 'Team '+tn(t)}).join(' and '):'Team '+tn(w[0])+' wins Clue Rush! 1 point each')+'</h1><div class="tcols">'+tm.map(function(t){return '<div class="tcol" style="--tc:'+t.col+'"><h3>Team '+t.name+'</h3><div class="timer">'+G.cg[t.i]+'</div><span class="dim">words</span></div>'}).join('')+'</div><div class="row"><button class="btn" data-a="start" data-v="clue" data-auto>Play again</button><button class="btn alt" data-a="home">All games</button></div>'}
  return '<div class="top"><h1 style="margin:0">'+who+' is giving clues to Team '+tn(G.team)+'</h1><span class="timer" id="timer">'+G.left+'</span></div>'+
    '<p class="msg">'+G.got+' so far'+(G.msg?' · '+esc(G.msg):'')+'</p><p class="wr">'+(G.cw.length?G.cw.map(function(x){return '<s>'+esc(x)+'</s>'}).join(' '):'<span class="dim">Team '+tn(G.team)+': type your guesses on your phones</span>')+'</p>'+
    '<div class="row"><button class="btn alt" data-a="cskip">Skip card</button><button class="btn" data-a="cbuzz">Banned word! (buzz)</button></div>';
}

/* ---------- actions ---------- */
function startGame(k){
  if(S.teamCount<2)S.teamCount=2;
  S.scores=[0,0,0,0];S.turn=0;if(k!=='sketch'&&k!=='trivia'&&k!=='name'){shuffleTeams();if(S.roster.length>=2)announceTeams()}
  if(k==='trivia'){G={k:k,i:0,pc:{},qs:shuffle(pickQs(XTRIVIA,3,'x').concat(pickQs(TRIVIA,2,'g'))).map(function(r){var o=shuffle(r.slice(1));return{q:r[0],o:o,c:o.indexOf(r[1])}})};trAsk();go('trivia')}
  if(k==='name'){G={k:k,i:0,pc:{},list:pickQs(NAMES,8,'n')};nmAsk();go('name')}
  if(k==='scram'){G={k:k,i:0,tp:[0,0,0,0],list:pickQs(SCRAM,8,'s')};scAsk();go('scram')}
  if(k==='sketch'){G={k:k,used:[],drawn:[]};skRound();go('sketch')}
  if(k==='duel'){G={k:k,word:rnd(DUEL),rows:[],cur:'',turn:S.turn%S.teamCount,done:false,msg:'',key:nk(),left:60,run:true,end:duelTimeout};G.turnTeam=G.turn;go('duel')}
  if(k==='clue'){G={k:k,deck:shuffle(XCLUE).concat(shuffle(CLUE)),ci:0,order:0,cg:[0,0,0,0]};clRound();go('clue')}
}
function act(a,v){
  if(isPhone){phoneAct(a,v);return}
  var p;
  switch(a){
  case 'home':G=null;go('home');break;
  case 'go':go(v);break;
  case 'start':startGame(v);break;
  case 'phone':becomePhone();break;
  case 'tc':S.teamCount=+v;S.roster.forEach(function(p){if(p.t!=null&&p.t>=S.teamCount)p.t=null});save();render();break;
  case 'shuffle':shuffle(S.roster).forEach(function(p,i){p.t=i%S.teamCount});save();render();break;
  case 'cycle':p=S.roster[+v];if(p){p.t=p.t==null?0:(p.t+1>=S.teamCount?null:p.t+1);save();render()}break;
  case 'del':S.roster.splice(+v,1);save();render();break;
  case 'rndp':if(S.roster.length){p=rnd(S.roster);spin(S.roster.map(function(x){return x.n}),p.n,p.t,p.t!=null?'Random pick · Team '+tn(p.t):'Random pick')}break;
  case 'rndt':var t=Math.random()*S.teamCount|0;spin(teamsArr().map(function(x){return 'Team '+x.name}),'Team '+tn(t),t,'Random team');break;
  case 'rscore':S.scores=[0,0,0,0];S.pts={};S.prized=[];save();render();break;
  case 'ovclose':closeOv();break;
  case 'treveal':trReveal();break;
  case 'tnext':trNext();break;
  case 'nreveal':nmReveal();break;
  case 'nnext':nmNext();break;
  case 'screveal':scReveal();break;
  case 'scnext':scNext();break;
  case 'sstart':G.ph='play';G.left=60;G.run=true;G.end=skTimeout;render(true);break;
  case 'swin':skWin(v);break;
  case 'spass':if(G.ph==='play'){G.run=false;G.ph='end';G.msg='Round ended — no points';render(true)}break;
  case 'snext':skRound();render(true);break;
  case 'dnext':startGame('duel');break;
  case 'cstart':G.ph='play';G.left=60;G.run=true;G.end=function(){G.ph='end';render(true)};render(true);break;
  case 'cskip':if(G.ph==='play'){G.msg='Card skipped — new word';G.cw=[];clNext();render()}break;
  case 'cbuzz':if(G.ph==='play'){G.msg='Banned word! Card thrown out — new word';G.cw=[];clNext();render()}break;
  case 'cnext':G.order++;if(G.order>=S.teamCount){var mx=Math.max.apply(null,G.cg.slice(0,S.teamCount));G.won=[];if(mx>0)for(var i=0;i<S.teamCount;i++)if(G.cg[i]===mx)G.won.push(i);G.ph='final';G.turnTeam=null;S.scores=[0,0,0,0];render(true);G.won.forEach(function(t){award(t,1)})}else{clNext();clRound();render(true)}break;
  }
}
document.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(b){e.preventDefault();act(b.getAttribute('data-a'),b.getAttribute('data-v'))}});
document.addEventListener('submit',function(e){
  e.preventDefault();var id=e.target.id,inp;
  if(id==='addf'){inp=$('#nm');addName(inp.value);render();var n=$('#nm');if(n)n.focus()}
  else phoneSubmit(id);
});
function addName(n){n=String(n||'').replace(/\s+/g,' ').trim().slice(0,16);if(!n)return;if(S.roster.some(function(p){return p.n.toLowerCase()===n.toLowerCase()}))return;
  var t=null;if(S.roster.some(function(p){return p.t!=null})){var c=teamsArr().map(function(x){return x.members.length});t=c.indexOf(Math.min.apply(null,c))}
  S.roster.push({n:n,t:t});save()}

/* ---------- remote control navigation ---------- */
function focusables(){var root=ov.hidden?document:ov;return Array.prototype.filter.call(root.querySelectorAll('button:not([disabled]),input'),function(e){return e.offsetParent!==null})}
function move(dx,dy){
  var els=focusables(),cur=document.activeElement;if(els.indexOf(cur)<0){if(els[0])els[0].focus();return}
  var r=cur.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,best=null,bs=1e9;
  els.forEach(function(el){if(el===cur)return;var q=el.getBoundingClientRect(),ddx=q.left+q.width/2-cx,ddy=q.top+q.height/2-cy,along=ddx*dx+ddy*dy;if(along<=2)return;var perp=dx?Math.abs(ddy):Math.abs(ddx),sc=along+perp*2.2;if(sc<bs){bs=sc;best=el}});
  if(best){best.focus();if(best.scrollIntoView)best.scrollIntoView({block:'nearest'})}
}
document.addEventListener('keydown',function(e){
  var k=e.key,c=e.keyCode,tgt=e.target,inInput=tgt&&tgt.tagName==='INPUT';
  if(k==='Escape'||k==='GoBack'||k==='BrowserBack'||c===461||c===10009||(k==='Backspace'&&!inInput&&screen!=='duel')){
    e.preventDefault();if(!ov.hidden){closeOv();return}if(isPhone)return;if(screen!=='home'){G=null;go('home')}return}
  var dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[k];
  if(dir){if(inInput&&dir[0]&&tgt.value)return;e.preventDefault();move(dir[0],dir[1]);return}
});

/* ---------- timer ---------- */
setInterval(function(){if(!G||!G.run||isPhone||!ov.hidden)return;G.left--;var el=$('#timer');if(el)el.textContent=G.left;if(G.left<=0){G.run=false;G.end()}else push()},1000);

/* ---------- live room: TV host ---------- */
var room=null,R=null,code='',phones=new Map(),seen={};
function net(h){$('#net').innerHTML=h}
function phoneOf(n){var f=false;phones.forEach(function(p){if(p.name===n)f=true});return f}
function netHost(){if(!R)return;saveCode();net('Phones join with code <b>'+code+'</b> · '+phones.size+' connected')}
var peer=null,conns=new Map();
function joinURL(){return location.href.split('#')[0]+'#join-'+code}
function qrSvg(){try{var q=qrcode(0,'M');q.addData(joinURL());q.make();return q.createSvgTag({cellSize:4,margin:2,scalable:true})}catch(e){return ''}}
/* small QR code in the corner during games, so late arrivals can always scan in */
function qrCorner(){
  var show=!isPhone&&!!R&&screen!=='home'&&screen!=='players',el=$('#qrfix');document.body.classList.toggle('hasqr',show);
  if(!show){if(el)el.remove();return}
  if(!el){el=document.createElement('div');el.id='qrfix';document.body.appendChild(el)}
  if(el.getAttribute('data-c')!==code){el.setAttribute('data-c',code);el.innerHTML=qrSvg()+'<div>'+esc(code)+'</div>'}
}
function qrBox(){
  if(!R||isPhone)return '';var svg=qrSvg();
  return '<div class="qr">'+svg+'<div><span class="dim">Join on a phone: scan, or open this site and enter</span><br><b>'+code+'</b></div></div>';
}
/* Phones reach the TV two ways (same setup as Snow Day):
   1. PeerJS: a direct peer-to-peer link (fastest, but some networks block it)
   2. A public MQTT relay over a secure websocket: works on any network that can load a web page
   The TV listens on both. Phones try the route that worked last time first, then the others. */
var MQ_URLS=window.MQTT_URLS||['wss://broker.hivemq.com:8884/mqtt','wss://broker.emqx.io:8084/mqtt'],buses=[],mqPh=new Map();
function topicFor(c){return 'crunchgames/v2/'+String(c).toLowerCase()+'/'}
/* a bus carries {to, from, t, d} messages and delivers the ones addressed to myId */
function makeBus(url,room,myId,onMsg,onUp){
  var dead={post:function(){},close:function(){}};if(typeof mqtt==='undefined')return dead;
  var base=topicFor(room),up=false,cl;
  try{cl=mqtt.connect(url,{clientId:'cg'+nk()+nk(),clean:true,keepalive:30,connectTimeout:7000,reconnectPeriod:3000})}catch(e){return dead}
  cl.on('connect',function(){cl.subscribe(base+myId,{qos:0},function(err){if(!err&&!up){up=true;if(onUp)onUp()}})});
  cl.on('message',function(t,buf){try{var d=JSON.parse(String(buf));if(d&&d.to===myId)onMsg(d)}catch(e){}});
  cl.on('error',function(){});
  return{post:function(m){try{cl.publish(base+m.to,JSON.stringify(m),{qos:0})}catch(e){}},close:function(){try{cl.end(true)}catch(e){}}};
}
function hostReady(){
  if(R)return;
  R={presence:function(){return Promise.resolve()},leave:function(){try{if(peer)peer.destroy()}catch(e){}peer=null;conns.clear();buses.forEach(function(b){b.close()});buses=[];mqPh.clear();return Promise.resolve()}};
  netHost();if(!isPhone)render();
}
function onLinkData(pid,d){
  if(!d||typeof d!=='object')return;
  if(d.pres&&typeof d.pres==='object')onHostPeers({left:[],joined:[],updated:[{peer:pid,isMe:false,presence:d.pres}]});
  if(d.want)push();
}
function hostBus(url){
  var byId={},bus,timer;
  function reply(to,t,d){bus.post({to:to,from:'host',t:t,d:d})}
  function drop(id){delete byId[id];mqPh.delete('m-'+id);onHostPeers({left:[{peer:'m-'+id}],joined:[],updated:[]})}
  bus=makeBus(url,code,'host',function(m){
    var id=m.from;if(!id||typeof id!=='string')return;var c=byId[id];
    if(m.t==='hi'){if(!c){c=byId[id]={};mqPh.set('m-'+id,function(o){reply(id,'d',o)})}c.seen=Date.now();reply(id,'ok');push();return}
    if(!c){if(m.t!=='bye')reply(id,'gone');return}          /* e.g. the TV reloaded: tell the phone to rejoin */
    c.seen=Date.now();
    if(m.t==='d')onLinkData('m-'+id,m.d);
    else if(m.t==='ping')reply(id,'pong');
    else if(m.t==='bye')drop(id);
  },hostReady);
  /* phones ping every 5s; drop any we haven't heard from in 60s (a locked screen pauses pings) */
  timer=setInterval(function(){var now=Date.now();Object.keys(byId).forEach(function(id){if(now-byId[id].seen>60000)drop(id)})},5000);
  buses.push({close:function(){clearInterval(timer);bus.close()}});
}
/* the TV keeps its join code for 8 hours, so a reload doesn't send everyone back to the QR code */
function savedCode(){try{var d=JSON.parse(localStorage.getItem('crunch-games-code')||'null');if(d&&Date.now()-d.t<8*3600e3&&/^[A-Z]{4}$/.test(d.c))return d.c}catch(e){}return ''}
function saveCode(){try{localStorage.setItem('crunch-games-code',JSON.stringify({c:code,t:Date.now()}))}catch(e){}}
function hostStart(){
  buses.forEach(function(b){b.close()});buses=[];mqPh.clear();if(peer){try{peer.destroy()}catch(e){}peer=null}
  code=savedCode();if(!code){var L='BCDFGHJKLMNPQRSTVWXZ';for(var i=0;i<4;i++)code+=L[Math.random()*L.length|0]}
  saveCode();
  MQ_URLS.forEach(hostBus);
  claimPeer(0);
}
function claimPeer(tries){
  if(typeof Peer!=='function')return;                     /* relays still work */
  var p;try{p=peer=new Peer('crunch-games-'+code.toLowerCase(),window.PEER_OPTS||{})}catch(e){return}
  p.on('open',hostReady);
  p.on('connection',function(c){
    c.on('open',function(){conns.set(c.peer,c);push()});
    c.on('data',function(d){onLinkData(c.peer,d)});
    c.on('close',function(){conns.delete(c.peer);onHostPeers({left:[{peer:c.peer}],joined:[],updated:[]})});
  });
  p.on('disconnected',function(){try{if(!p.destroyed)p.reconnect()}catch(e){}});
  p.on('error',function(e){
    /* the code is still held from before a reload: keep retrying; phones use the relays meanwhile */
    if(e&&e.type==='unavailable-id'&&tries<20){try{p.destroy()}catch(x){}setTimeout(function(){if(peer===p)claimPeer(tries+1)},3000)}
  });
}
function onHostPeers(ch){
  var changed=false;
  ch.left.forEach(function(p){if(phones.delete(p.peer))changed=true});
  ch.joined.concat(ch.updated).forEach(function(p){
    if(p.isMe)return;var pr=p.presence||{};if(pr.role!=='phone')return;
    var name=typeof pr.name==='string'?pr.name.replace(/\s+/g,' ').trim().slice(0,16):'';
    var old=phones.get(p.peer);if(!old||old.name!==name)changed=true;phones.set(p.peer,{name:name});
    /* same name again = usually the same phone coming back (screen lock, reload, Wi-Fi blip): newest connection takes the spot */
    if(name)phones.forEach(function(v,k){if(k!==p.peer&&v.name&&v.name.toLowerCase()===name.toLowerCase()){phones.delete(k);changed=true}});
    var sk=name?'n:'+name.toLowerCase():p.peer,a=pr.act;if(a&&typeof a.n==='number'&&a.n>(seen[sk]||0)){seen[sk]=a.n;if(handleAct(name,a))changed=true}
    if(pr.draw&&typeof pr.draw==='object')handleDraw(name,pr.draw);
  });
  if(changed){netHost();if(!isPhone)render()}
}
function handleAct(name,a){
  var t=a.t,v=a.v,ok=G&&a.k===G.key;
  if(t==='join'){var had=S.roster.length;addName(v);return S.roster.length!==had||true}
  if(!ok||!name||prizeUp)return false;
  if(t==='ans'&&G.k==='trivia'&&G.ph==='ask'&&!(name in G.ans)&&v>=0&&v<4){G.ans[name]=v|0;if(Object.keys(G.ans).length>=phones.size){trReveal();return false}return true}
  if(t==='guess'&&G.k==='duel'&&!G.done&&typeof v==='string'){var tm=teamOf(name);if(tm==null||tm===G.turn){duelSubmit(v,G.turn);return false}}
  if(t==='sguess'&&G.k==='sketch')return skGuess(name,v);
  if(t==='cguess'&&G.k==='clue')return clGuess(name,v);
  if(t==='nguess'&&G.k==='name')return nmGuess(name,v);
  if(t==='scguess'&&G.k==='scram')return scGuess(name,v);
  if(G.k==='clue'&&G.ph==='play'){if(t==='skip'&&name===G.giver)act('cskip');if(t==='buzz'&&teamOf(name)!==G.team)act('cbuzz');return false}
  return false;
}
function handleDraw(name,d){
  if(!G||G.k!=='sketch'||!name||name!==G.dr||d.r!==G.key||G.ph==='intro')return;
  if(d.c!==G.clr){G.clr=d.c;G.strokes={}}
  if(!Array.isArray(d.p)||d.p.length>400||typeof d.s!=='number'||d.s<0||d.s>8000||typeof d.id!=='number')return;
  var s=G.strokes[d.id]||(G.strokes[d.id]=[]);
  d.p.forEach(function(v,j){if(typeof v==='number'&&v>=0&&v<=1000)s[d.s+j]=v});
  if(!drawQ){drawQ=true;requestAnimationFrame(function(){drawQ=false;drawTV()})}
}
function stForPhones(){
  var st={v:VER,pz:prizeUp,m:screen,key:G&&G.key||'',tn:S.teamCount,left:G&&G.run?G.left:null,roster:S.roster.slice(0,40).map(function(p){return[p.n,p.t==null?-1:p.t]})};
  if(G&&screen==='trivia'){var q=G.qs[G.i];st.tr={ph:G.ph,q:q.q,o:q.o,c:G.ph==='reveal'?q.c:-1,ph2:1}}
  if(G&&screen==='name'){var ch=G.list[G.i];st.nm={ph:G.ph,i:G.i,n:G.list.length,mv:ch[2],cl:ch[3],got:G.got.slice(0,60),a:G.ph==='reveal'?ch[1]:''}}
  if(G&&screen==='scram'&&G.ph!=='final')st.sc={ph:G.ph,i:G.i,n:G.list.length,mix:G.mix,w:G.ph==='reveal'?G.word:'',win:G.win,wt:G.wt};
  if(G&&screen==='sketch')st.sk={ph:G.ph,dr:G.dr||'',w:G.word,win:G.win||''};
  if(G&&screen==='duel')st.du={t:G.turn,d:G.done?1:0,n:G.rows.length};
  if(G&&screen==='clue'){var c=G.deck[G.ci];st.cl={ph:G.ph,gv:G.giver||'',w:c[0],b:c.slice(1),t:G.team,m:G.msg||'',n:G.got||0}}
  return st;
}
var pushQ=false;
function push(){if(!R||isPhone||pushQ)return;pushQ=true;setTimeout(function(){pushQ=false;var m={st:stForPhones()};conns.forEach(function(c){try{if(c.open)c.send(m)}catch(e){}});mqPh.forEach(function(send){send(m)})},30)}

/* ---------- live room: phone controller ---------- */
var me={name:'',seq:0},hostSt=null,pc={code:'',err:''},lastSig='',pad=null,answered={};
try{me.name=localStorage.getItem('crunch-games-me')||''}catch(e){}
function becomePhone(){
  isPhone=true;G=null;if(R){R.leave().catch(function(){});R=null}phones.clear();
  net('Phone controller');renderPhone(true);
}
function backToTV(){
  isPhone=false;if(R){R.leave().catch(function(){});R=null}hostSt=null;
  try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  if(room)hostStart();else net('Remote-only mode');go('home');
}
function sendAct(t,v){if(!R)return;me.seq=Math.max(me.seq+1,Date.now());R.presence({act:{n:me.seq,t:t,v:v,k:hostSt?hostSt.key:''}}).catch(function(){})}
var link=null,joinTry=0,mp={role:'phone',name:''};
function phoneJoin(c){
  c=String(c||'').toUpperCase().replace(/[^A-Z]/g,'');pc.code=c;
  if(c.length!==4){pc.err='Codes are 4 letters.';renderPhone(true);return}
  var old=link;link=null;R=null;if(old)old.close();
  pc.err=pc.tries?'Reconnecting to the TV…':'Joining…';renderPhone(true);
  var attempt=++joinTry,done=false,k=0,last='';try{last=localStorage.getItem('crunch-games-route')||''}catch(e){}
  var routes=['peer'].concat(MQ_URLS);
  if(routes.indexOf(last)>0){routes.splice(routes.indexOf(last),1);routes.unshift(last)}  /* start with whatever worked last time */
  function live(){return attempt===joinTry}
  function ok(l,route){
    if(done||!live()){l.close();return}
    done=true;link=l;pc.err='';pc.tries=0;try{localStorage.setItem('crunch-games-route',route)}catch(e){}
    try{if(location.hash!=='#join-'+c)history.replaceState(null,'',location.pathname+location.search+'#join-'+c)}catch(e){}   /* a reload rejoins the same TV */
    delete mp.act;delete mp.draw;mp.role='phone';mp.name=me.name;
    R={presence:function(patch){Object.keys(patch).forEach(function(k){if(patch[k]===null)delete mp[k];else mp[k]=patch[k]});l.send({pres:mp});return Promise.resolve()},
       leave:function(){if(link===l)link=null;l.close();return Promise.resolve()}};
    l.send({pres:mp,want:1});if(me.name)sendAct('join',me.name);renderPhone(true);keepAwake();
  }
  function lost(l){
    if(link!==l)return;link=null;R=null;hostSt=null;l.close();pc.tries=(pc.tries||0)+1;
    if(pc.tries<40){pc.err='Reconnecting to the TV…';renderPhone(true);setTimeout(function(){if(!link&&isPhone&&live())phoneJoin(pc.code)},2000)}
    else{pc.err='Lost the TV. Join again with the code.';renderPhone(true)}
  }
  function data(d){if(d&&d.st&&typeof d.st==='object')gotSt(d.st)}
  function next(){
    if(done||!live())return;
    if(k>=routes.length){pc.err='Couldn’t reach the TV with code '+c+'. Check the code and try again.';renderPhone(true);return}
    var route=routes[k++];
    if(k>1&&!pc.tries){pc.err='Joining… (trying another way)';renderPhone(true)}
    if(route==='peer')viaPeer();else viaBus(route);
  }
  function viaPeer(){
    if(typeof Peer!=='function'){next();return}
    var p,gaveUp=false;try{p=new Peer(window.PEER_OPTS||{})}catch(e){next();return}
    function giveUp(){if(gaveUp)return;gaveUp=true;clearTimeout(to);try{p.destroy()}catch(e){}next()}
    var to=setTimeout(giveUp,7000);                         /* some networks block the direct link: move on */
    p.on('error',function(){if(!done)giveUp()});
    p.on('open',function(){
      var cn=p.connect('crunch-games-'+c.toLowerCase(),{reliable:true});
      var l={send:function(o){try{cn.send(o)}catch(e){}},close:function(){try{p.destroy()}catch(e){}}};
      cn.on('open',function(){if(gaveUp)return;clearTimeout(to);ok(l,'peer')});
      cn.on('data',data);
      cn.on('close',function(){lost(l)});
    });
  }
  function viaBus(route){
    var id='p'+nk()+nk(),heard=Date.now(),woke=0,ping=0,l,bus;
    var to=setTimeout(function(){bus.close();next()},7000);
    function post(t,d){bus.post({to:'host',from:id,t:t,d:d})}
    bus=makeBus(route,c,id,function(m){
      heard=Date.now();
      if(m.t==='ok'&&!l){
        clearTimeout(to);
        l={send:function(o){post('d',o)},close:function(){clearInterval(ping);post('bye');setTimeout(bus.close,300)}};
        ping=setInterval(function(){if(Date.now()-heard>20000&&Date.now()-woke>8000)lost(l);else post('ping')},5000);
        l.poke=function(){woke=Date.now();post('ping')};
        ok(l,route);
      }else if(m.t==='d')data(m.d);
      else if(m.t==='gone'&&l)lost(l);
    },function(){post('hi')});
    addEventListener('beforeunload',function(){if(l)post('bye')});
  }
  next();
}
function gotSt(st){
  var hv=String(st.v||'');try{if(hv!==VER&&sessionStorage.getItem('cg-upd')!==hv){sessionStorage.setItem('cg-upd',hv);location.replace(location.pathname+'?v='+encodeURIComponent(hv)+'#join-'+pc.code);return}}catch(e){}
  hostSt=st;renderPhone(false);
}
/* keep the phone screen from locking mid-game (Screen Wake Lock: Chrome on Android, Safari on iOS 16.4+) */
var wake=null;
function keepAwake(){try{if(navigator.wakeLock&&document.visibilityState==='visible'&&!wake)navigator.wakeLock.request('screen').then(function(w){wake=w;w.addEventListener('release',function(){wake=null})},function(){})}catch(e){}}
document.addEventListener('visibilitychange',function(){
  if(!isPhone||document.visibilityState!=='visible')return;
  keepAwake();
  if(link){if(link.poke)link.poke();link.send({pres:mp,want:1})}   /* back from a locked screen: say hi and get the current game state */
});
function setName(n){n=String(n||'').replace(/\s+/g,' ').trim().slice(0,16);if(!n)return;me.name=n;try{localStorage.setItem('crunch-games-me',n)}catch(e){}
  if(R){R.presence({role:'phone',name:n}).catch(function(){});sendAct('join',n)}renderPhone(true)}
function phoneSubmit(id){
  if(id==='codef')phoneJoin($('#code').value);
  if(id==='nnf')setName($('#nn').value);
  if(id==='sgf'){var g=$('#sg').value.trim();if(!g)return;sendAct('sguess',g);$('#sg').value='';$('#gmsg').textContent='Sent: '+g;$('#sg').focus();return}
  if(id==='scf'){var scv=$('#scg').value.trim();if(!scv)return;sendAct('scguess',scv);$('#scg').value='';$('#gmsg').textContent='Checking: '+scv;$('#scg').focus();setTimeout(function(){var m=$('#gmsg');if(m&&$('#scg'))m.textContent='Not it: '+scv+' — try again'},900);return}
  if(id==='nmf'){var ngv=$('#ng').value.trim();if(!ngv)return;sendAct('nguess',ngv);$('#ng').value='';$('#gmsg').textContent='Checking: '+ngv;$('#ng').focus();setTimeout(function(){var m=$('#gmsg');if(m&&$('#ng'))m.textContent='Not it: '+ngv+' — try again'},900);return}
  if(id==='cgf'){var cgv=$('#cg').value.trim();if(!cgv)return;sendAct('cguess',cgv);$('#cg').value='';$('#gmsg').textContent='Sent: '+cgv;$('#cg').focus();return}
  if(id==='guessf'){var w=$('#gw').value.toLowerCase().replace(/[^a-z]/g,'');if(w.length!==5){$('#gmsg').textContent='Exactly 5 letters, please.';return}sendAct('guess',w);$('#gw').value='';$('#gmsg').textContent='Sent: '+w.toUpperCase()}
}
function phoneAct(a,v){
  if(a==='home'||a==='tvmode'){backToTV();return}
  if(a==='pleave'){joinTry++;if(R){R.leave().catch(function(){});R=null}link=null;hostSt=null;pc.err='';pc.tries=0;renderPhone(true);return}
  if(a==='iam'){setName(v);return}
  if(a==='rename'){me.name='';if(R)R.presence({name:''}).catch(function(){});renderPhone(true);return}
  if(a==='pans'){answered[hostSt.key]=+v;sendAct('ans',+v);renderPhone(true);return}
  if(a==='pgot')sendAct('got',1);
  if(a==='pskip')sendAct('skip',1);
  if(a==='pbuzz'){sendAct('buzz',1);var bz=app.querySelector('[data-a=pbuzz]');if(bz)bz.textContent='Buzzed!'}
  if(a==='pclr'&&pad){pad.clr++;pad.local=[];pad.pts=null;redrawPad();flushPad(true)}
}
function clLine(cl){return (cl.n?cl.n+' so far':'')+(cl.m?(cl.n?' · ':'')+(/got “/.test(cl.m)?'✓ ':'')+cl.m:'')}
function myTeam(st){var r=(st.roster||[]).filter(function(x){return x[0]===me.name})[0];var t=r?r[1]:-1;return typeof t==='number'&&t>=0&&t<4?t:-1}
function renderPhone(force){
  qrCorner();
  $('#score').innerHTML='';hb.hidden=true;document.body.style.fontSize='';app.className='';var sig,html;
  if(!room){sig='noroom';html='<div class="pw"><h1>Phone controller</h1><p>Phone controllers couldn’t load here. Check the internet connection and reload.</p><button class="btn alt" data-a="tvmode">Back to TV mode</button></div>'}
  else if(!R){sig='code'+pc.err;html='<div class="pw"><h1>Join a game</h1><p>Enter the 4-letter code shown at the top of the TV.</p><form id="codef"><input id="code" maxlength="4" autocapitalize="characters" autocomplete="off" placeholder="ABCD" value="'+esc(pc.code)+'"><button class="btn">Join</button></form><p class="dim">'+esc(pc.err)+'</p><button class="btn alt" data-a="tvmode">Use this device as the TV instead</button></div>'}
  else if(!hostSt){sig='wait';html='<div class="pw"><h1>Looking for the TV…</h1><p>Make sure the TV shows code <b>'+esc(pc.code)+'</b>.</p><button class="btn alt" data-a="pleave">Try another code</button></div>'}
  else if(!me.name){var names=(hostSt.roster||[]).map(function(r){return String(r[0])});sig='name'+names.join('|');
    html='<div class="pw"><h1>Who are you?</h1><div class="pbtns">'+names.map(function(n){return '<button class="btn alt" data-a="iam" data-v="'+esc(n)+'">'+esc(n)+'</button>'}).join('')+'</div><p class="dim" style="margin-top:1em">I’m new:</p><form id="nnf"><input id="nn" maxlength="16" placeholder="Your name" autocomplete="off"><button class="btn">Join</button></form></div>'}
  else{var v=phoneView(hostSt);sig=v.sig;html=v.html}
  if(!force&&sig===lastSig){var t=$('#ptimer');if(t&&hostSt)t.textContent=hostSt.left==null?'':hostSt.left;
    var cm=$('#cmsg');if(cm&&hostSt&&hostSt.cl){var ln=clLine(hostSt.cl);if(cm.textContent!==ln){cm.textContent=ln;var gm=$('#gmsg');if(gm)gm.textContent='New word — keep guessing!'}}return}
  lastSig=sig;app.innerHTML=html;if($('#pad'))setupPad();
}
function phoneView(st){
  var t=myTeam(st),key=String(st.key||''),sig=st.m+'|'+key+'|'+t,body='';
  var head='<div class="pme" style="--tc:'+tc(t)+'">'+esc(me.name)+(t>=0?' · Team '+tn(t):'')+'<button class="lnk" data-a="rename">change</button></div>';
  var timer='<div class="timer" id="ptimer">'+(st.left==null?'':esc(st.left))+'</div>';
  var tr=st.tr,sk=st.sk,du=st.du,cl=st.cl,nm=st.nm,sc=st.sc;
  if(st.pz){sig='pz|'+st.pz;body='<p class="msg">⏸ Game paused</p><h2>'+esc(st.pz)+' wins a prize!</h2><p>'+(st.pz===me.name?'Go open some unclaimed mail! 📬':esc(st.pz)+' is opening some unclaimed mail. 📬')+'</p>'}
  else if(st.m==='trivia'&&tr&&tr.ph2){
    var mine=answered[key];sig+='|'+tr.ph+'|'+(mine!=null);
    if(tr.ph==='ask'&&mine==null)body=timer+'<p>'+esc(tr.q)+'</p><div class="pbtns">'+(tr.o||[]).map(function(o,j){return '<button class="opt" data-a="pans" data-v="'+j+'"><b>'+'ABCD'[j]+'</b><span>'+esc(o)+'</span></button>'}).join('')+'</div>';
    else if(tr.ph==='ask')body=timer+'<p class="msg">Locked in: '+'ABCD'[mine]+'</p><p class="dim">Waiting for everyone else…</p>';
    else body='<p class="msg">'+(mine==null?'No answer this time.':(mine===tr.c?'You got it!':'Not this time.'))+'</p><p>Answer: '+esc((tr.o||[])[tr.c])+'</p>';
  }else if(st.m==='name'&&nm){
    var gotIt=(nm.got||[]).indexOf(me.name)>=0;sig+='|'+nm.ph+'|'+gotIt;
    var info='<p class="dim" style="margin:.2em 0">Character '+(nm.i+1)+' of '+nm.n+' · '+esc(nm.mv)+'</p><p>'+esc(nm.cl)+'</p>';
    if(nm.ph==='ask'&&!gotIt)body=timer+info+'<form id="nmf"><input id="ng" maxlength="30" autocomplete="off" autocapitalize="words" placeholder="First name"><button class="btn">Guess</button></form><p class="dim" id="gmsg">Type the character’s first name. Guess as many times as you like.</p>';
    else if(nm.ph==='ask')body=timer+'<p class="msg">You got it!</p><p class="dim">Waiting for everyone else…</p>';
    else body='<p class="msg">'+(gotIt?'You got it!':'Not this time')+'</p><p>It was <b>'+esc(nm.a)+'</b> from '+esc(nm.mv)+'.</p>';
  }else if(st.m==='scram'&&sc){
    sig+='|'+sc.ph;
    if(sc.ph==='ask')body=timer+'<p class="dim" style="margin:.2em 0">Word '+(sc.i+1)+' of '+sc.n+' · first to unscramble it scores for your team</p><h2 style="letter-spacing:.18em;margin:.2em 0 .5em">'+esc(sc.mix)+'</h2><form id="scf"><input id="scg" maxlength="30" autocomplete="off" autocapitalize="none" placeholder="Unscrambled word"><button class="btn">Guess</button></form><p class="dim" id="gmsg">Guess as many times as you like.</p>';
    else body='<p class="msg">'+(sc.win===me.name?'You got it! +1 for Team '+tn(sc.wt):sc.win?esc(sc.win)+' got it for Team '+tn(sc.wt):'Nobody got it')+'</p><p>It was <b>'+esc(String(sc.w).toUpperCase())+'</b>.</p>';
  }else if(st.m==='sketch'&&sk){
    var me1=sk.dr===me.name;sig+='|'+sk.ph+'|'+me1;
    if(me1&&sk.ph==='intro')body='<p class="msg">You’re drawing!</p><p>Your word: <b class="peek">'+esc(sk.w)+'</b></p><p class="dim">Draw here once the TV starts the round. No letters or numbers! Get it guessed in under 30 seconds for +2.</p>';
    else if(me1&&sk.ph==='play'){if(!pad||pad.key!==key)pad={key:key,id:0,clr:0,local:[],pts:null};body=timer+'<p>Draw: <b>'+esc(sk.w)+'</b></p><div class="cvbox"><canvas id="pad"></canvas></div><div class="row"><button class="btn alt" data-a="pclr">Clear</button></div>'}
    else if(sk.ph==='play')body=timer+'<p class="msg">Guess the drawing!</p><form id="sgf"><input id="sg" maxlength="30" autocomplete="off" autocapitalize="none" placeholder="Type a guess"><button class="btn">Guess</button></form><p class="dim" id="gmsg">'+esc(sk.dr||'Someone')+' is drawing on the TV. First right guess gets a point.</p>';
    else if(sk.ph==='end')body='<p class="msg">'+(sk.win===me.name?'You got it! +1':sk.win?esc(sk.win)+' got it!':'Round over')+'</p><p>The word was <b>'+esc(sk.w)+'</b>.</p>';
    else body='<p class="msg">'+esc(sk.dr||'Someone')+' is drawing next</p><p>Get ready to type your guesses!</p>';
  }else if(st.m==='duel'&&du){
    sig+='|'+du.t+'|'+du.d+'|'+du.n;
    if(du.d)body='<p class="msg">Word finished!</p><p>Watch the TV.</p>';
    else if(t<0||t===du.t)body=timer+'<p class="msg">Your team’s guess</p><form id="guessf"><input id="gw" maxlength="5" autocapitalize="characters" autocomplete="off" placeholder="5 letters"><button class="btn">Guess</button></form><p class="dim" id="gmsg"></p>';
    else body='<p class="msg">Team '+tn(du.t)+' is guessing</p><p>Get your next word ready.</p>';
  }else if(st.m==='clue'&&cl){
    var g1=cl.gv===me.name,mine=t===cl.t,card='<div class="ccard" style="--tc:'+tc(cl.t)+'"><h2>'+esc(cl.w)+'</h2><small>'+(g1?'Don’t say':'Banned words — buzz if you hear one')+'</small><ul>'+(cl.b||[]).map(function(b){return '<li>'+esc(b)+'</li>'}).join('')+'</ul></div>';
    if(g1){sig+='|'+cl.ph+'|giver';
      if(cl.ph==='play')body=timer+(cl.m?'<p class="msg" style="color:var(--c3)">'+esc(clLine(cl))+'</p>':'')+card+'<div class="row"><button class="btn alt" data-a="pskip">Skip card</button></div><p class="dim">Your team types guesses on their phones. A right guess brings up the next card.</p>';
      else body='<p class="msg">You’re giving clues!</p><p>Your cards show up here when the TV starts the round.</p>'}
    else if(mine){sig=st.m+'|'+t+'|'+cl.ph+'|guess';
      if(cl.ph==='play')body=timer+'<p class="msg">'+esc(cl.gv||'Your clue-giver')+' is describing a word</p><p class="msg" id="cmsg" style="color:var(--c3)">'+esc(clLine(cl))+'</p><form id="cgf"><input id="cg" maxlength="30" autocomplete="off" autocapitalize="none" placeholder="Type a guess"><button class="btn">Guess</button></form><p class="dim" id="gmsg">Guess as many times as you like. A right guess moves to the next card.</p>';
      else body='<p class="msg">Your team is up!</p><p>'+esc(cl.gv||'Someone')+' will describe words. Type your guesses here once the round starts.</p>'}
    else{sig+='|'+cl.ph+'|watch';
      if(cl.ph==='play')body=timer+card+'<div class="row"><button class="btn" data-a="pbuzz">Buzz! They said a banned word</button></div>';
      else body='<p class="msg">Team '+tn(cl.t)+' is up</p><p>You’ll see the banned words here. Buzz if '+esc(cl.gv||'their clue-giver')+' says one!</p>'}
  }else body='<p class="msg">You’re in!</p><p>Watch the TV. When a game needs you, it’ll show up here.</p>';
  return{sig:sig,html:'<div class="pw">'+head+body+'</div>'};
}
function setupPad(){
  var cv=$('#pad'),r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);
  pad.cv=cv;redrawPad();
  cv.onpointerdown=function(e){e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}pad.id++;pad.pts=[];pad.local.push(pad.pts);addPt(e)};
  cv.onpointermove=function(e){if(pad.pts){e.preventDefault();addPt(e)}};
  cv.onpointerup=cv.onpointercancel=function(){flushPad(true);pad.pts=null};
}
function redrawPad(){
  var cv=pad&&pad.cv;if(!cv||!document.body.contains(cv))return;var r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1,x=cv.getContext('2d');
  x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,r.width,r.height);x.lineCap=x.lineJoin='round';x.lineWidth=Math.max(2,r.width/110);x.strokeStyle='#2a0a10';
  pad.local.forEach(function(s){x.beginPath();for(var k=0;k+1<s.length;k+=2){var px=s[k]/1000*r.width,py=s[k+1]/1000*r.height;if(!k){x.moveTo(px,py);x.lineTo(px+.1,py)}else x.lineTo(px,py)}x.stroke()});
}
var padQ=false;
function addPt(e){var r=pad.cv.getBoundingClientRect(),X=Math.round((e.clientX-r.left)/r.width*1000),Y=Math.round((e.clientY-r.top)/r.height*1000);
  X=Math.max(0,Math.min(1000,X));Y=Math.max(0,Math.min(1000,Y));if(pad.pts.length>7900)return;pad.pts.push(X,Y);redrawPad();
  if(!padQ){padQ=true;setTimeout(function(){padQ=false;flushPad()},45)}}
function flushPad(){if(!R||!pad)return;var p=pad.pts||pad.local[pad.local.length-1]||[],s=Math.max(0,p.length-200);s-=s%2;
  R.presence({draw:{r:pad.key,id:pad.id,s:s,p:p.slice(s),c:pad.clr}}).catch(function(){})}

/* ---------- snow ---------- */
(function(){var sn=document.createElement('div'),h='';sn.id='snow';for(var i=0;i<36;i++){var z=(Math.random()*.45+.25).toFixed(2);h+='<i style="left:'+(Math.random()*100).toFixed(1)+'%;width:'+z+'em;height:'+z+'em;animation-duration:'+(9+Math.random()*10).toFixed(1)+'s;animation-delay:-'+(Math.random()*19).toFixed(1)+'s;opacity:'+(.3+Math.random()*.5).toFixed(2)+'"></i>'}sn.innerHTML=h;document.body.insertBefore(sn,document.body.firstChild)})();

/* ---------- start ---------- */
room=typeof Peer==='function'||typeof mqtt!=='undefined';
var jm=/^#join-([A-Za-z]{4})$/.exec(location.hash);
if(jm){isPhone=true;net('Phone controller');phoneJoin(jm[1])}
else if(location.hash==='#phone'){becomePhone()}
else{render(true);if(room)hostStart();else net('Remote-only mode')}
}
