// 재생기 하나로 파일 하나를 튼다(아이폰·카톡 브라우저에서 끊기지 않게)
const P=window.PAGE,au=new Audio(),go=document.querySelector('#go'),its=[...document.querySelectorAll('.it')],LB='▶ 전체 듣고 따라 말하기';
let tick=null;const mark=i=>its.forEach((b,k)=>b.classList.toggle('now',k===i));
function reset(){clearInterval(tick);mark(-1);go.classList.remove('on');go.textContent=LB;au.onended=null}
function play(src){au.pause();au.src=src;au.play().catch(()=>{})}
its.forEach((b,i)=>b.onclick=()=>{reset();mark(i);play('../audio/'+(b.dataset.a)+'.mp3');au.onended=()=>mark(-1)});
go.textContent=LB;go.onclick=()=>{if(go.classList.contains('on')){au.pause();reset();return}
reset();go.classList.add('on');go.textContent='■ 멈추기';play('../audio/c_'+P.id+'.mp3');au.onended=reset;let last=-1;
tick=setInterval(()=>{const t=au.currentTime,s=P.times.find(s=>t>=s[0]&&t<=s[1]),i=s?s[2]:-1;if(i!==last){last=i;mark(i);if(i>=0)its[i].scrollIntoView({block:'nearest',behavior:'smooth'})}},80)};