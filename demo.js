'use strict';
const $=id=>document.getElementById(id);
const root=$('birth-root'), sound=$('sound'), player=$('hatch-audio');
let soundOn=false;
window.WorldAudio={play(name){ if(name==='first-hatch'&&soundOn){player.currentTime=0;player.play().catch(()=>{});} }};
sound.onclick=()=>{soundOn=!soundOn;sound.setAttribute('aria-pressed',String(soundOn));sound.textContent=soundOn?'關閉孵化音效':'開啟孵化音效';if(!soundOn)player.pause();};
function hatch(){player.pause();root.innerHTML=BirthUI.view('<img class="lumi" src="assets/lumi-hero.png" alt="Lumi 孵化後的模樣">');root.querySelector('[data-birth-enter]').href='soft-life-preview.html';BirthUI.mount();}
$('hatch-reset').onclick=hatch;hatch();
const names=['記錄這一刻','目標活動數量','人物關聯','人工確認'];
const initial={text:'今天完成一份閱讀摘要，也和岑知禾練習一次訪談。',qty:1,person:false};let state,step;
const work=$('work'), next=$('next'), back=$('back'), status=$('record-status');
function draw(){
 const steps=$('steps');steps.replaceChildren(...names.map((n,i)=>{const s=document.createElement('span');s.textContent=(i+1)+' '+n;if(i===step)s.setAttribute('aria-current','step');return s;}));
 back.disabled=step===0||step===4;next.hidden=step===4;
 next.textContent=step===3?'確認這份示範紀錄':'下一步';
 if(step===0){work.innerHTML='<label for="moment">原始紀錄（範例可編輯）</label><textarea id="moment" required></textarea>'; $('moment').value=state.text;}
 if(step===1){work.innerHTML='<label for="qty">閱讀練習｜本次完成幾份摘要？</label><input type="number" id="qty" min="0" max="10" step="1" required>'; $('qty').value=state.qty;}
 if(step===2){work.innerHTML='<label><input type="checkbox" id="person"> 明確選擇岑知禾作為參與者</label><p class="hint">即使文章提到姓名，也不會自動新增參與者。</p>'; $('person').checked=state.person;}
 if(step>=3){work.innerHTML='<h3></h3><pre></pre><p></p>';work.querySelector('h3').textContent=step===3?'送出前核對':'示範完成（未儲存）';work.querySelector('pre').textContent=state.text;work.querySelector('p').textContent='閱讀摘要：'+state.qty+' 份｜'+(state.person?'參與者：岑知禾':'未指定參與者');}
}
function save(validate){
 if(step===0){const t=$('moment');state.text=t.value;if(validate&&!state.text.trim()){status.textContent='請先輸入一段紀錄。';t.focus();return false;}}
 if(step===1){const q=$('qty');if(validate&&(!q.checkValidity()||q.value==='')){status.textContent='請輸入 0 到 10 之間的整數。';q.focus();return false;}if(q.checkValidity()&&q.value!=='')state.qty=Number(q.value);}
 if(step===2)state.person=$('person').checked;
 return true;
}
function reset(){state={...initial};step=0;status.textContent='';draw();}
$('restart').onclick=reset;back.onclick=()=>{save(false);step--;status.textContent='';draw();};
next.onclick=()=>{if(!save(true))return;step++;status.textContent=step===4?'完成本次示範；資料只留在畫面，不會儲存。':'';draw();};
reset();

