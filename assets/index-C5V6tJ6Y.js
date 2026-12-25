(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))e(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&e(l)}).observe(document,{childList:!0,subtree:!0});function o(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function e(i){if(i.ep)return;i.ep=!0;const a=o(i);fetch(i.href,a)}})();const O={displayName:"야근 시급 영수증",subtitle:"살까 말까 30초 노동시간 판독기",makerFooter:"불편해서만듦 · 야근 시급 영수증"},Ie=4.345,Me=5,pe=8,Z=10,re={chickenPrice:22e3,americanoPrice:4500},G={monthlySalaryMan:300,weeklyWorkHours:45,commuteMinutes:60,includeCommute:!0},Te=[250,300,350,450],W=[{id:"airpods",name:"에어팟 프로",price:329e3,tone:"blue",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 1 16 0"/><path d="M4 13v4a2 2 0 0 0 2 2h1a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1H4Z"/><path d="M20 13v4a2 2 0 0 1-2 2h-1a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3Z"/></svg>'},{id:"iphone",name:"최신 아이폰",price:155e4,tone:"indigo",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 5.5h3"/><circle cx="12" cy="18" r="0.8" fill="currentColor"/></svg>'},{id:"omakase",name:"오마카세",price:15e4,tone:"mint",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="13" rx="8" ry="4"/><path d="M4 13v2.5C4 17.7 7.6 19.5 12 19.5s8-1.8 8-4V13"/><path d="M8.5 10.5c1.2-1 5.8-1 7 0"/></svg>'},{id:"wallet",name:"명품 카드지갑",price:68e4,tone:"rose",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10.5h18"/><path d="M15.5 14.5h2"/></svg>'},{id:"delivery",name:"배달 야식",price:28e3,tone:"amber",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16"/><path d="M5 11a7 7 0 0 1 14 0"/><path d="M6 11v5a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-5"/><path d="M12 4v1.5"/></svg>'},{id:"hotel",name:"호캉스",price:28e4,tone:"teal",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7"/><path d="M3 14h18"/><path d="M7 9V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/></svg>'},{id:"concert",name:"콘서트 VIP",price:198e3,tone:"violet",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.5a1.5 1.5 0 0 0 0 3V15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.5a1.5 1.5 0 0 0 0-3V9Z"/><path d="M10 7v10"/></svg>'},{id:"laptop",name:"노트북",price:189e4,tone:"slate",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19h20"/></svg>'}],se=[{id:"coffee",badge:"가벼운 커피값",minHours:0,accentColor:"#00B493",softBg:"#E8F8F4",textColor:"#008B72",oneLiner:"오늘 조금만 집중하면 가볍게 커버 가능한 소소한 소비예요.",receiptLine:"이 정도는 스트레스 해소 비용으로 인정!"},{id:"halfday",badge:"반차 한 번",minHours:4,accentColor:"#3182F6",softBg:"#EBF3FE",textColor:"#1B64DA",oneLiner:"반차에서 하루 정도 집중 노동이 필요해요. 꼭 필요한지 한 번만 더 생각해요.",receiptLine:"장바구니에 하루만 재워두고 다시 보기 추천!"},{id:"weekend",badge:"주말 반납각",minHours:12,accentColor:"#D97706",softBg:"#FEF3DC",textColor:"#B45309",oneLiner:"소중한 주말 특근을 통째로 갈아 넣어야 나오는 금액이에요.",receiptLine:"결제 버튼 누르기 전, 야근 캘린더부터 확인하세요."},{id:"halfsalary",badge:"월급 반 토막",minHours:32,accentColor:"#F04452",softBg:"#FFECEE",textColor:"#D92D3E",oneLiner:"일주일 넘는 야근과 출퇴근이 통째로 사라지는 중대형 지출이에요.",receiptLine:"잠깐 멈춤! 72시간 냉각기 필수 구간입니다."},{id:"soul",badge:"영혼 갈아넣기",minHours:80,accentColor:"#C81E3A",softBg:"#FFE4E8",textColor:"#A6142D",oneLiner:"몇 주치 노동과 야근 영혼을 통째로 바쳐야 하는 초대형 결제예요.",receiptLine:"카드 꺼내기 전 심호흡 3번… 진짜 사시겠습니까?"}];function E(n,t,o){return Number.isFinite(n)?Math.min(o,Math.max(t,n)):t}function z(n){return{monthlySalaryMan:Math.round(E(Number(n?.monthlySalaryMan??300),50,5e3)),weeklyWorkHours:Math.round(E(Number(n?.weeklyWorkHours??45),10,90)),commuteMinutes:Math.round(E(Number(n?.commuteMinutes??60),0,240)),includeCommute:typeof n?.includeCommute=="boolean"?n.includeCommute:!0}}function $e(n){const t=z(n),o=t.monthlySalaryMan*1e4,e=t.includeCommute?t.commuteMinutes/60*Me:0,i=Math.max(1,t.weeklyWorkHours+e),a=i*Ie,l=Math.max(1,Math.round(o/a)),m=l*pe;return{monthlySalaryWon:o,weeklyCommuteHours:e,weeklyTotalHours:i,monthlyTotalHours:a,realHourlyWage:l,dailyLaborValue:m}}function xe(n){let t=se[0];for(const o of se)n>=o.minHours&&(t=o);return t}function Le(n){const t=Math.max(0,n);return{chickenCount:t/re.chickenPrice,americanoCount:t/re.americanoPrice}}function ge(n,t,o){const e=Math.max(100,Math.round(t)),i=$e(o),a=e/i.realHourlyWage;let l=Math.floor(a),m=Math.round((a-l)*60);m>=60&&(l+=1,m=0);const g=Math.round(a/pe*10)/10,c=xe(a),d=Le(e);return{itemName:n.trim()||"사고 싶은 물건",itemPrice:e,metrics:i,totalHours:a,hours:l,minutes:m,overtimeDays:g,stage:c,comparison:d}}function $(n){return`${Math.round(n).toLocaleString("ko-KR")}원`}function A(n){return`₩${Math.round(n).toLocaleString("ko-KR")}`}function Y(n,t){return`${n.toLocaleString("ko-KR")}시간 ${t}분`}function _(n){return`${n.toFixed(1)}일치`}function x(n){if(n>=100)return Math.round(n).toLocaleString("ko-KR");const t=Math.round(n*10)/10;return Number.isInteger(t)?t.toLocaleString("ko-KR"):t.toFixed(1)}function Pe(n){const t=n.getFullYear(),o=String(n.getMonth()+1).padStart(2,"0"),e=String(n.getDate()).padStart(2,"0");return`${t}.${o}.${e}`}function fe(n){const t=n.getFullYear(),o=String(n.getMonth()+1).padStart(2,"0"),e=String(n.getDate()).padStart(2,"0");return`${t}${o}${e}`}function Fe(n){const t=new Date(n),o=String(t.getMonth()+1).padStart(2,"0"),e=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),a=String(t.getMinutes()).padStart(2,"0");return`${o}.${e} ${i}:${a}`}const L=1080,j=1350,f='"Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif';function J(n){const t=Y(n.hours,n.minutes),o=_(n.overtimeDays),e=x(n.comparison.chickenCount),i=x(n.comparison.americanoCount);return[`[야근 시급 영수증 · ${n.stage.badge}]`,`${n.itemName} (${$(n.itemPrice)}) 사려면`,`내 진짜 노동 ${t} (야근 ${o}) 필요함…`,`내 진짜 시급 ${A(n.metrics.realHourlyWage)}/시간 기준`,`이거 1번 참으면 치킨 ${e}마리 / 아메리카노 ${i}잔!`,`"${n.stage.receiptLine}"`,O.makerFooter].join(`
`)}function R(n,t,o,e,i,a){const l=Math.min(a,e/2,i/2);n.beginPath(),n.moveTo(t+l,o),n.lineTo(t+e-l,o),n.quadraticCurveTo(t+e,o,t+e,o+l),n.lineTo(t+e,o+i-l),n.quadraticCurveTo(t+e,o+i,t+e-l,o+i),n.lineTo(t+l,o+i),n.quadraticCurveTo(t,o+i,t,o+i-l),n.lineTo(t,o+l),n.quadraticCurveTo(t,o,t+l,o),n.closePath()}function le(n,t,o,e,i,a,l,m){const g=Math.floor(e/l),c=e/g,d=o+i;n.beginPath(),n.moveTo(t+a,o),n.lineTo(t+e-a,o),n.quadraticCurveTo(t+e,o,t+e,o+a),n.lineTo(t+e,d-m);for(let y=g;y>0;y-=1){const s=t+y*c,u=s-c/2,p=s-c;n.lineTo(u,d),n.lineTo(p,d-m)}n.lineTo(t,o+a),n.quadraticCurveTo(t,o,t+a,o),n.closePath()}function ce(n,t,o,e){n.save(),n.strokeStyle="#D5DCE4",n.lineWidth=3,n.setLineDash([12,10]),n.beginPath(),n.moveTo(t,e),n.lineTo(o,e),n.stroke(),n.restore()}function P(n,t,o){if(n.measureText(t).width<=o)return t;let e=t;for(;e.length>1&&n.measureText(`${e}…`).width>o;)e=e.slice(0,-1);return`${e}…`}function He(n,t,o=new Date){n.width=L,n.height=j;const e=n.getContext("2d");if(!e)return;const i=e.createLinearGradient(0,0,L,j);i.addColorStop(0,"#E8F1FD"),i.addColorStop(.55,"#EEF4F8"),i.addColorStop(1,"#E6F5F1"),e.fillStyle=i,e.fillRect(0,0,L,j),e.save(),e.fillStyle="rgba(49, 130, 246, 0.11)",e.beginPath(),e.arc(975,135,225,0,Math.PI*2),e.fill(),e.fillStyle="rgba(240, 68, 82, 0.08)",e.beginPath(),e.arc(105,1240,220,0,Math.PI*2),e.fill(),e.restore();const a=76,l=64,m=928,g=1222,c=136,d=808;e.save(),e.shadowColor="rgba(25, 31, 40, 0.11)",e.shadowBlur=44,e.shadowOffsetY=18,e.fillStyle="#FFFFFF",le(e,a,l,m,g,36,26,15),e.fill(),e.restore(),e.save(),le(e,a,l,m,g,36,26,15),e.clip();const y=e.createLinearGradient(a,l,a+m,l);y.addColorStop(0,"#3182F6"),y.addColorStop(1,t.stage.accentColor),e.fillStyle=y,e.fillRect(a,l,m,14),e.restore(),e.save();const s="야근 시급 판독 영수증";e.font=`700 28px ${f}`;const u=e.measureText(s).width+44,p=52;R(e,c,118,u,p,26),e.fillStyle="#EBF3FE",e.fill(),e.fillStyle="#3182F6",e.textAlign="left",e.textBaseline="middle",e.fillText(s,c+22,118+p/2+1),e.fillStyle="#8B95A1",e.font=`600 26px ${f}`,e.textAlign="right",e.fillText(Pe(o),c+d,118+p/2+1),e.restore(),e.save(),e.textAlign="left",e.textBaseline="alphabetic",e.fillStyle="#4E5968",e.font=`700 32px ${f}`,e.fillText(P(e,`${t.itemName} · ${$(t.itemPrice)}`,d),c,224);const h=Y(t.hours,t.minutes);e.fillStyle="#191F28",e.font=`900 72px ${f}`,e.fillText(P(e,h,d),c,314);const b=`야근 ${_(t.overtimeDays)} 필요`;e.fillStyle=t.stage.accentColor,e.font=`800 40px ${f}`,e.fillText(b,c,376),e.font=`800 28px ${f}`;const B=e.measureText(t.stage.badge).width+42,S=52,ee=c+d-B,te=336;R(e,ee,te,B,S,26),e.fillStyle=t.stage.softBg,e.fill(),e.fillStyle=t.stage.textColor,e.textAlign="center",e.textBaseline="middle",e.fillText(t.stage.badge,ee+B/2,te+S/2+1),e.restore(),ce(e,c,c+d,424);const be=[{label:"판독 물건",value:t.itemName},{label:"결제 예정 금액",value:$(t.itemPrice),highlight:"#191F28"},{label:"내 진짜 시급",value:`${A(t.metrics.realHourlyWage)}/시간`,highlight:"#3182F6"},{label:"1일(8시간) 노동 가치",value:A(t.metrics.dailyLaborValue)},{label:"필요 노동 환산",value:`${h} (${_(t.overtimeDays)})`,highlight:t.stage.accentColor}],we=486,Ee=62;be.forEach((v,C)=>{const I=we+C*Ee;e.save(),e.textBaseline="alphabetic",e.fillStyle="#6B7684",e.font=`600 28px ${f}`,e.textAlign="left",e.fillText(v.label,c,I),e.fillStyle=v.highlight??"#191F28",e.font=`800 30px ${f}`,e.textAlign="right",e.fillText(P(e,v.value,d-260),c+d,I),e.restore()}),ce(e,c,c+d,788);const D=820,Se=128,ne=22,V=(d-ne)/2;[{title:"치킨으로 바꾸면",value:`${x(t.comparison.chickenCount)}마리`,sub:"1마리 22,000원 단순 비교",accent:"#3182F6"},{title:"아메리카노로 바꾸면",value:`${x(t.comparison.americanoCount)}잔`,sub:"1잔 4,500원 단순 비교",accent:"#00B493"}].forEach((v,C)=>{const I=c+C*(V+ne);e.save(),R(e,I,D,V,Se,24),e.fillStyle="#F7F9FB",e.fill(),e.textAlign="left",e.textBaseline="alphabetic",e.fillStyle="#6B7684",e.font=`600 23px ${f}`,e.fillText(v.title,I+26,D+42),e.fillStyle=v.accent,e.font=`900 40px ${f}`,e.fillText(P(e,v.value,V-52),I+26,D+90),e.fillStyle="#8B95A1",e.font=`600 18px ${f}`,e.fillText(v.sub,I+26,D+116),e.restore()});const q=976,ke=114;e.save(),R(e,c,q,d,ke,24),e.fillStyle=t.stage.softBg,e.fill(),e.fillStyle=t.stage.textColor,e.font=`700 22px ${f}`,e.textAlign="center",e.textBaseline="alphabetic",e.fillText("판독 한줄평",c+d/2,q+42),e.fillStyle="#191F28",e.font=`800 30px ${f}`,e.fillText(P(e,`"${t.stage.receiptLine}"`,d-56),c+d/2,q+86),e.restore();const Be=1126,Ce=48,oe=[4,2,6,3,2,5,2,3,6,2,4,2,3,5,2,6,3,2,4,3,2,5,4,2,6,2,3,4,2,5,3,2,4,3,5],ie=360/oe.reduce((v,C)=>v+C+3,0);let ae=L/2-180;e.save(),e.fillStyle="#C5CFD9";for(const v of oe){const C=Math.max(2,v*ie);e.fillRect(ae,Be,C,Ce),ae+=(v+3)*ie}e.restore(),e.save(),e.fillStyle="#6B7684",e.font=`700 26px ${f}`,e.textAlign="center",e.textBaseline="alphabetic",e.fillText(O.makerFooter,L/2,1228),e.restore()}const ye="overtime_receipt_profile_v1",he="overtime_receipt_history_v1";function K(){try{const n="__overtime_receipt_test__";return window.localStorage.setItem(n,"1"),window.localStorage.removeItem(n),!0}catch{return!1}}function Ne(){if(!K())return{...G};try{const n=window.localStorage.getItem(ye);if(!n)return{...G};const t=JSON.parse(n);return z(t)}catch{return{...G}}}function Ae(n){if(K())try{window.localStorage.setItem(ye,JSON.stringify(z(n)))}catch{}}function De(){if(!K())return[];try{const n=window.localStorage.getItem(he);if(!n)return[];const t=JSON.parse(n);return Array.isArray(t)?t.filter(o=>!!o&&typeof o.id=="string"&&typeof o.itemName=="string"&&typeof o.itemPrice=="number"&&typeof o.hours=="number"&&typeof o.minutes=="number"&&typeof o.overtimeDays=="number"&&typeof o.stageBadge=="string").slice(0,Z):[]}catch{return[]}}function Q(n){if(K())try{window.localStorage.setItem(he,JSON.stringify(n.slice(0,Z)))}catch{}}function de(n,t){const o={id:`${Date.now()}-${Math.random().toString(36).slice(2,7)}`,itemName:t.itemName,itemPrice:t.itemPrice,realHourlyWage:t.metrics.realHourlyWage,hours:t.hours,minutes:t.minutes,overtimeDays:t.overtimeDays,stageId:t.stage.id,stageBadge:t.stage.badge,createdAt:Date.now()},e=n.filter((a,l)=>!(l===0&&a.itemName===o.itemName&&a.itemPrice===o.itemPrice)),i=[o,...e].slice(0,Z);return Q(i),i}function Re(n,t){const o=n.filter(e=>e.id!==t);return Q(o),o}function We(){return Q([]),[]}const U=W[0],r={profile:Ne(),selectedPresetId:U.id,itemName:U.name,itemPrice:U.price,history:De(),clearArmed:!1};let X=null,F=null;function M(n){return n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function T(){return ge(r.itemName,r.itemPrice,r.profile)}function k(n){const t=document.getElementById("app-toast");t&&(t.textContent=n,t.classList.add("is-visible"),X!==null&&window.clearTimeout(X),X=window.setTimeout(()=>{t.classList.remove("is-visible")},2400))}async function ue(n){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(n),!0}catch{}try{const t=document.createElement("textarea");t.value=n,t.setAttribute("readonly","true"),t.style.position="fixed",t.style.top="-9999px",t.style.opacity="0",document.body.appendChild(t),t.select();const o=document.execCommand("copy");return document.body.removeChild(t),o}catch{return!1}}function _e(){return typeof navigator<"u"&&typeof navigator.share=="function"&&typeof navigator.canShare=="function"}function ve(n,t){const o=n.toDataURL("image/png"),e=document.createElement("a");e.href=o,e.download=t,document.body.appendChild(e),e.click(),document.body.removeChild(e)}async function Oe(n){const t=`overtime-receipt-${fe(new Date)}.png`;ve(n,t),k("1080×1350 영수증 이미지를 저장했어요!")}async function Ye(n,t){const o=`overtime-receipt-${fe(new Date)}.png`,e=J(t);if(_e())try{const i=await new Promise(a=>n.toBlob(l=>a(l),"image/png"));if(i){const a=new File([i],o,{type:"image/png"});if(navigator.canShare({files:[a]})){await navigator.share({title:O.displayName,text:e,files:[a]}),k("영수증 카드를 공유했어요!");return}}}catch(i){if(i instanceof Error&&i.name==="AbortError")return}ve(n,o),k("영수증 이미지를 저장했어요!")}function Ke(){const n=document.getElementById("app");n&&(n.innerHTML=`
    <main class="app-shell">
      <!-- 1. Hero Instant Verdict Card -->
      <section class="card verdict-card" aria-label="살까 말까 판독 결과">
        <div class="verdict-top">
          <span class="stage-badge" id="verdict-stage-badge" data-testid="verdict-badge"></span>
          <span class="item-chip" id="verdict-item-chip" data-testid="verdict-item"></span>
        </div>

        <p class="verdict-lead">이거 사려면 내 진짜 노동</p>
        <div class="verdict-main-row">
          <h1 class="verdict-duration" id="verdict-duration" data-testid="verdict-duration"></h1>
          <span class="verdict-days" id="verdict-days" data-testid="verdict-days"></span>
        </div>
        <p class="verdict-oneliner" id="verdict-oneliner" data-testid="verdict-oneliner"></p>

        <div class="comparison-box">
          <div class="comparison-caption">이 소비 1번 참으면</div>
          <div class="comparison-row">
            <div class="comparison-text" id="verdict-comparison" data-testid="verdict-comparison"></div>
          </div>
          <p class="comparison-note">생활 물가 단순 산술 비교 (치킨 22,000원 · 아메리카노 4,500원 기준)</p>
        </div>

        <div class="verdict-actions">
          <button type="button" class="btn-primary" id="open-receipt-btn" data-testid="open-receipt-btn">
            영수증 카드 발급
          </button>
          <button type="button" class="btn-secondary" id="quick-copy-btn" data-testid="quick-copy-btn">
            도발 문구 복사
          </button>
        </div>
      </section>

      <!-- 2. Item Picker (8 Presets + Custom Input) -->
      <section class="card" aria-label="살까 말까 물건 선택">
        <div class="section-head">
          <h2 class="section-title">살까 말까 팩폭 판독기</h2>
          <span class="section-meta">원탭 즉시 판독</span>
        </div>

        <div class="preset-grid" id="preset-grid" data-testid="preset-grid"></div>

        <div class="custom-box">
          <div class="custom-box-label">직접 물건 입력하기</div>
          <form id="custom-item-form" autocomplete="off">
            <div class="custom-form-grid">
              <div class="input-wrap">
                <input
                  id="custom-name-input"
                  class="text-input"
                  type="text"
                  maxlength="24"
                  placeholder="예: 캠핑 의자"
                  aria-label="물건명"
                />
              </div>
              <div class="input-wrap">
                <input
                  id="custom-price-input"
                  class="text-input has-unit"
                  type="number"
                  inputmode="numeric"
                  min="100"
                  max="100000000"
                  step="1"
                  placeholder="120000"
                  aria-label="가격(원)"
                />
                <span class="input-unit">원</span>
              </div>
            </div>
            <button type="submit" class="custom-submit-btn" data-testid="custom-submit-btn">
              직접 입력한 물건 판독하기
            </button>
          </form>
        </div>
      </section>

      <!-- 3. Real Hourly Wage Settings -->
      <section class="card" aria-label="내 진짜 시급 설정">
        <div class="section-head">
          <h2 class="section-title">내 진짜 시급 설정</h2>
          <span class="section-meta">자동 저장</span>
        </div>

        <div class="wage-summary-strip">
          <div class="wage-kpi">
            <div class="wage-kpi-label">내 진짜 시급</div>
            <div class="wage-kpi-value" id="real-hourly-wage" data-testid="real-hourly-wage"></div>
          </div>
          <div class="wage-kpi subtle">
            <div class="wage-kpi-label">1일(8시간) 노동 가치</div>
            <div class="wage-kpi-value" id="daily-labor-value" data-testid="daily-labor-value"></div>
          </div>
        </div>

        <div class="setting-group">
          <div class="setting-label-row">
            <label class="setting-label" for="salary-input">세후 월급</label>
            <span class="setting-value-tag" id="salary-display"></span>
          </div>
          <div class="salary-chip-row" id="salary-presets" data-testid="salary-presets">
            ${Te.map(t=>`
              <button
                type="button"
                class="salary-chip"
                data-salary-man="${t}"
              >${t}만</button>
            `).join("")}
          </div>
          <div class="input-wrap">
            <input
              id="salary-input"
              class="text-input has-unit"
              type="number"
              inputmode="numeric"
              min="50"
              max="5000"
              step="1"
              data-testid="salary-input"
            />
            <span class="input-unit">만원</span>
          </div>
        </div>

        <div class="setting-group">
          <div class="setting-label-row">
            <label class="setting-label" for="work-hours-input">주 실근무시간 (야근 포함)</label>
            <span class="setting-value-tag" id="work-hours-display"></span>
          </div>
          <div class="slider-control-row">
            <input
              id="work-hours-range"
              class="range-slider"
              type="range"
              min="15"
              max="80"
              step="1"
              aria-label="주 실근무시간 조절"
            />
            <div class="input-wrap">
              <input
                id="work-hours-input"
                class="text-input has-unit"
                type="number"
                inputmode="numeric"
                min="10"
                max="90"
                step="1"
                data-testid="work-hours-input"
              />
              <span class="input-unit">시간</span>
            </div>
          </div>
        </div>

        <div class="setting-group">
          <div class="setting-label-row">
            <label class="setting-label" for="commute-input">왕복 출퇴근 시간 (1일)</label>
            <button
              type="button"
              class="toggle-wrap"
              id="commute-toggle-btn"
              role="switch"
              aria-checked="true"
              data-testid="commute-toggle"
            >
              <span class="toggle-text" id="commute-toggle-label">출퇴근 포함</span>
              <span class="toggle-switch is-on" id="commute-switch-track">
                <span class="toggle-knob"></span>
              </span>
            </button>
          </div>
          <div class="slider-control-row commute-row" id="commute-controls">
            <input
              id="commute-range"
              class="range-slider"
              type="range"
              min="0"
              max="240"
              step="10"
              aria-label="왕복 출퇴근 시간 조절"
            />
            <div class="input-wrap">
              <input
                id="commute-input"
                class="text-input has-unit"
                type="number"
                inputmode="numeric"
                min="0"
                max="240"
                step="1"
                data-testid="commute-input"
              />
              <span class="input-unit">분</span>
            </div>
          </div>
        </div>

        <p class="setting-footnote">
          월 평균 4.345주 · 주 5일 출퇴근 기준 단순 산술 계산이며, 모든 설정은 서버 전송 없이 내 기기에만 저장됩니다.
        </p>
      </section>

      <!-- 4. Recent History (Max 10) -->
      <section class="card" aria-label="최근 판독 기록">
        <div class="section-head">
          <h2 class="section-title">최근 판독 기록</h2>
          <button
            type="button"
            class="btn-clear-all"
            id="clear-history-btn"
            data-testid="clear-history-btn"
            hidden
          >전체 초기화</button>
        </div>

        <div class="history-list" id="history-list" data-testid="history-list"></div>
      </section>

      <div class="footer-brand">${O.makerFooter}</div>
    </main>

    <!-- 1080x1350 Provocation Receipt Modal -->
    <div class="modal-backdrop" id="modal-receipt" hidden role="dialog" aria-modal="true" aria-labelledby="receipt-modal-title">
      <div class="modal-sheet">
        <div class="modal-head">
          <h2 class="modal-title" id="receipt-modal-title">도발 영수증 카드</h2>
          <button type="button" class="modal-close" data-close-modal aria-label="닫기">×</button>
        </div>

        <div class="receipt-preview-wrap">
          <canvas
            id="receipt-canvas"
            class="receipt-canvas"
            width="1080"
            height="1350"
            data-testid="receipt-canvas"
          ></canvas>
        </div>

        <div class="share-actions-stack">
          <button type="button" class="btn-primary" id="download-receipt-btn" data-testid="download-receipt-btn">
            영수증 이미지 저장
          </button>
          <div class="share-actions-row">
            <button type="button" class="btn-secondary" id="copy-receipt-text-btn" data-testid="copy-receipt-text-btn">
              도발 문구 복사
            </button>
            <button type="button" class="btn-mint" id="share-receipt-btn" data-testid="share-receipt-btn">
              바로 공유하기
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="toast" id="app-toast" role="status" aria-live="polite"></div>
  `)}function Ve(n=!1){const t=T(),o=document.getElementById("verdict-stage-badge"),e=document.getElementById("verdict-item-chip"),i=document.getElementById("verdict-duration"),a=document.getElementById("verdict-days"),l=document.getElementById("verdict-oneliner"),m=document.getElementById("verdict-comparison");if(o&&(o.style.background=t.stage.softBg,o.style.color=t.stage.textColor,o.innerHTML=`<span class="stage-dot" style="background:${t.stage.accentColor}"></span>${M(t.stage.badge)}`),e&&(e.textContent=`${t.itemName} · ${$(t.itemPrice)}`),i&&(i.textContent=Y(t.hours,t.minutes),n&&(i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop"),window.setTimeout(()=>i.classList.remove("pop"),180))),a&&(a.textContent=`(야근 ${_(t.overtimeDays)})`,a.style.color=t.stage.accentColor),l&&(l.textContent=t.stage.oneLiner),m){const d=x(t.comparison.chickenCount),y=x(t.comparison.americanoCount);m.innerHTML=`치킨 <span class="comparison-highlight-blue">${d}마리</span> / 아메리카노 <span class="comparison-highlight-mint">${y}잔</span>`}const g=document.getElementById("real-hourly-wage"),c=document.getElementById("daily-labor-value");g&&(g.textContent=`${A(t.metrics.realHourlyWage)}/시간`),c&&(c.textContent=A(t.metrics.dailyLaborValue))}function qe(){const n=document.getElementById("preset-grid");n&&(n.innerHTML=W.map(t=>{const o=ge(t.name,t.price,r.profile),e=r.selectedPresetId===t.id,i=o.hours>=1?`${o.hours}h ${o.minutes}m`:`${o.minutes}분`;return`
      <button
        type="button"
        class="preset-btn${e?" is-active":""}"
        data-preset-id="${t.id}"
      >
        <div class="preset-top">
          <span class="preset-icon tone-${t.tone}" aria-hidden="true">${t.iconSvg}</span>
          <span class="preset-hours-tag">${i}</span>
        </div>
        <div>
          <div class="preset-name">${M(t.name)}</div>
          <div class="preset-price">${$(t.price)}</div>
        </div>
      </button>
    `}).join(""))}function Ge(){const n=document.getElementById("salary-display"),t=document.getElementById("salary-input"),o=document.getElementById("work-hours-display"),e=document.getElementById("work-hours-range"),i=document.getElementById("work-hours-input"),a=document.getElementById("commute-toggle-btn"),l=document.getElementById("commute-toggle-label"),m=document.getElementById("commute-switch-track"),g=document.getElementById("commute-controls"),c=document.getElementById("commute-range"),d=document.getElementById("commute-input");n&&(n.textContent=`${r.profile.monthlySalaryMan.toLocaleString("ko-KR")}만 원`),t&&document.activeElement!==t&&(t.value=String(r.profile.monthlySalaryMan)),document.querySelectorAll("[data-salary-man]").forEach(y=>{const s=Number(y.dataset.salaryMan);y.classList.toggle("is-active",s===r.profile.monthlySalaryMan)}),o&&(o.textContent=`주 ${r.profile.weeklyWorkHours}시간`),e&&(e.value=String(E(r.profile.weeklyWorkHours,15,80))),i&&document.activeElement!==i&&(i.value=String(r.profile.weeklyWorkHours)),a&&a.setAttribute("aria-checked",String(r.profile.includeCommute)),l&&(l.textContent=r.profile.includeCommute?`출퇴근 포함 (${r.profile.commuteMinutes}분)`:"출퇴근 제외"),m&&m.classList.toggle("is-on",r.profile.includeCommute),g&&g.classList.toggle("is-disabled",!r.profile.includeCommute),c&&(c.value=String(r.profile.commuteMinutes),c.disabled=!r.profile.includeCommute),d&&(document.activeElement!==d&&(d.value=String(r.profile.commuteMinutes)),d.disabled=!r.profile.includeCommute)}function H(){const n=document.getElementById("history-list"),t=document.getElementById("clear-history-btn");if(!(!n||!t)){if(t.hidden=r.history.length===0,t.classList.toggle("is-armed",r.clearArmed),t.textContent=r.clearArmed?"한 번 더 누르면 삭제":"전체 초기화",r.history.length===0){n.innerHTML='<div class="history-empty">물건을 선택하거나 직접 입력하면 최근 10건이 자동 기록돼요.</div>';return}n.innerHTML=r.history.map(o=>`
      <div class="history-row" data-history-id="${M(o.id)}">
        <button type="button" class="history-main-btn" data-load-history="${M(o.id)}">
          <div class="history-top-line">
            <span class="history-name">${M(o.itemName)}</span>
            <span class="history-price">${$(o.itemPrice)}</span>
          </div>
          <div class="history-sub-line">
            <span class="history-duration">${Y(o.hours,o.minutes)}</span>
            <span>· ${M(o.stageBadge)}</span>
            <span>· ${Fe(o.createdAt)}</span>
          </div>
        </button>
        <button
          type="button"
          class="history-delete-btn"
          data-delete-history="${M(o.id)}"
        >삭제</button>
      </div>
    `).join("")}}function N(n=!1){Ve(n),qe(),Ge(),H()}function w(n){r.profile={...r.profile,...n},Ae(r.profile),N(!1)}function je(){const n=document.getElementById("modal-receipt"),t=document.getElementById("receipt-canvas");!n||!t||(He(t,T()),n.hidden=!1,document.body.style.overflow="hidden")}function me(){const n=document.getElementById("modal-receipt");n&&(n.hidden=!0,document.body.style.overflow="")}function Ue(){document.getElementById("preset-grid")?.addEventListener("click",s=>{const u=s.target.closest("[data-preset-id]");if(!u)return;const p=W.find(b=>b.id===u.dataset.presetId);if(!p)return;r.selectedPresetId=p.id,r.itemName=p.name,r.itemPrice=p.price;const h=T();r.history=de(r.history,h),r.clearArmed=!1,N(!0)}),document.getElementById("custom-item-form")?.addEventListener("submit",s=>{s.preventDefault();const u=document.getElementById("custom-name-input"),p=document.getElementById("custom-price-input");if(!u||!p)return;const h=Number(p.value);if(!Number.isFinite(h)||h<100){k("100원 이상의 가격을 입력해 주세요."),p.focus();return}const b=u.value.trim()||"직접 입력한 물건",B=Math.min(1e8,Math.round(h));r.selectedPresetId=null,r.itemName=b,r.itemPrice=B;const S=T();r.history=de(r.history,S),r.clearArmed=!1,N(!0),window.scrollTo({top:0,behavior:"smooth"}),k(`${b} 판독을 완료했어요!`)}),document.getElementById("salary-presets")?.addEventListener("click",s=>{const u=s.target.closest("[data-salary-man]");if(!u)return;const p=Number(u.dataset.salaryMan);Number.isFinite(p)&&w({monthlySalaryMan:p})});const e=document.getElementById("salary-input");e?.addEventListener("input",()=>{const s=Number(e.value);Number.isFinite(s)&&s>=50&&w({monthlySalaryMan:Math.round(E(s,50,5e3))})}),e?.addEventListener("blur",()=>{const s=Number(e.value),u=Math.round(E(Number.isFinite(s)?s:300,50,5e3));e.value=String(u),w({monthlySalaryMan:u})});const i=document.getElementById("work-hours-range"),a=document.getElementById("work-hours-input");i?.addEventListener("input",()=>{w({weeklyWorkHours:Number(i.value)})}),a?.addEventListener("input",()=>{const s=Number(a.value);Number.isFinite(s)&&s>=10&&w({weeklyWorkHours:Math.round(E(s,10,90))})}),a?.addEventListener("blur",()=>{const s=Number(a.value),u=Math.round(E(Number.isFinite(s)?s:45,10,90));a.value=String(u),w({weeklyWorkHours:u})}),document.getElementById("commute-toggle-btn")?.addEventListener("click",()=>{w({includeCommute:!r.profile.includeCommute})});const m=document.getElementById("commute-range"),g=document.getElementById("commute-input");m?.addEventListener("input",()=>{w({commuteMinutes:Number(m.value)})}),g?.addEventListener("input",()=>{const s=Number(g.value);Number.isFinite(s)&&s>=0&&w({commuteMinutes:Math.round(E(s,0,240))})}),g?.addEventListener("blur",()=>{const s=Number(g.value),u=Math.round(E(Number.isFinite(s)?s:60,0,240));g.value=String(u),w({commuteMinutes:u})}),document.getElementById("open-receipt-btn")?.addEventListener("click",je),document.getElementById("quick-copy-btn")?.addEventListener("click",async()=>{const s=await ue(J(T()));k(s?"도발 문구를 클립보드에 복사했어요!":"복사에 실패했어요. 다시 시도해 주세요.")});const c=document.getElementById("modal-receipt");c?.addEventListener("click",s=>{const u=s.target;(u===c||u.closest("[data-close-modal]"))&&me()}),document.addEventListener("keydown",s=>{s.key==="Escape"&&me()}),document.getElementById("download-receipt-btn")?.addEventListener("click",()=>{const s=document.getElementById("receipt-canvas");s&&Oe(s)}),document.getElementById("copy-receipt-text-btn")?.addEventListener("click",async()=>{const s=await ue(J(T()));k(s?"도발 문구를 클립보드에 복사했어요!":"복사에 실패했어요. 다시 시도해 주세요.")}),document.getElementById("share-receipt-btn")?.addEventListener("click",()=>{const s=document.getElementById("receipt-canvas");s&&Ye(s,T())}),document.getElementById("history-list")?.addEventListener("click",s=>{const u=s.target.closest("[data-delete-history]");if(u){const h=u.dataset.deleteHistory;if(!h)return;r.history=Re(r.history,h),r.clearArmed=!1,H(),k("판독 기록을 삭제했어요.");return}const p=s.target.closest("[data-load-history]");if(p){const h=p.dataset.loadHistory,b=r.history.find(S=>S.id===h);if(!b)return;const B=W.find(S=>S.name===b.itemName&&S.price===b.itemPrice);r.selectedPresetId=B?B.id:null,r.itemName=b.itemName,r.itemPrice=b.itemPrice,N(!0),window.scrollTo({top:0,behavior:"smooth"})}}),document.getElementById("clear-history-btn")?.addEventListener("click",()=>{if(!r.clearArmed){r.clearArmed=!0,H(),F!==null&&window.clearTimeout(F),F=window.setTimeout(()=>{r.clearArmed=!1,H()},3500);return}F!==null&&window.clearTimeout(F),r.clearArmed=!1,r.history=We(),H(),k("최근 판독 기록을 모두 초기화했어요.")})}Ke();Ue();N(!1);
