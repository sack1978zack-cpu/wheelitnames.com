(() => {
  const KEY = 'wheelitnames.v1';
  const COLORS = ['#d9d5f5', '#f3d7c9', '#c8e9dc', '#f2dfaa', '#cddbf3', '#e8cee7', '#e1e5bd', '#f2c8c3', '#c5e3e8', '#ded4c7', '#d3d1ed', '#e8d9b2'];
  const vibes = {
    playful: {bright:['Merry','Mischief','Little','Lucky','Nifty','Sunny','Good Egg','Happy'],join:['&','and','+'],ends:['Club','Society','Kitchen','Corner','Collective','Hour','House','Crew'],set:['Good Company','Second Helping','Gather Round','The Nice List','A Little Bit Extra','Come On In','The Usual Place','Kindred Table','A Good Thing','Meet Me Here','The Common Room','Friendly Fire']},
    warm: {bright:['Cosy','Kindred','Golden','Gathered','Sunday','Soft','Dear','Open'],join:['&','and','+'],ends:['Table','House','Gathering','Circle','Kitchen','Company','Place','Room'],set:['Good Company','The Welcome Table','Sunday People','Gather Round','Kindred House','The Open Door','A Place Together','The Good Neighbour','Warm Welcome','Gathered Here','Little Hearth','Homefolk']},
    bold: {bright:['Wild','Electric','Lucky','Brave','Bright','Uncommon','Extra','Big'],join:['&','x','+'],ends:['Society','Club','Collective','Project','House','Studio','Union','Works'],set:['Good Trouble','Off Script','The Good Fight','Wildly Together','Bright Side Up','House of Maybe','Lucky Break','Big Small Energy','Never Ordinary','The Next Thing','Odd Company','Make Some Noise']},
    sleek: {bright:['Common','Sunday','Open','North','Still','Forma','Field','Good'],join:['&','/','+'],ends:['Studio','House','Works','Collective','Club','Table','Room','Office'],set:['Common Ground','Open House','Good Form','Field Notes','Day One','Soft Focus','North & Co.','Plain Sight','The New Standard','Side Note','Form & Field','Well Made']}
  };
  const stop = new Set('a an the and or but of for to with on in at by from my our your their its new little very very-important this that something some neighborhood neighbourhood project side tiny very important brand business app company event group club team shop market plant house name naming'.split(' '));
  const themed = {
    food:['Second Helping','Supper & Stories','The Welcome Table','Good Company','A Pinch of This','Gather Round','Supper Club Social','The Common Table','Sunday Sauce','Salt & Stories'],
    pet:['Good Dog Energy','The Wagging Club','Paws & Reflect','Little Big Paws','Best Fur Friends','The Treat Society','Wiggle Room','Pet Names, Please','Fuzzy Logic','The Loyal Few'],
    plant:['Leaf It Be','The Little Greenhouse','Aloe There','New Leaf Club','The Sprout Spot','Good Things Grow','Fern Friends','The Plant Parlour','Rooted Together','Moss & Mischief'],
    market:['The Good Find','Little Local Things','The Sunday Edit','Market Day People','Made & Found','The Neighbourhood Market','Good Things Fair','The Open Stall','Finders & Makers','The Local Loop'],
    baby:['Hello, Little One','The Name Nest','Little Light','Small Wonder','Dear Darling','A Good Beginning','The Sweet Pea List','Little Love Club','Bright Start','The New Favourite'],
    project:['Small Wonder','Good Things Ahead','The Next Thing','Little by Little','Make Room','Bright Idea Club','The Maybe Project','Good Work, Good People','Side Quest','A New Chapter'],
    event:['The Good Gathering','Meet Me There','A Little Occasion','Good Times Club','The Together Thing','Open Invitation','A Nice Day Out','The Lovely Bit','Out of Office','People, Please']
  };
  const $ = (id) => document.getElementById(id);
  const subject = $('subject'), seed = $('seed'), ideasGrid = $('ideas-grid'), shortlist = $('shortlist-list');
  let state = { vibe:'playful', ideas:[], options:[], wheelRotation:0, spinning:false, toastTimer:null, spinTimer:null, generation:0 };

  function randomInt(max){
    if (max <= 0) return 0;
    try { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % max; } catch { return Math.floor(Math.random()*max); }
  }
  function titleCase(s){return s.toLowerCase().replace(/\b([a-z])/g,m=>m.toUpperCase());}
  function normName(s){return s.trim().replace(/\s+/g,' ').replace(/[.?!]+$/,'');}
  function save(){
    try { localStorage.setItem(KEY, JSON.stringify({vibe:state.vibe,subject:subject.value,seed:seed.value,ideas:state.ideas,options:state.options})); $('saved-indicator').classList.add('is-saved'); }
    catch { $('saved-indicator').classList.add('save-warning'); }
  }
  function load(){
    try {
      const data=JSON.parse(localStorage.getItem(KEY)||'null');
      if (!data || typeof data!=='object') return false;
      if (typeof data.subject==='string') subject.value=data.subject.slice(0,90);
      if (typeof data.seed==='string') seed.value=data.seed.slice(0,40);
      if (vibes[data.vibe]) state.vibe=data.vibe;
      if (Array.isArray(data.options)) state.options=data.options.filter(x=>typeof x==='string').map(normName).filter(Boolean).slice(0,12);
      if (Array.isArray(data.ideas)) state.ideas=data.ideas.filter(x=>typeof x==='string').map(normName).filter(Boolean).slice(0,6);
      return true;
    } catch { return false; }
  }
  function setVibeButtons(){document.querySelectorAll('.vibe-chip').forEach(b=>{const active=b.dataset.vibe===state.vibe;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));});}
  function contextKey(text){
    const t=text.toLowerCase();
    if (/\b(dog|cat|puppy|kitten|pet|hamster|rabbit|bird)\b/.test(t)) return 'pet';
    if (/\b(plant|flower|garden|fern|cactus|houseplant|succulent)\b/.test(t)) return 'plant';
    if (/\b(baby|child|daughter|son|kid|newborn)\b/.test(t)) return 'baby';
    if (/\b(food|supper|dinner|restaurant|bakery|cafe|café|coffee|brunch|cook|kitchen|baking|recipe|sauce|snack|lunch)\b/.test(t)) return 'food';
    if (/\b(market|fair|stall|popup|pop-up|makers)\b/.test(t)) return 'market';
    if (/\b(event|party|festival|wedding|meetup|gathering|birthday|celebration)\b/.test(t)) return 'event';
    if (/\b(project|app|website|podcast|newsletter|startup|business|brand|shop|studio|club|team|group|company|side hustle)\b/.test(t)) return 'project';
    return '';
  }
  function makeIdeas(){
    const context=subject.value.trim() || 'something worth remembering';
    const mode=vibes[state.vibe]||vibes.playful;
    const category=contextKey(context);
    const specific=(themed[category]||[]).slice();
    const tokens=context.toLowerCase().replace(/[^a-z0-9\s'-]/g,' ').split(/\s+/).filter(w=>w.length>2&&!stop.has(w));
    let core=tokens.slice(-2).map(titleCase).join(' ');
    if (core.length>24) core=titleCase(tokens[tokens.length-1]||'Good Things');
    const personal=seed.value.split(/[,;]+/).map(s=>normName(s)).filter(Boolean).slice(0,3);
    const ideas=[];
    const add=(s)=>{s=normName(s);if(s&&s.length<=36&&!ideas.some(x=>x.toLowerCase()===s.toLowerCase()))ideas.push(s);};
    // Two contextual ideas make the batch feel grounded in what the person is naming.
    if (specific.length) {
      for (let i=0;i<2;i++) add(specific.splice(randomInt(specific.length),1)[0]);
    }
    if (core) {
      const soft=core.split(' ').slice(-2).join(' ');
      add(`${mode.bright[randomInt(mode.bright.length)]} ${soft}`);
      add(`${soft} ${mode.ends[randomInt(mode.ends.length)]}`);
      add(`${titleCase(tokens[0]||'Good')} ${mode.join[randomInt(mode.join.length)]} ${mode.bright[randomInt(mode.bright.length)]}`);
    }
    if (personal.length) {
      const word=personal[randomInt(personal.length)];
      add(`${word} & ${mode.ends[randomInt(mode.ends.length)]}`);
      add(`The ${word} ${mode.ends[randomInt(mode.ends.length)]}`);
    }
    const shuffled=mode.set.slice();
    for(let i=shuffled.length-1;i>0;i--){const j=randomInt(i+1);[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
    for(const item of shuffled)add(item);
    for(let i=0;i<mode.bright.length;i++){
      const adj=mode.bright[(i+randomInt(mode.bright.length))%mode.bright.length];
      add(`${adj} ${mode.ends[randomInt(mode.ends.length)]}`);
    }
    state.ideas=ideas.slice(0,6);
    renderIdeas();save();
    $('results-title').textContent='Pick your favourites.';
  }
  function renderIdeas(){
    ideasGrid.replaceChildren();
    state.ideas.forEach((name,i)=>{
      const button=document.createElement('button');button.type='button';button.className='idea-card'+(state.options.some(x=>x.toLowerCase()===name.toLowerCase())?' in-wheel':'');button.style.animationDelay=`${i*35}ms`;
      button.setAttribute('aria-label',`${state.options.some(x=>x.toLowerCase()===name.toLowerCase())?'Remove':'Add'} ${name} ${state.options.some(x=>x.toLowerCase()===name.toLowerCase())?'from':'to'} the wheel`);
      const label=document.createElement('span');label.className='idea-name';label.textContent=name;
      const icon=document.createElement('span');icon.className='idea-add';icon.setAttribute('aria-hidden','true');icon.textContent=state.options.some(x=>x.toLowerCase()===name.toLowerCase())?'✓':'+';
      button.append(label,icon);button.addEventListener('click',()=>toggleName(name));ideasGrid.append(button);
    });
    $('result-count').textContent=`${state.ideas.length.toString().padStart(2,'0')} IDEAS`;
  }
  function renderOptions(){
    shortlist.replaceChildren();
    $('shortlist-count').textContent=`${state.options.length} / 12`;
    $('clear-button').disabled=state.options.length===0;
    if(!state.options.length){const empty=document.createElement('div');empty.className='empty-list';empty.innerHTML='<span aria-hidden="true">✳</span>Your best ideas will gather here.<br>Tap a name or add your own below.';shortlist.append(empty);}
    else state.options.forEach((name,i)=>{
      const row=document.createElement('div');row.className='shortlist-row';
      const dot=document.createElement('span');dot.className='row-color';dot.style.setProperty('--row-color',COLORS[i%COLORS.length]);
      const label=document.createElement('span');label.className='row-name';label.textContent=name;
      const remove=document.createElement('button');remove.type='button';remove.className='remove-name';remove.textContent='×';remove.setAttribute('aria-label',`Remove ${name}`);remove.addEventListener('click',()=>removeName(name));
      row.append(dot,label,remove);shortlist.append(row);
    });
    $('shortlist-hint').textContent=state.options.length<2?'Add at least two names to give the wheel a choice.':`${state.options.length} names in the mix. One spin, one very good decision.`;
    $('spin-button').disabled=state.options.length<2||state.spinning;
    $('wheel-status').textContent=state.spinning?'THE WHEEL IS TURNING':state.options.length<2?'READY WHEN YOU ARE':'ALL CONTENDERS IN';
    renderIdeas();drawWheel();save();
  }
  function toggleName(name){
    if(state.spinning)return;
    const idx=state.options.findIndex(x=>x.toLowerCase()===name.toLowerCase());
    if(idx>=0){state.options.splice(idx,1);showToast(`${name} taken off the wheel`);}
    else if(state.options.length>=12){showToast('The wheel holds 12 names max. Clear one to make room.');return;}
    else{state.options.push(name);showToast(`${name} added to the wheel`);}
    hideWinner();renderOptions();
  }
  function removeName(name){state.options=state.options.filter(x=>x.toLowerCase()!==name.toLowerCase());hideWinner();renderOptions();showToast('Contender removed');}
  function drawWheel(){
    const canvas=$('wheel'),ctx=canvas.getContext('2d');if(!ctx)return;
    const size=canvas.width,c=size/2,r=size/2-5;ctx.clearRect(0,0,size,size);
    const names=state.options;
    if(!names.length){
      ctx.beginPath();ctx.arc(c,c,r,0,Math.PI*2);ctx.fillStyle='#f1eff8';ctx.fill();ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=5;ctx.stroke();
      for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4;ctx.beginPath();ctx.moveTo(c,c);ctx.lineTo(c+Math.cos(a)*r,c+Math.sin(a)*r);ctx.strokeStyle='rgba(122,111,174,.12)';ctx.lineWidth=2;ctx.stroke();}
      ctx.fillStyle='#aaa4c7';ctx.font='600 18px "DM Sans",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('YOUR NAMES',c,c-r*.60);
      ctx.fillStyle='#8e89a8';ctx.font='500 14px "DM Sans",sans-serif';ctx.fillText('will land here',c,c-r*.45);canvas.style.transform='rotate(0deg)';return;
    }
    const step=Math.PI*2/names.length, start=-Math.PI/2;
    names.forEach((name,i)=>{
      const a=start+i*step,b=a+step;
      ctx.beginPath();ctx.moveTo(c,c);ctx.arc(c,c,r,a,b);ctx.closePath();ctx.fillStyle=COLORS[i%COLORS.length];ctx.fill();ctx.strokeStyle='rgba(255,255,255,.88)';ctx.lineWidth=4;ctx.stroke();
      const mid=a+step/2;ctx.save();ctx.translate(c+Math.cos(mid)*r*.64,c+Math.sin(mid)*r*.64);ctx.rotate(mid+Math.PI/2);
      let label=name;ctx.font='700 16px "DM Sans",sans-serif';while(label.length>11&&ctx.measureText(label).width>Math.max(50,r*.6)){label=label.slice(0,-1);}if(label!==name)label=label.trimEnd()+'…';
      ctx.fillStyle='#34324f';ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='rgba(255,255,255,.35)';ctx.shadowBlur=4;ctx.fillText(label,0,0);ctx.restore();
    });
    ctx.beginPath();ctx.arc(c,c,24,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,.88)';ctx.fill();ctx.strokeStyle='rgba(108,97,165,.18)';ctx.lineWidth=2;ctx.stroke();
    canvas.style.transform=`rotate(${state.wheelRotation}deg)`;
  }
  function hideWinner(){ $('winner-callout').classList.remove('visible'); if(state.spinTimer){clearTimeout(state.spinTimer);state.spinTimer=null;} }
  function spin(){
    if(state.options.length<2||state.spinning)return;
    hideWinner();state.spinning=true;$('spin-button').disabled=true;$('wheel-status').textContent='THE WHEEL IS TURNING';
    const count=state.options.length,index=randomInt(count),segment=360/count,center=(index+.5)*segment;
    const current=state.wheelRotation;
    const normalized=((360-center-(current%360))+360)%360;
    const final=current+(6+randomInt(3))*360+normalized;
    const canvas=$('wheel');canvas.style.transition='transform 5.2s cubic-bezier(.12,.78,.18,1)';
    requestAnimationFrame(()=>{canvas.style.transform=`rotate(${final}deg)`;});
    state.spinning=true;
    state.spinTimer=setTimeout(()=>{
      state.wheelRotation=final%360;state.spinning=false;canvas.style.transition='none';canvas.style.transform=`rotate(${state.wheelRotation}deg)`;
      $('spin-button').disabled=false;$('wheel-status').textContent='THE WHEEL HAS SPOKEN';
      const winner=state.options[index];const callout=$('winner-callout');callout.textContent=`It’s ${winner}! ✨`;callout.classList.add('visible');
      showToast(`The wheel chose ${winner}!`);renderOptions();
      // renderOptions redraws at the final orientation; keep the winner callout visible.
      callout.textContent=`It’s ${winner}! ✨`;callout.classList.add('visible');
    },5350);
  }
  function showToast(message){const el=$('toast');el.textContent=message;el.classList.add('show');clearTimeout(state.toastTimer);state.toastTimer=setTimeout(()=>el.classList.remove('show'),2500);}
  async function copyText(text,success){
    try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(text);else{const t=document.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();document.execCommand('copy');t.remove();}showToast(success);}
    catch{showToast('Could not copy right now — try Save as text instead.');}
  }
  function updateCount(){ $('char-count').textContent=`${subject.value.length} / 90`; }
  function handleGenerate(){if(state.spinning)return;state.generation++;$('generate-button').classList.add('pressed');setTimeout(()=>$('generate-button').classList.remove('pressed'),180);makeIdeas();showToast('A fresh little batch, just for you.');}

  // Restore the last local session, or offer a useful first example immediately.
  const restored=load();setVibeButtons();updateCount();
  if(!state.ideas.length)makeIdeas();else renderIdeas();
  renderOptions();
  document.querySelectorAll('.vibe-chip').forEach(button=>button.addEventListener('click',()=>{state.vibe=button.dataset.vibe;setVibeButtons();save();}));
  $('generate-button').addEventListener('click',handleGenerate);$('reroll-button').addEventListener('click',handleGenerate);
  subject.addEventListener('input',()=>{updateCount();save();});seed.addEventListener('input',save);
  subject.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();handleGenerate();}});
  $('add-form').addEventListener('submit',e=>{e.preventDefault();if(state.spinning)return;const input=$('custom-name'),name=normName(input.value);if(!name)return;if(state.options.some(x=>x.toLowerCase()===name.toLowerCase())){showToast('That name is already on the wheel.');input.select();return;}if(state.options.length>=12){showToast('The wheel holds 12 names max. Clear one to make room.');return;}input.value='';state.options.push(name);hideWinner();renderOptions();showToast('Your contender is on the wheel.');});
  $('clear-button').addEventListener('click',()=>{if(state.spinning)return;state.options=[];hideWinner();state.wheelRotation=0;renderOptions();showToast('A fresh start for the wheel.');});
  $('spin-button').addEventListener('click',spin);
  $('share-button').addEventListener('click',async()=>{if(!state.options.length){showToast('Add a few names before sharing your list.');return;}const text=`Our name shortlist ✳\n\n${state.options.map((n,i)=>`${i+1}. ${n}`).join('\n')}\n\nMade with Wheel It Names`;if(navigator.share){try{await navigator.share({title:'Our name shortlist',text});}catch(e){if(e.name!=='AbortError')copyText(text,'Shortlist copied to clipboard.');}}else copyText(text,'Shortlist copied to clipboard.');});
  $('download-button').addEventListener('click',()=>{if(!state.options.length){showToast('Add a few names before saving your list.');return;}const content=`Wheel It Names — your shortlist\n${'—'.repeat(34)}\n\n${state.options.map((n,i)=>`${i+1}. ${n}`).join('\n')}\n\nIdeas stay on your device.\n`;const blob=new Blob([content],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='my-name-shortlist.txt';a.click();URL.revokeObjectURL(url);showToast('Your shortlist is saved.');});
  window.addEventListener('resize',()=>{if(!state.spinning)drawWheel();});
})();
