import{i as e,n as t,r as n,s as r,t as i}from"./fortune.-CVxDt5s.js";var a=e=>`5段階中${e}`,o=(e,t,i)=>`<div><dt>${e}</dt><dd aria-label="${a(t)}">${r(t)}${i?`<small>${n(i)}</small>`:``}</dd></div>`,s=(r,a)=>{let s=t(),c=i(s,r);return`
    <p class="fortune-date">${e(s)}</p>
    <p class="fortune-msg">${n(c.message)}</p>
    <dl class="f-grid">
      ${o(`総合運`,c.overall)}${o(`恋愛運`,c.love,a?c.loveText:void 0)}
      ${o(`仕事運`,c.work,a?c.workText:void 0)}${o(`金運`,c.money,a?c.moneyText:void 0)}
    </dl>
    <div class="f-lucky"><span><b>ラッキーカラー</b>${n(c.color)}</span><span><b>ラッキーアイテム</b>${n(c.item)}</span></div>`};document.querySelectorAll(`[data-fortune]`).forEach(e=>{e.innerHTML=s(e.dataset.scope||`all`,e.dataset.detail===`1`)});export{s as t};