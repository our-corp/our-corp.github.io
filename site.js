{
  const e = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const $ = id => document.getElementById(id);
  const apps = window.OUR_APPS || [];

  const card = (a, i) => `
  <section id="${e(a.id)}">
    <div class="band hero">
      <div>
        <h${i ? 2 : 1} class="name">${e(a.name)}</h${i ? 2 : 1}>
        <p class="sum">${e(a.summary)}</p>
        ${a.apk ? `<a class="get" href="${e(a.apk)}" download>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 3v11M6 10l5 5 5-5M4 19h14"/></svg>
          안드로이드용 받기</a>` : `<p class="soon">${e(a.note || "다운로드를 준비하고 있어요")}</p>`}
        <p class="meta">버전 ${e(a.version)} · ${e(a.size)} · ${e(a.android)}</p>
        ${a.setup ? `<p class="need"><a href="#${e(a.id)}-setup">${e(a.setup.short)}</a></p>` : ""}
      </div>
      <figure>
        <div class="wave"><i></i>${a.shots.slice(0, 2).map(s => `<span class="phone"><img src="${e(s.src)}" alt="${e(s.alt)}" width="720" height="1560"></span>`).join("")}<i></i></div>
        <figcaption class="cap">실제 앱 화면이에요. 곡과 기록은 예시예요.</figcaption>
      </figure>
    </div>
    <div class="band feat">
      <h2>이 앱으로 할 수 있는 것</h2>
      <ul>${a.features.map(([t, d]) => `<li><h3>${e(t)}</h3><p>${e(d)}</p></li>`).join("")}</ul>
    </div>
    <div class="band info">
      <div>
        <h2>버전 ${e(a.version)}에서 새로워진 것</h2>
        <ul>${a.changes.map(c => `<li>${e(c)}</li>`).join("")}</ul>
        <p class="date">${e(a.date)}에 올렸어요.</p>
      </div>
      <div>
        <h2>앱이 쓰는 권한</h2>
        <dl>${a.permissions.map(([t, d]) => `<div><dt>${e(t)}</dt><dd>${e(d)}</dd></div>`).join("")}</dl>
      </div>
    </div>
  </section>`;

  const setup = a => `
  <section class="band how setup" id="${e(a.id)}-setup">
    <h2>${e(a.setup.title)}</h2>
    <p class="lead">${e(a.setup.text)}</p>
    <a class="get" href="${e(a.setup.link)}" target="_blank" rel="noopener noreferrer">${e(a.setup.button)}</a>
    <p class="hint">${e(a.setup.hint)}</p>
    <ol class="steps">${a.setup.steps.map(([t, lines], i) => `
      <li><b>${i + 1}</b><h3>${e(t)}</h3><ol class="sub">${lines.map(l => Array.isArray(l) ? `<li><strong>${e(l[0])}</strong> ${e(l[1])}</li>` : `<li>${e(l)}</li>`).join("")}</ol></li>`).join("")}
    </ol>
    <h3 class="stuck">안 될 때</h3>
    <div class="trouble">${a.setup.trouble.map(([q, t]) => `<details><summary>${e(q)}</summary><p>${e(t)}</p></details>`).join("")}</div>
    <p class="tip"><strong>${e(a.setup.warning[0])}</strong> ${e(a.setup.warning[1])}</p>
  </section>`;

  $("apps").innerHTML = apps.map(card).join("");
  for (const a of apps) $(a.id).style.setProperty("--c", a.color);
  if (apps.length > 1) {
    $("pick").hidden = false;
    $("pick").innerHTML = apps.map(a => `<a href="#${e(a.id)}"><img src="${e(a.icon)}" alt="">${e(a.name)}</a>`).join("");
  }
  $("setup").innerHTML = apps.filter(a => a.setup).map(setup).join("");
  $("qa").insertAdjacentHTML("beforeend", apps.flatMap(a => a.faq.map(([q, t]) =>
    `<details><summary>${e(apps.length > 1 ? a.name + ": " + q : q)}</summary><p>${e(t)}</p></details>`)).join(""));
  $("legal").innerHTML = apps.map(a => `<p>${e(a.name)}: ${e(a.credits)}${a.source ? ` <a href="${e(a.source)}" rel="noopener noreferrer">소스 코드</a>` : ""}</p>`).join("") +
    "<p>YouTube와 YouTube Music은 Google LLC의 상표예요.</p>";

  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
