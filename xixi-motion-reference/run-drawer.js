(function(){
  const R=window.runTraceIcons||{},D=window.detailTracedIcons||{};
  const word=(key,label)=>R[key]?'<span class="rd-wordmark"><span class="rd-sr">'+label+'</span>'+R[key]+'</span>':label;
  const icon=(name)=>{
    if(R[name])return R[name];const shared={privacy:'lock',edit:'edit',share:'share',photo:'skin',video:'video',plane:'plane'}[name];if(shared&&D[shared])return D[shared];
    const paths={
      run:'<circle cx="15.7" cy="3.4" r="2.1" fill="currentColor" stroke="none"/><path d="m4.1 9.9 4.2-2.8 4.5 1.2 2.4 3.2 3.7-2.7M12.6 8.2l-3.3 5.4 4 2.6-2.7 4.6M9.5 13.5l-4.5 7" stroke-width="2.7"/>',
      locate:'<circle cx="12" cy="12" r="6.6" stroke-width="2.3"/><circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none"/><path d="M12 1.9v3.6M12 18.5v3.6M1.9 12h3.6m13 0h3.6" stroke-width="2.3" stroke-linecap="butt"/>',
      music:'<path d="M7.8 4.3h12.1v12.9h-2v-9H9.8v10H7.8z" fill="currentColor" stroke="none"/><ellipse cx="6.8" cy="18.1" rx="3.2" ry="3.0" fill="currentColor" stroke="none"/><ellipse cx="16.9" cy="17.4" rx="3.1" ry="3.0" fill="currentColor" stroke="none"/>',
      lock:'<path d="M7 10.5V7.5a5.2 5.2 0 0 1 9.6-2.7" stroke-width="2.7"/><path d="M4 9h16v13H4z" fill="currentColor" stroke="none"/><rect x="10.5" y="13.5" width="3" height="4" fill="#48434e" stroke="none"/>',
      settings:'<path fill-rule="evenodd" d="m12 2 9 5v10l-9 5-9-5V7zm0 6.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 1 0 0-7.6" fill="currentColor" stroke="none"/>',
      pause:'<path d="M4 3.4h5v17.2H4zM15 3.4h5v17.2h-5z" fill="currentColor" stroke="none"/>',
      stop:'<rect x="4.8" y="4.8" width="14.4" height="14.4" rx=".5" fill="currentColor" stroke="none"/>',
      edit:'<path d="m4 17 11-11 5 5-11 11H4zM13 8l5 5M4 23h17"/>',
      share:'<path d="M13 3h8v8m0-8L9 15M18 14v7H3V6h7"/>',
      photo:'<rect x="3" y="4" width="18" height="15" rx="1"/><path d="m4 16 5-6 4 4 3-3 4 5"/><circle cx="16" cy="8" r="1.3" fill="currentColor" stroke="none"/>',
      play:'<path d="M6.4 4.5Q6.4 3.2 7.6 3.9L21 11Q22.2 11.8 21 12.6L7.6 20.1Q6.4 20.8 6.4 19.5Z" fill="currentColor" stroke="none"/>',
      heart:'<path d="M12 21 3.6 12.6a5.25 5.25 0 1 1 7.5-7.35l.9.92.9-.92a5.25 5.25 0 1 1 7.5 7.35z" fill="currentColor" stroke="none"/>'
    };
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name]+'</svg>';
  };
  window.renderRunDrawer=function({expanded=false,countdown=false}={}){
    return `<section class="run-drawer-root${expanded?' rd-open':''}${countdown?' rd-counting':''}" data-expanded="${expanded}">
      <div class="rd-map"><img src="./ui-assets/${countdown?'run-map-ready':'run-map-world'}.svg?v=7.3.1" alt="非地理定位的示意运动路线" draggable="false">
        <button class="rd-head-chip" type="button" data-rd-action="back">${icon('run')} <span class="traced-type traced-outdoor-run">户外跑步</span></button>
        <span class="rd-gps">GPS <i></i><i></i><i></i><span class="rd-gps-heart">${icon('heart')}</span></span>
        <button class="rd-live-chip" type="button" data-rd-action="toggle"><span class="rd-badge">保</span>${word('live','运动实况')}</button>
        <div class="rd-countdown-number" role="status" aria-live="polite" aria-label="开始倒计时"></div>
        <button class="rd-locate" type="button" aria-label="定位" data-rd-action="定位">${icon('locate')}</button>
      </div>
      <section class="rd-sheet" aria-label="运动数据" ${countdown?'inert':''}>
        <button class="rd-handle" type="button" aria-label="展开或收起运动数据" aria-expanded="${expanded}"><i></i></button>
        <button class="rd-mini" type="button" aria-label="展开运动数据" tabindex="${expanded?-1:0}" ${expanded?'inert':''}><span><strong data-rd-value="km">2.51</strong><small><span class="traced-type traced-total-distance">总距离</span></small></span><span><strong data-rd-value="time">18:00</strong><small><span class="traced-type traced-total-time">总时长</span></small></span><span><strong data-rd-value="pace">07′10″</strong><small><span class="traced-type traced-live-pace">实时配速</span></small></span></button>
        <div class="rd-content" ${expanded?'':'inert'}>
          <button class="rd-music" data-rd-action="默认音乐" type="button"><span>${icon('music')}</span><div>${word('music-title','默认音乐')} <svg class="rd-chevron" viewBox="0 0 10 16" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M2 2l6 6-6 6"/></svg><small>让音乐陪伴你的每一次运动</small></div></button>
          <div class="rd-distance"><strong data-rd-value="km">2.51</strong><small><span class="traced-type traced-total-distance">总距离</span></small></div>
          <div class="rd-metrics"><div><strong data-rd-value="time">18:00</strong><small><span class="traced-type traced-total-time">总时长</span></small></div><div><strong data-rd-value="pace">07′10″</strong><small><span class="traced-type traced-live-pace">实时配速</span></small></div><div><strong data-rd-value="kcal">141</strong><small><span class="traced-type traced-total-burn">总消耗</span></small></div><div><strong><span data-rd-value="hr">144</span> <span class="rd-heart">${icon('heart')}</span></strong><small><span class="traced-type traced-live-heart">实时心率</span></small></div></div>
          <div class="rd-dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          <div class="rd-controls"><button type="button" data-rd-action="锁屏" aria-label="锁屏">${icon('lock')}</button><button type="button" class="rd-pause" data-rd-action="pause" aria-label="暂停运动">${icon('pause')}</button><div class="rd-pause-group" inert><div class="rd-end-tip" role="status">90 分钟后记录自动结束</div><button type="button" class="rd-stop" data-rd-action="stop" aria-label="长按结束运动">${icon('stop')}<svg class="rd-stop-ring" viewBox="0 0 100 100" fill="none" aria-hidden="true"><circle cx="50" cy="50" r="46" pathLength="100"/></svg></button><button type="button" class="rd-resume" data-rd-action="resume" aria-label="继续运动">${icon('play')}</button></div><button type="button" data-rd-action="运动设置" aria-label="运动设置">${icon('settings')}</button></div>
        </div>
      </section>
      <section class="rd-result" inert aria-label="运动结束回顾">
        <header class="rd-result-header"><button type="button" data-rd-action="complete"><span class="traced-type traced-complete">完成</span></button><div><button aria-label="隐私" data-rd-action="隐私" type="button">${icon('privacy')} 隐私</button><button aria-label="编辑" data-rd-action="编辑" type="button">${icon('edit')}</button><button aria-label="分享" data-rd-action="分享运动" type="button">${icon('share')}</button></div></header>
        <div class="rd-result-scroll"><div class="rd-result-profile"><span>${icon('run')}</span><div>户外跑步<small>运动回顾</small></div></div>
        <div class="rd-result-distance"><b>${icon('run')} <span class="traced-type traced-outdoor-run">户外跑步</span></b><strong><span data-rd-value="km">2.51</span> <small>公里</small></strong></div>
        <figure class="rd-result-map" aria-label="地图设计参考：同一张虚构地图与运动路线"><img src="./ui-assets/run-map-world.svg?v=7.3.1" alt="非地理定位的示意运动路线" draggable="false"><div><button data-rd-action="皮肤" type="button">${icon('photo')}<small>皮肤</small></button><button data-rd-action="视频" type="button">${icon('video')}<small>视频</small></button></div><span class="rd-map-legend" aria-label="配速色阶示意"><span>慢</span><i></i><span>快</span></span></figure>
        <section class="rd-result-data"><h3><span class="traced-type traced-sport-data">运动数据</span> <button data-rd-action="查看详情" type="button">查看详情</button></h3><div><span>训练时长<strong data-rd-value="time">18:00</strong></span><span>实时配速<strong data-rd-value="pace">07′10″</strong></span><span>运动消耗<strong><span data-rd-value="kcal">141</span> <small>千卡</small></strong></span><span>总时长<strong data-rd-value="total">18:00</strong></span><span>运动负荷<strong data-rd-value="load">27</strong></span><span>爬升高度<strong><span data-rd-value="elev">6</span> <small>米</small></strong></span><span>平均步频<strong data-rd-value="cad">164</strong></span><span>平均步幅<strong><span data-rd-value="stride">0.85</span> <small>米</small></strong></span></div></section></div>
        <footer class="rd-result-footer"><button type="button" data-rd-action="发布动态">${icon('plane')} 发布动态</button><button type="button" data-rd-action="分享运动">${icon('share')} 分享运动</button></footer>
      </section>
    </section>`;
  };
  window.initRunDrawer=function(container,{countdown=false,onBack=()=>{},onInfo=()=>{},onChange=()=>{},onComplete=()=>{}}={}){
    const root=container.matches('.run-drawer-root')?container:container.querySelector('.run-drawer-root');
    if(!root)return;
    if(root.__rdInitialized)return root.__rdInitialized;
    const sheet=root.querySelector('.rd-sheet'), handle=root.querySelector('.rd-handle'), mini=root.querySelector('.rd-mini'), content=root.querySelector('.rd-content');
    let expanded=root.dataset.expanded==='true',drag=null,swallowUntil=0,paused=false,visible=0,ending=false,hold=null,endTimer=null,countdownTimer=null,counting=!!countdown;
    const pauseGroup=root.querySelector('.rd-pause-group'),pauseButton=root.querySelector('.rd-pause'),stopButton=root.querySelector('.rd-stop'),result=root.querySelector('.rd-result'),tip=root.querySelector('.rd-end-tip');
    const S=window.XixiScenario;let lastRun=null;const updateValues=r=>{const vals={km:S.km(r),time:S.duration(r.secs,false),total:S.duration(r.total,false),pace:S.pace(r.pace),kcal:r.kcal,hr:r.hr,load:r.load,elev:r.elev,cad:r.cad,stride:r.stride.toFixed(2)};for(const el of root.querySelectorAll("[data-rd-value]")){const v=String(vals[el.dataset.rdValue]??"");if(el.textContent!==v)el.textContent=v;}};let ticker=null;const startClock=()=>{S.begin();lastRun=S.snapshot();updateValues(lastRun);ticker=setInterval(()=>{if(!ending&&!paused&&!counting){lastRun=S.snapshot();updateValues(lastRun);if(lastRun.secs>=1199)pauseState(true)}},1000)};
    const pauseState=value=>{if(ending||counting||paused===value)return;if(!value&&lastRun.secs>=1199){tip.textContent="已达到本次训练时长上限";return;}paused=value;if(paused){S.pause();lastRun=S.snapshot();updateValues(lastRun)}else S.resume();root.classList.toggle('rd-paused',paused);pauseGroup.inert=!paused;pauseButton.inert=paused;tip.textContent=lastRun.secs>=1199?'已达到本次训练时长上限':'90 分钟后记录自动结束';};
    const cancelHold=()=>{if(hold!==null){clearTimeout(hold);hold=null;}stopButton.classList.remove('rd-holding');};
    function endRun(){if(ending||counting)return;cancelHold();lastRun=S.finish();updateValues(lastRun);clearInterval(ticker);ending=true;drag=null;root.classList.remove('rd-dragging');root.classList.add('rd-ending');sheet.inert=true;root.querySelector('.rd-map').inert=true;endTimer=setTimeout(()=>{if(!root.isConnected)return;root.classList.add('rd-ended');result.inert=false;result.querySelector('.rd-result-scroll').scrollTop=0;},1150);}
    stopButton.addEventListener('pointerdown',e=>{if(ending||!paused||e.button!==0)return;e.preventDefault();try{stopButton.setPointerCapture(e.pointerId)}catch(_){}cancelHold();stopButton.classList.add('rd-holding');hold=setTimeout(endRun,1200);});
    stopButton.addEventListener('pointerup',()=>{if(ending)return;cancelHold();tip.textContent='长按结束运动';});
    stopButton.addEventListener('pointercancel',cancelHold);
    stopButton.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();endRun();}});
    const length=()=>{const h=root.clientHeight; return [Math.max(98,Math.min(148,h*.156)),Math.max(100,h-Math.max(85,h*.124))]};
    function paint(h){const [min,max]=length();visible=Math.max(min,Math.min(max,h));const p=(visible-min)/Math.max(1,max-min);root.style.setProperty('--rd-visible',visible+'px');root.style.setProperty('--rd-progress',p);root.style.setProperty('--rd-mini-opacity',Math.max(0,1-p*3));root.style.setProperty('--rd-content-opacity',Math.min(1,Math.max(0,(p-.1)*1.8)));root.style.setProperty('--rd-map-shift',(-27*p)+'%');root.style.setProperty('--rd-map-scale',String(1-.16*p));root.style.setProperty('--rd-camera-scale',String(1.84-.16*p));root.style.setProperty('--rd-camera-shift',(-4-16*p)+'%');root.style.setProperty('--rd-live-shift',(-1*p)+'%');}
    function snap(value,notify=true){if(ending)return;const prev=expanded;expanded=!!value;root.dataset.expanded=String(expanded);root.classList.toggle('rd-open',expanded);handle.setAttribute('aria-expanded',String(expanded));if(expanded&&document.activeElement===mini)handle.focus({preventScroll:true});if(!expanded&&content.contains(document.activeElement))handle.focus({preventScroll:true});mini.tabIndex=expanded?-1:0;mini.inert=expanded;content.inert=!expanded;paint(length()[expanded?1:0]);root.scrollTop=0;sheet.scrollTop=0;container.scrollTop=0;if(prev!==expanded&&notify)onChange(expanded);}
    const stop=e=>{if(!drag||drag.id!==e.pointerId)return;const dx=drag.startY-e.clientY,elapsed=Math.max(1,performance.now()-drag.start);const changed=drag.moved;root.classList.remove('rd-dragging');if(changed){swallowUntil=Date.now()+300;const [min,max]=length();const p=(visible-min)/(max-min);const quick=Math.abs(dx)>28&&Math.abs(dx/elapsed)>.25;snap(quick?dx>0:(p>.5));}else snap(expanded,false);drag=null;};
    sheet.addEventListener('pointerdown',e=>{if(ending||counting||e.button!==0||e.target.closest('[data-rd-action]'))return;drag={id:e.pointerId,startY:e.clientY,startH:visible,start:performance.now(),moved:false};try{e.target.setPointerCapture(e.pointerId)}catch(_){}});
    sheet.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const offset=drag.startY-e.clientY;if(!drag.moved&&Math.abs(offset)>6){drag.moved=true;root.classList.add('rd-dragging');try{sheet.setPointerCapture(e.pointerId)}catch(_){}}if(drag.moved){e.preventDefault();paint(drag.startH+offset);}});
    sheet.addEventListener('pointerup',stop);sheet.addEventListener('pointercancel',stop);
    root.addEventListener('click',e=>{if(counting){const b=e.target.closest('button');if(b?.dataset.rdAction==='back')onBack();return}if(Date.now()<swallowUntil){e.preventDefault();e.stopPropagation();return;}const b=e.target.closest('button');if(!b)return;if(b===handle||b===mini||b.dataset.rdAction==='toggle')snap(!expanded);else if(b.dataset.rdAction==='back')onBack();else if(b.dataset.rdAction==='pause'){pauseState(true);}else if(b.dataset.rdAction==='resume'){pauseState(false);}else if(b.dataset.rdAction==='stop'){if(!ending)tip.textContent='长按结束运动';}else if(b.dataset.rdAction==='complete'){observer.disconnect();onComplete();}else if(b.dataset.rdAction)onInfo(b.dataset.rdAction);});
    handle.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();snap(e.key==='ArrowUp');}});
    const observer=new ResizeObserver(()=>{if(!drag)snap(expanded,false);});observer.observe(root);
    const api={setExpanded:value=>snap(value,false),getExpanded:()=>expanded,destroy:()=>{observer.disconnect();cancelHold();clearTimeout(endTimer);clearTimeout(countdownTimer);clearInterval(ticker)}};
    root.__rdInitialized=api;snap(expanded,false);
    if(counting){
      const el=root.querySelector('.rd-countdown-number'),targetMap=root.querySelector('.rd-map>img');
      const zero={km:'0.00',time:'00:00',total:'00:00',pace:"–′––″",kcal:'0',hr:'--'};
      for(const x of root.querySelectorAll('[data-rd-value]'))if(zero[x.dataset.rdValue]!==undefined)x.textContent=zero[x.dataset.rdValue];
      const started=performance.now();
      let shown=0;
      function tickCountdown(){
        if(!root.isConnected)return;
        const elapsed=performance.now()-started,n=3-Math.floor(elapsed/1000);
        if(n<=0){counting=false;root.classList.remove('rd-counting');el.innerHTML='';el.setAttribute('aria-label','运动开始');targetMap.src='./ui-assets/run-map-world.svg?v=7.3.1';sheet.inert=false;startClock();snap(true);return}
        if(n!==shown){shown=n;el.innerHTML=window.runCountdownDigits?.[String(n)]||'<b>'+n+'</b>';el.setAttribute('aria-label','倒计时 '+n);el.classList.remove('rd-count-pop');void el.offsetWidth;el.classList.add('rd-count-pop')}
        countdownTimer=setTimeout(tickCountdown,Math.max(10,1000-(elapsed%1000)));
      }
      tickCountdown();
    }else startClock();
    return api;
  };
})();
