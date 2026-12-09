---
layout: post
title: "Local News Experience"
description: "Devolver al lector al centro de una plataforma de noticias locales, sin perder la marca, a los editores ni al negocio."
date: 2026-12-09

category: ui-ux
category_label: "UI/UX"
category_url: /ui-ux/

cover: /assets/images/lne_cover.jpg
cover_alt: "Portada de noticias locales rediseñada en escritorio y móvil"

featured: true
year: 2026
client: "Red de noticias locales"
role: "Diseño UX/UI, estructuras editoriales, diseño responsive y Design QA"
tools: "Figma"

bilingual: true
---

{% raw %}<style>.lne{--lne-ink:#141414;--lne-text:#2E2E2C;--lne-muted:#6E6D69;--lne-accent:#B9481A;--lne-rule:#DCDAD5;--lne-warm:linear-gradient(180deg,#EBEAE6 0%,#E3E1DC 100%);--lne-cool:linear-gradient(180deg,#E8E9EA 0%,#DEE0E2 100%);--lne-sand:linear-gradient(180deg,#EEECE7 0%,#E5E2DB 100%);--lne-grey:linear-gradient(180deg,#E6E5E2 0%,#DCDAD6 100%);--lne-quiet:#DDDBD6;margin:32px 0 40px;color:var(--lne-text)}.lne *,.lne *::before,.lne *::after{box-sizing:border-box}.lne.lne-wide{width:min(1180px,calc(100vw - 40px));position:relative;left:50%;transform:translateX(-50%);max-width:none}.lne figure{margin:0}.lne img{max-width:none;border:0;box-shadow:none;margin:0}.lne .lne-cap{display:block;font-size:15px;line-height:1.4;color:var(--lne-ink);margin:14px 0 0;font-weight:500}.lne .lne-cap.lne-center{text-align:center}.lne .lne-note{font-size:14px;line-height:1.55;color:var(--lne-muted);margin:14px 0 0}.lne button{-webkit-appearance:none;appearance:none;box-shadow:none;text-transform:none;letter-spacing:normal;text-decoration:none;width:auto;min-width:0;height:auto;max-width:none;float:none;font:inherit;line-height:1;margin:0;outline-offset:3px}.lne p,.lne ul,.lne li{margin:0;padding:0}.lne ul{list-style:none}.lne .lne-screen img,.lne .lne-vp img{max-width:none;margin:0;border:0;border-radius:0;box-shadow:none;padding:0;background:none}.lne .lne-panel{border-radius:clamp(18px,2.4vw,28px);padding:clamp(20px,4.5vw,64px);background:var(--lne-warm);position:relative;overflow:hidden}.lne .lne-panel.lne-cool{background:var(--lne-cool)}.lne .lne-panel.lne-sand{background:var(--lne-sand)}.lne .lne-panel.lne-grey{background:var(--lne-grey)}.lne .lne-panel.lne-quiet{background:var(--lne-quiet)}.lne .lne-panel+.lne-panel{margin-top:clamp(16px,2.2vw,28px)}.lne .lne-pill{display:inline-block;font-size:12px;line-height:1;font-weight:600;letter-spacing:.05em;text-transform:uppercase;background:#fff;color:var(--lne-ink);padding:8px 12px;border-radius:999px;margin-bottom:14px}.lne .lne-pill.lne-after{background:var(--lne-ink);color:#fff}.lne .lne-screen{position:relative;display:block;background:#fff;cursor:zoom-in}.lne .lne-screen:focus-visible{outline:3px solid var(--lne-accent);outline-offset:4px}.lne .lne-vp{display:block;overflow:hidden;position:relative}.lne .lne-screen .lne-vp img{display:block;width:100%;height:100%;object-fit:cover;object-position:top center}.lne .lne-screen .lne-vp.lne-scroll{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}.lne .lne-screen .lne-vp.lne-scroll img{height:auto}.lne .lne-hint{position:absolute;right:12px;bottom:12px;font-size:12px;line-height:1;font-weight:600;background:rgba(20,20,20,.86);color:#fff;padding:7px 10px;border-radius:999px;pointer-events:none;transition:opacity .3s}.lne .lne-screen.lne-scrolled .lne-hint{opacity:0}.lne .lne-browser{border-radius:12px;overflow:hidden;box-shadow:0 30px 60px -28px rgba(0,0,0,.38),0 2px 6px rgba(0,0,0,.08)}.lne .lne-browser .lne-chrome{display:flex;align-items:center;gap:6px;height:30px;padding:0 12px;background:#F1F1EF;border-bottom:1px solid #E2E1DE}.lne .lne-browser .lne-chrome i{width:9px;height:9px;border-radius:50%;background:#D3D2CE}.lne .lne-browser .lne-chrome .lne-url{flex:0 1 38%;height:16px;border-radius:999px;background:#fff;margin:0 auto;transform:translateX(-14px)}.lne .lne-screen.lne-phone,.lne .lne-screen.lne-tablet{container-type:inline-size;background:none}.lne .lne-bezel{display:block;position:relative;background:#121212;box-shadow:inset 0 0 0 1px rgba(255,255,255,.07),0 0 0 1.5px #3A3A38,0 34px 54px -26px rgba(0,0,0,.55)}.lne .lne-phone .lne-bezel{padding:3.4cqw;border-radius:16.5cqw}.lne .lne-phone .lne-bezel::before,.lne .lne-phone .lne-bezel::after{content:"";position:absolute;width:1.1cqw;background:#2B2B29;border-radius:2px}.lne .lne-phone .lne-bezel::before{left:-1.1cqw;top:20%;height:9%;box-shadow:0 14cqw 0 #2B2B29}.lne .lne-phone .lne-bezel::after{right:-1.1cqw;top:26%;height:14%}.lne .lne-phone .lne-status{display:flex;align-items:center;justify-content:space-between;height:11.5cqw;padding:0 7.5cqw;background:#000;border-radius:13.1cqw 13.1cqw 0 0;position:relative;color:#fff;font-size:3.6cqw;font-weight:600;line-height:1}.lne .lne-phone .lne-status .lne-island{position:absolute;left:50%;top:2.4cqw;transform:translateX(-50%);width:27cqw;height:7.4cqw;border-radius:99px;background:#121212;box-shadow:inset 0 0 0 .4cqw #000}.lne .lne-phone .lne-status .lne-bat{width:6.2cqw;height:3cqw;border:.45cqw solid #fff;border-radius:1cqw;position:relative;opacity:.9}.lne .lne-phone .lne-status .lne-bat::after{content:"";position:absolute;inset:.35cqw;background:#fff;border-radius:.4cqw}.lne .lne-phone .lne-vp{border-radius:0 0 13.1cqw 13.1cqw;background:#fff}.lne .lne-tablet .lne-bezel{padding:3cqw;border-radius:6.5cqw}.lne .lne-tablet .lne-vp{border-radius:3.6cqw;background:#fff}.lne .lne-phone .lne-hint{right:9cqw;bottom:8cqw}.lne .lne-tablet .lne-hint{right:6cqw;bottom:6cqw}.lne .lne-wire img{filter:grayscale(1) contrast(.95)}.lne .lne-overlap{position:relative;padding-right:18%}.lne .lne-overlap>.lne-phone{position:absolute;right:0;bottom:-10%;width:26%}.lne .lne-overlap .lne-hint{display:none}.lne .lne-row{display:flex;align-items:flex-end;justify-content:center;gap:clamp(12px,2.4vw,32px)}.lne .lne-cols{display:grid;gap:clamp(16px,3vw,36px);align-items:start}.lne .lne-duo{display:grid;grid-template-columns:1fr 1fr;gap:clamp(16px,2.2vw,28px)}.lne .lne-duo+.lne-duo{margin-top:clamp(16px,2.2vw,28px)}.lne .lne-duo .lne-panel{padding-bottom:clamp(40px,6vw,80px)}.lne .lne-flow{display:flex;align-items:center;justify-content:center;gap:clamp(12px,3vw,40px)}.lne .lne-flow figure{width:min(32%,280px)}.lne .lne-flow .lne-arrow{flex:0 0 auto;width:clamp(30px,5vw,60px);height:auto;stroke:var(--lne-ink);stroke-width:2;fill:none;stroke-linecap:round;stroke-linejoin:round}.lne .lne-audit{display:grid;grid-template-columns:1.6fr 1fr;gap:clamp(16px,2.4vw,28px);align-items:start}.lne .lne-audit .lne-stack{display:grid;gap:clamp(16px,2.4vw,28px)}.lne .lne-panel.lne-ink{background:#1B1B1A;color:#EDEDEA}.lne .lne-cc-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0 0 clamp(16px,2.4vw,26px)}.lne .lne-seg{display:inline-flex;background:rgba(255,255,255,.08);border-radius:999px;padding:4px}.lne .lne-seg button{font:inherit;font-size:15px;font-weight:600;line-height:1;border:0;background:none;color:#CFCFCB;padding:11px 20px;border-radius:999px;cursor:pointer;margin:0}.lne .lne-seg button[aria-selected="true"]{background:#fff;color:#141414}.lne .lne-cc-nav{display:flex;align-items:center;gap:12px;font-size:15px;color:#A9A9A4;font-variant-numeric:tabular-nums}.lne .lne-cc-nav button{width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.22);background:none;color:#fff;cursor:pointer;display:grid;place-items:center;padding:0;margin:0}.lne .lne-cc-nav button:hover{background:rgba(255,255,255,.1)}.lne .lne-cc-nav button:disabled{opacity:.3;cursor:default}.lne .lne-cc-nav svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.lne .lne-viewport{overflow:hidden;touch-action:pan-y;border-radius:12px;-webkit-user-select:none;user-select:none}.lne .lne-viewport img{-webkit-user-drag:none}.lne .lne-track{display:flex;transition:transform .45s cubic-bezier(.2,.7,.2,1);will-change:transform}.lne .lne-slide{flex:0 0 100%;min-width:0;padding:0 2px}.lne .lne-slide .lne-cap{color:#EDEDEA;display:flex;justify-content:space-between;gap:12px;margin-top:16px}.lne .lne-slide .lne-cap .lne-tag{color:#A9A9A4}.lne .lne-ink .lne-browser{box-shadow:0 30px 70px -30px rgba(0,0,0,.7)}.lne .lne-tabs{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:0 0 clamp(18px,3vw,32px)}.lne .lne-tabs button{font:inherit;font-size:15px;font-weight:600;line-height:1;border:1px solid rgba(20,20,20,.15);background:rgba(255,255,255,.75);color:var(--lne-ink);padding:12px 18px;border-radius:999px;cursor:pointer;margin:0}.lne .lne-tabs button[aria-selected="true"]{background:var(--lne-ink);color:#fff;border-color:var(--lne-ink)}.lne .lne-tabpane{max-width:960px;margin:0 auto}.lne .lne-tabpane[hidden]{display:none}.lne .lne-tabpane .lne-cap{text-align:center}.lne .lne-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(12px,2vw,20px)}.lne .lne-facts>div{background:#fff;border:1px solid var(--lne-rule);border-radius:18px;padding:22px 22px 20px}.lne .lne-facts .lne-v{font-weight:650;color:var(--lne-ink);font-size:clamp(36px,4vw,54px);line-height:1;letter-spacing:-.04em}.lne .lne-facts .lne-l{font-size:15px;line-height:1.4;margin-top:10px}.lne .lne-band{background:#E7E6E2;border-radius:clamp(18px,2.4vw,28px);padding:clamp(32px,5vw,64px) clamp(16px,3vw,40px)}.lne .lne-arches{display:grid;gap:clamp(10px,1.4vw,18px)}.lne .lne-arch{background:#FAFAF8;border:1px solid #D2CFC8;border-radius:999px 999px 20px 20px;padding:clamp(36px,4vw,52px) clamp(14px,1.4vw,22px) 26px;text-align:center;min-width:0}.lne .lne-arch .lne-n{display:block;font-size:14px;font-weight:600;letter-spacing:.04em;color:var(--lne-accent);margin-bottom:12px}.lne .lne-arch .lne-t{display:block;font-weight:650;font-size:clamp(18px,1.6vw,21px);line-height:1.2;letter-spacing:-.015em;color:var(--lne-ink);margin:0 0 10px}.lne .lne-arch p{font-size:15px;line-height:1.5;margin:0}.lne .lne-chart{background:#fff;border:1px solid var(--lne-rule);border-radius:18px;padding:22px}.lne .lne-legend{display:flex;flex-wrap:wrap;gap:8px 20px;font-size:15px;margin:0 0 16px;padding:0;list-style:none}.lne .lne-legend li{display:flex;align-items:center;gap:8px;margin:0}.lne .lne-sw{width:14px;height:14px;border-radius:4px;display:inline-block}.lne .lne-sw.lne-m{background:var(--lne-ink)}.lne .lne-sw.lne-d{background:#A8A39A}.lne .lne-sw.lne-o{background:#D9D6D0}.lne .lne-brow{display:grid;grid-template-columns:60px minmax(0,1fr);align-items:center;gap:12px;margin:0 0 10px}.lne .lne-brow b{font-size:15px;font-weight:600;color:var(--lne-ink);font-variant-numeric:tabular-nums}.lne .lne-bars{display:flex;height:42px;gap:3px}.lne .lne-bars span{display:flex;align-items:center;padding:0 12px;font-size:15px;font-weight:600;font-variant-numeric:tabular-nums;min-width:0}.lne .lne-bars .lne-m{background:var(--lne-ink);color:#fff;border-radius:8px 0 0 8px}.lne .lne-bars .lne-d{background:#A8A39A;color:var(--lne-ink)}.lne .lne-bars .lne-o{background:#D9D6D0;border-radius:0 8px 8px 0;padding:0}dialog.lne-viewer{border:0;padding:0;margin:0;width:100vw;height:100vh;max-width:100vw;max-height:100vh;background:rgba(18,18,18,.96);color:#fff}dialog.lne-viewer::backdrop{background:rgba(18,18,18,.96)}dialog.lne-viewer .vbar{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 24px;height:64px;font-size:15px}dialog.lne-viewer .vbar button{font:inherit;font-size:14px;font-weight:600;background:#fff;color:#141414;border:0;border-radius:999px;padding:10px 18px;cursor:pointer}dialog.lne-viewer .vscroll{overflow:auto;height:calc(100vh - 64px);padding:8px 24px 56px}dialog.lne-viewer .vscroll img{display:block;margin:0 auto;max-width:min(100%,1440px);height:auto;border-radius:6px}@media (max-width:980px){.lne .lne-arches{grid-template-columns:repeat(2,minmax(0,1fr))!important}}@media (max-width:760px){.lne .lne-duo,.lne .lne-audit{grid-template-columns:minmax(0,1fr)}}@media (max-width:640px){.lne .lne-facts,.lne .lne-arches,.lne .lne-cols{grid-template-columns:minmax(0,1fr)!important}.lne .lne-arch{border-radius:50% 50% 20px 20px/80px 80px 20px 20px;padding-top:34px}.lne .lne-browser .lne-chrome{height:22px}.lne .lne-browser .lne-chrome i{width:7px;height:7px}.lne .lne-cc-head{gap:8px}.lne .lne-seg button{padding:10px 14px}.lne .lne-cc-nav{gap:6px}.lne .lne-cc-nav .lne-count{display:none}.lne .lne-cc-nav button{width:38px;height:38px}.lne .lne-brow{grid-template-columns:46px minmax(0,1fr)}.lne .lne-bars span{padding:0 8px;font-size:13px}}</style>{% endraw %}


## Contexto

Una red de noticias locales que da servicio a múltiples comunidades a través de una plataforma digital compartida. El producto conecta a lectores, editores locales, franquiciados y anunciantes.

Mi trabajo se centró en el diseño de interfaz, las estructuras editoriales, la adaptación responsive y la defensa del lector dentro de decisiones lideradas por negocio.


<div class="lne" data-close="Cerrar"><div class="lne-facts"><div><div class="lne-v">≈10</div><div class="lne-l">Secciones diseñadas o rediseñadas</div></div><div><div class="lne-v">5</div><div class="lne-l">Layouts de portada en producción</div></div><div><div class="lne-v">3</div><div class="lne-l">Formatos responsive</div></div></div></div>


## El reto

### Tres perspectivas compitiendo por la misma pantalla

La interfaz heredada mezclaba publicidad y contenido editorial, lo que hacía menos claras las prioridades visuales. Planteé la importancia del lector en las reuniones con stakeholders. El cliente se mostró reticente al principio, pero las propuestas navegables ayudaron a respaldar una modernización por fases.


<div class="lne lne-wide"><div class="lne-band"><div class="lne-arches" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div class="lne-arch"><span class="lne-t">Lectores</span><p>Información local relevante y fácil de leer.</p></div><div class="lne-arch"><span class="lne-t">Editores</span><p>Flexibilidad para publicar y organizar contenido.</p></div><div class="lne-arch"><span class="lne-t">Negocio</span><p>Publicidad, necesidades de los franquiciados y reconocimiento de marca.</p></div></div></div></div>


## Auditoría UX

El diagnóstico inicial se basó en mi observación profesional, no en una investigación formal con usuarios. Identifiqué oportunidades en jerarquía visual, integración publicitaria, navegación y organización responsive.


<div class="lne lne-wide"><div class="lne-panel lne-grey"><div class="lne-audit lne-wire"><figure class="" style=""><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp" style="aspect-ratio:1.777"><img src="{{ '/assets/images/lne_home_before.jpg' | relative_url }}" alt="Portada heredada, wireframe reconstruido" loading="lazy" decoding="async"></span></div><figcaption class="lne-cap">Portada heredada</figcaption></figure><div class="lne-stack"><figure class="" style=""><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp" style="aspect-ratio:1.777"><img src="{{ '/assets/images/lne_article_before.jpg' | relative_url }}" alt="Artículo heredado, wireframe reconstruido" loading="lazy" decoding="async"></span></div><figcaption class="lne-cap">Artículo heredado</figcaption></figure><figure class="" style=""><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp" style="aspect-ratio:1.777"><img src="{{ '/assets/images/lne_events_before.jpg' | relative_url }}" alt="Eventos heredados, wireframe reconstruido" loading="lazy" decoding="async"></span></div><figcaption class="lne-cap">Eventos heredados</figcaption></figure></div></div></div><p class="lne-note">Reconstrucciones simplificadas de las pantallas heredadas. Ilustran la estructura, no problemas de usabilidad medidos.</p></div>


## Estrategia de diseño

### Evolución, no revolución

Modernizar el lenguaje visual existente sin perder el reconocimiento de marca. Priorizar el contenido editorial, conservar los espacios comerciales y reorganizar la navegación en torno a las necesidades del usuario y las llamadas a la acción importantes. Periódicos y revistas digitales inspiraron el enfoque visual.


<div class="lne lne-wide"><div class="lne-band"><div class="lne-arches" style="grid-template-columns:repeat(5,minmax(0,1fr))"><div class="lne-arch"><span class="lne-n">01</span><span class="lne-t">Diagnosticar</span><p>Auditar jerarquía, publicidad, navegación y comportamiento responsive.</p></div><div class="lne-arch"><span class="lne-n">02</span><span class="lne-t">Definir</span><p>Fijar una estrategia evolutiva que proteja el reconocimiento de marca.</p></div><div class="lne-arch"><span class="lne-n">03</span><span class="lne-t">Prototipar</span><p>Entregar prototipos navegables y PDFs para revisión del cliente.</p></div><div class="lne-arch"><span class="lne-n">04</span><span class="lne-t">Aprobar</span><p>El cliente presenta los diseños a un comité para su aprobación final.</p></div><div class="lne-arch"><span class="lne-n">05</span><span class="lne-t">Construir y QA</span><p>Implementación por fases, con más Design QA en las etapas finales.</p></div></div></div></div>


## Portada

### Una plataforma. Cinco formas de contar una historia.

A petición del cliente, diseñé cinco layouts de portada que los editores locales cambian directamente desde el CMS, sin intervención de desarrollo. Todos conservan el espacio publicitario y ofrecen distintas formas de priorizar las noticias según las necesidades editoriales.

Las proporciones de imagen no estaban estandarizadas: los editores conservan libertad sobre lo que suben, así que los layouts debían admitir formatos inconsistentes. El lenguaje visual se modernizó en lugar de reemplazarse.


<div class="lne lne-wide"><div class="lne-panel lne-ink" data-lne-carousel><div class="lne-cc-head"><div class="lne-seg" role="tablist" aria-label="Antes y después"><button type="button" role="tab" id="lne-c1t0" aria-controls="lne-c1s0" aria-selected="true">Antes</button><button type="button" role="tab" id="lne-c1t1" aria-controls="lne-c1s1" aria-selected="false" tabindex="-1">Después</button></div><div class="lne-cc-nav"><button type="button" class="lne-prev" aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><span class="lne-count">1 / 2</span><button type="button" class="lne-next" aria-label="Siguiente"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div></div><div class="lne-viewport"><div class="lne-track"><div class="lne-slide lne-wire" role="tabpanel" id="lne-c1s0" aria-labelledby="lne-c1t0"><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp" style="aspect-ratio:1.778"><img src="{{ '/assets/images/lne_home_before.jpg' | relative_url }}" alt="Antes: estructura heredada única de la portada" loading="lazy" decoding="async"></span></div><p class="lne-cap"><span>Estructura heredada única</span><span class="lne-tag">Antes</span></p></div><div class="lne-slide" role="tabpanel" id="lne-c1s1" aria-labelledby="lne-c1t1"><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp lne-scroll" style="aspect-ratio:1.778"><img src="{{ '/assets/images/lne_home_desktop.jpg' | relative_url }}" alt="Después: layout por defecto modernizado" loading="lazy" decoding="async"></span><span class="lne-hint">Desliza</span></div><p class="lne-cap"><span>Layout por defecto modernizado</span><span class="lne-tag">Después</span></p></div></div></div></div></div>


### Tres layouts de uso frecuente

Estos tres layouts están entre los más usados por los editores de la red, según los datos de uso compartidos por el equipo de desarrollo.


<div class="lne lne-wide"><div class="lne-panel lne-warm"><div data-lne-tabs><div class="lne-tabs" role="tablist" aria-label="Layouts de portada"><button type="button" role="tab" id="lne-t0" aria-controls="lne-p0" aria-selected="true" tabindex="0">Por defecto</button><button type="button" role="tab" id="lne-t1" aria-controls="lne-p1" aria-selected="false" tabindex="-1">Layout 2</button><button type="button" role="tab" id="lne-t2" aria-controls="lne-p2" aria-selected="false" tabindex="-1">Layout 4</button></div><div class="lne-tabpane" role="tabpanel" id="lne-p0" aria-labelledby="lne-t0"><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp" style="aspect-ratio:1.364"><img src="{{ '/assets/images/lne_home_desktop.jpg' | relative_url }}" alt="Por defecto: Estructura editorial equilibrada" loading="lazy" decoding="async"></span></div><p class="lne-cap">Estructura editorial equilibrada</p></div><div class="lne-tabpane" role="tabpanel" id="lne-p1" aria-labelledby="lne-t1" hidden><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp" style="aspect-ratio:1.432"><img src="{{ '/assets/images/lne_home_layout2.jpg' | relative_url }}" alt="Layout 2: Noticia destacada inmersiva" loading="lazy" decoding="async"></span></div><p class="lne-cap">Noticia destacada inmersiva</p></div><div class="lne-tabpane" role="tabpanel" id="lne-p2" aria-labelledby="lne-t2" hidden><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp" style="aspect-ratio:1.340"><img src="{{ '/assets/images/lne_home_layout4.jpg' | relative_url }}" alt="Layout 4: Jerarquía estilo revista" loading="lazy" decoding="async"></span></div><p class="lne-cap">Jerarquía estilo revista</p></div></div></div></div>


## Artículo

### Afinar la experiencia de lectura

La intervención en el artículo fue deliberadamente acotada: ajustes de estilo y espaciado dentro del sistema de diseño existente. La imagen principal destacada fue un requisito del cliente; la tipografía, la newsletter, la publicidad y los módulos relacionados ya estaban definidos.

El audio opcional se incorporó por iniciativa del cliente. En móvil, la publicidad sigue reglas por párrafo para no interrumpir el texto a mitad de un párrafo.


<div class="lne lne-wide"><div class="lne-panel lne-ink" data-lne-carousel><div class="lne-cc-head"><div class="lne-seg" role="tablist" aria-label="Antes y después"><button type="button" role="tab" id="lne-c2t0" aria-controls="lne-c2s0" aria-selected="true">Antes</button><button type="button" role="tab" id="lne-c2t1" aria-controls="lne-c2s1" aria-selected="false" tabindex="-1">Después</button></div><div class="lne-cc-nav"><button type="button" class="lne-prev" aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><span class="lne-count">1 / 2</span><button type="button" class="lne-next" aria-label="Siguiente"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div></div><div class="lne-viewport"><div class="lne-track"><div class="lne-slide lne-wire" role="tabpanel" id="lne-c2s0" aria-labelledby="lne-c2t0"><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp" style="aspect-ratio:1.778"><img src="{{ '/assets/images/lne_article_before.jpg' | relative_url }}" alt="Antes: reconstrucción estructural del artículo" loading="lazy" decoding="async"></span></div><p class="lne-cap"><span>Estructura heredada del artículo</span><span class="lne-tag">Antes</span></p></div><div class="lne-slide" role="tabpanel" id="lne-c2s1" aria-labelledby="lne-c2t1"><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp lne-scroll" style="aspect-ratio:1.778"><img src="{{ '/assets/images/lne_article_after.jpg' | relative_url }}" alt="Después: artículo en escritorio con reproductor de audio" loading="lazy" decoding="async"></span><span class="lne-hint">Desliza</span></div><p class="lne-cap"><span>Artículo con reproductor de audio opcional</span><span class="lne-tag">Después</span></p></div></div></div></div></div>


## Eventos

### Del descubrimiento a la participación

La interfaz de eventos organiza fecha, categoría, ubicación y hora en tarjetas fáciles de escanear. Las acciones de calendario y mapa se sitúan junto a la información del evento. El layout conserva el espacio publicitario y una acción destacada para enviar eventos.


<div class="lne lne-wide"><div class="lne-panel lne-ink" data-lne-carousel><div class="lne-cc-head"><div class="lne-seg" role="tablist" aria-label="Antes y después"><button type="button" role="tab" id="lne-c3t0" aria-controls="lne-c3s0" aria-selected="true">Antes</button><button type="button" role="tab" id="lne-c3t1" aria-controls="lne-c3s1" aria-selected="false" tabindex="-1">Después</button></div><div class="lne-cc-nav"><button type="button" class="lne-prev" aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><span class="lne-count">1 / 2</span><button type="button" class="lne-next" aria-label="Siguiente"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div></div><div class="lne-viewport"><div class="lne-track"><div class="lne-slide lne-wire" role="tabpanel" id="lne-c3s0" aria-labelledby="lne-c3t0"><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp" style="aspect-ratio:1.778"><img src="{{ '/assets/images/lne_events_before.jpg' | relative_url }}" alt="Antes: reconstrucción estructural de eventos" loading="lazy" decoding="async"></span></div><p class="lne-cap"><span>Estructura heredada de eventos</span><span class="lne-tag">Antes</span></p></div><div class="lne-slide" role="tabpanel" id="lne-c3s1" aria-labelledby="lne-c3t1"><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp lne-scroll" style="aspect-ratio:1.778"><img src="{{ '/assets/images/lne_events_desktop.jpg' | relative_url }}" alt="Después: índice de eventos, escritorio" loading="lazy" decoding="async"></span><span class="lne-hint">Desliza</span></div><p class="lne-cap"><span>Índice de eventos, escritorio</span><span class="lne-tag">Después</span></p></div></div></div></div></div>



<div class="lne lne-wide"><div class="lne-panel lne-warm"><div class="lne-flow"><figure class="" style=""><div class="lne-screen lne-phone" role="button" tabindex="0"><span class="lne-bezel"><span class="lne-status" aria-hidden="true"><span>9:41</span><i class="lne-island"></i><i class="lne-bat"></i></span><span class="lne-vp lne-scroll" style="aspect-ratio:0.460"><img src="{{ '/assets/images/lne_events_mobile.jpg' | relative_url }}" alt="Índice de eventos, móvil" loading="lazy" decoding="async"></span></span><span class="lne-hint">Desliza</span></div><figcaption class="lne-cap">1. Descubrir: índice de eventos</figcaption></figure><svg class="lne-arrow" viewBox="0 0 64 24" aria-hidden="true"><path d="M2 12h58M50 3l10 9-10 9"/></svg><figure class="" style=""><div class="lne-screen lne-phone" role="button" tabindex="0"><span class="lne-bezel"><span class="lne-status" aria-hidden="true"><span>9:41</span><i class="lne-island"></i><i class="lne-bat"></i></span><span class="lne-vp lne-scroll" style="aspect-ratio:0.460"><img src="{{ '/assets/images/lne_event_detail_mobile.jpg' | relative_url }}" alt="Detalle de evento, móvil" loading="lazy" decoding="async"></span></span><span class="lne-hint">Desliza</span></div><figcaption class="lne-cap">2. Participar: detalle del evento</figcaption></figure></div></div></div>


## Diseño responsive

### Distintos dispositivos. Una sola experiencia editorial.

El móvil siguió siendo la principal categoría de dispositivo en los periodos reportados, mientras el escritorio ganaba cuota. Este contexto refuerza la importancia de adaptar la jerarquía, el flujo de lectura, la funcionalidad y los espacios comerciales a cada dispositivo.


<div class="lne"><div class="lne-chart"><ul class="lne-legend"><li><span class="lne-sw lne-m"></span>Móvil</li><li><span class="lne-sw lne-d"></span>Escritorio</li><li><span class="lne-sw lne-o"></span>Otros</li></ul><div class="lne-brow"><b>2024</b><div class="lne-bars" role="img" aria-label="2024: móvil 70%, escritorio 27%, otros 3%"><span class="lne-m" style="flex:70">70%</span><span class="lne-d" style="flex:27">27%</span><span class="lne-o" style="flex:3"></span></div></div><div class="lne-brow"><b>2025</b><div class="lne-bars" role="img" aria-label="2025: móvil 64%, escritorio 33%, otros 3%"><span class="lne-m" style="flex:64">64%</span><span class="lne-d" style="flex:33">33%</span><span class="lne-o" style="flex:3"></span></div></div><div class="lne-brow"><b>2026*</b><div class="lne-bars" role="img" aria-label="2026*: móvil 56%, escritorio 42%, otros 2%"><span class="lne-m" style="flex:56">56%</span><span class="lne-d" style="flex:42">42%</span><span class="lne-o" style="flex:2"></span></div></div><p class="lne-note">Cuota de sesiones por dispositivo. Fuente: informes internos de la red; *2026 hasta el 1 de diciembre. Redondeado.</p></div></div>


### Priorización de contenido: portada


<div class="lne lne-wide"><div class="lne-panel lne-warm"><div class="lne-row"><figure class="" style="width:58%"><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp" style="aspect-ratio:1.364"><img src="{{ '/assets/images/lne_home_desktop.jpg' | relative_url }}" alt="Portada, escritorio" loading="lazy" decoding="async"></span></div><figcaption class="lne-cap">Escritorio</figcaption></figure><figure class="" style="width:22%"><div class="lne-screen lne-tablet" role="button" tabindex="0"><span class="lne-bezel"><span class="lne-vp lne-scroll" style="aspect-ratio:0.620"><img src="{{ '/assets/images/lne_home_tablet.jpg' | relative_url }}" alt="Portada, tablet 960" loading="lazy" decoding="async"></span></span><span class="lne-hint">Desliza</span></div><figcaption class="lne-cap">Tablet, 960</figcaption></figure><figure class="" style="width:13%"><div class="lne-screen lne-phone" role="button" tabindex="0"><span class="lne-bezel"><span class="lne-status" aria-hidden="true"><span>9:41</span><i class="lne-island"></i><i class="lne-bat"></i></span><span class="lne-vp lne-scroll" style="aspect-ratio:0.460"><img src="{{ '/assets/images/lne_home_mobile.jpg' | relative_url }}" alt="Portada, móvil" loading="lazy" decoding="async"></span></span><span class="lne-hint">Desliza</span></div><figcaption class="lne-cap">Móvil</figcaption></figure></div></div><div class="lne-duo" style="margin-top:clamp(16px,2.2vw,28px)"><div><div class="lne-panel lne-cool"><div class="lne-overlap"><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp" style="aspect-ratio:1.400"><img src="{{ '/assets/images/lne_home_layout2.jpg' | relative_url }}" alt="Layout 2, escritorio" loading="lazy" decoding="async"></span></div><div class="lne-screen lne-phone" role="button" tabindex="0"><span class="lne-bezel"><span class="lne-status" aria-hidden="true"><span>9:41</span><i class="lne-island"></i><i class="lne-bat"></i></span><span class="lne-vp lne-scroll" style="aspect-ratio:0.460"><img src="{{ '/assets/images/lne_layout2_mobile.jpg' | relative_url }}" alt="Layout 2, móvil" loading="lazy" decoding="async"></span></span><span class="lne-hint">Desliza</span></div></div></div><p class="lne-cap lne-center">Layout 2: escritorio y móvil</p></div><div><div class="lne-panel lne-warm"><div class="lne-overlap"><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp lne-scroll" style="aspect-ratio:1.400"><img src="{{ '/assets/images/lne_home_layout4.jpg' | relative_url }}" alt="Layout 4, escritorio" loading="lazy" decoding="async"></span><span class="lne-hint">Desliza</span></div><div class="lne-screen lne-phone" role="button" tabindex="0"><span class="lne-bezel"><span class="lne-status" aria-hidden="true"><span>9:41</span><i class="lne-island"></i><i class="lne-bat"></i></span><span class="lne-vp lne-scroll" style="aspect-ratio:0.460"><img src="{{ '/assets/images/lne_layout4_mobile.jpg' | relative_url }}" alt="Layout 4, móvil" loading="lazy" decoding="async"></span></span><span class="lne-hint">Desliza</span></div></div></div><p class="lne-cap lne-center">Layout 4: escritorio y móvil</p></div></div></div>


### Continuidad de lectura y consistencia funcional


<div class="lne lne-wide"><div class="lne-duo"><div><div class="lne-panel lne-sand"><div class="lne-overlap"><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp lne-scroll" style="aspect-ratio:1.200"><img src="{{ '/assets/images/lne_article_desktop.jpg' | relative_url }}" alt="Artículo, escritorio" loading="lazy" decoding="async"></span><span class="lne-hint">Desliza</span></div><div class="lne-screen lne-phone" role="button" tabindex="0"><span class="lne-bezel"><span class="lne-status" aria-hidden="true"><span>9:41</span><i class="lne-island"></i><i class="lne-bat"></i></span><span class="lne-vp lne-scroll" style="aspect-ratio:0.460"><img src="{{ '/assets/images/lne_article_mobile.jpg' | relative_url }}" alt="Artículo, móvil" loading="lazy" decoding="async"></span></span><span class="lne-hint">Desliza</span></div></div></div><p class="lne-cap lne-center">Artículo: continuidad de lectura</p></div><div><div class="lne-panel lne-cool"><div class="lne-overlap"><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp lne-scroll" style="aspect-ratio:1.200"><img src="{{ '/assets/images/lne_events_desktop.jpg' | relative_url }}" alt="Índice de eventos, escritorio" loading="lazy" decoding="async"></span><span class="lne-hint">Desliza</span></div><div class="lne-screen lne-phone" role="button" tabindex="0"><span class="lne-bezel"><span class="lne-status" aria-hidden="true"><span>9:41</span><i class="lne-island"></i><i class="lne-bat"></i></span><span class="lne-vp lne-scroll" style="aspect-ratio:0.460"><img src="{{ '/assets/images/lne_events_mobile.jpg' | relative_url }}" alt="Índice de eventos, móvil" loading="lazy" decoding="async"></span></span><span class="lne-hint">Desliza</span></div></div></div><p class="lne-cap lne-center">Eventos: consistencia funcional</p></div></div></div>


## Más allá del rediseño

### Coherencia sin uniformidad

Más allá del contenido editorial, la plataforma da cabida a la búsqueda de inmuebles, los clasificados locales, las conmemoraciones y el apoyo económico al periodismo local. Cada uno tiene requisitos funcionales y emocionales distintos dentro de un lenguaje visual compartido.

### Inmobiliaria: descubrir propiedades

Controles de búsqueda, tarjetas de propiedad, jerarquía de precios, galería de fotos, mapa y contacto con el agente.


<div class="lne lne-wide"><div class="lne-panel lne-warm"><div class="lne-cols" style="grid-template-columns:1fr 1fr"><figure class="" style=""><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp lne-scroll" style="aspect-ratio:1.000"><img src="{{ '/assets/images/lne_realestate_index.jpg' | relative_url }}" alt="Inmobiliaria, índice" loading="lazy" decoding="async"></span><span class="lne-hint">Desliza</span></div><figcaption class="lne-cap">Índice</figcaption></figure><figure class="" style=""><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp lne-scroll" style="aspect-ratio:1.000"><img src="{{ '/assets/images/lne_realestate_show.jpg' | relative_url }}" alt="Inmobiliaria, ficha de propiedad" loading="lazy" decoding="async"></span><span class="lne-hint">Desliza</span></div><figcaption class="lne-cap">Ficha de propiedad</figcaption></figure></div></div></div>


### Donaciones: apoyar el periodismo local

Selección de frecuencia e importe, formulario de pago, CTA de contribución contextual y reconocimiento a donantes.


<div class="lne lne-wide"><div class="lne-panel lne-cool"><figure class="" style="max-width:860px;margin:0 auto"><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp lne-scroll" style="aspect-ratio:1.250"><img src="{{ '/assets/images/lne_donations.jpg' | relative_url }}" alt="Donaciones, landing y pago" loading="lazy" decoding="async"></span><span class="lne-hint">Desliza</span></div><figcaption class="lne-cap">Landing y pago</figcaption></figure></div></div>


### Clasificados: conectar oportunidades locales

Anuncios destacados y estándar, búsqueda por categoría, tarjetas flexibles e información de contacto práctica.


<div class="lne lne-wide"><div class="lne-panel lne-sand"><div class="lne-cols" style="grid-template-columns:1fr 1.18fr"><figure class="" style=""><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp lne-scroll" style="aspect-ratio:0.900"><img src="{{ '/assets/images/lne_classifieds_index.jpg' | relative_url }}" alt="Clasificados, índice" loading="lazy" decoding="async"></span><span class="lne-hint">Desliza</span></div><figcaption class="lne-cap">Índice</figcaption></figure><figure class="" style=""><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp" style="aspect-ratio:1.058"><img src="{{ '/assets/images/lne_classifieds_show.jpg' | relative_url }}" alt="Clasificados, ficha de anuncio" loading="lazy" decoding="async"></span></div><figcaption class="lne-cap">Ficha de anuncio</figcaption></figure></div></div></div>


### Obituarios: diseñar con sensibilidad

Un tratamiento conmemorativo sobrio, jerarquía guiada por el retrato, In Memoriam e información del servicio.


<div class="lne lne-wide"><div class="lne-panel lne-quiet"><div class="lne-cols" style="grid-template-columns:1fr 1fr"><figure class="" style=""><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp lne-scroll" style="aspect-ratio:1.000"><img src="{{ '/assets/images/lne_obituaries_index.jpg' | relative_url }}" alt="Obituarios, índice" loading="lazy" decoding="async"></span><span class="lne-hint">Desliza</span></div><figcaption class="lne-cap">Índice</figcaption></figure><figure class="" style=""><div class="lne-screen lne-browser" role="button" tabindex="0"><span class="lne-chrome"><i></i><i></i><i></i><span class="lne-url"></span></span><span class="lne-vp lne-scroll" style="aspect-ratio:1.000"><img src="{{ '/assets/images/lne_obituaries_show.jpg' | relative_url }}" alt="Obituarios, página conmemorativa" loading="lazy" decoding="async"></span><span class="lne-hint">Desliza</span></div><figcaption class="lne-cap">Página conmemorativa</figcaption></figure></div></div></div>


## Impacto

### Del diseño a la implementación

Mi contribución abarcó la modernización progresiva de unas diez secciones. La fidelidad de la implementación fue variable, y en las etapas finales se dio más peso al Design QA para detectar discrepancias y sostener la coherencia.


<div class="lne"><div class="lne-facts"><div><div class="lne-v">113M+</div><div class="lne-l">Páginas vistas en los periodos reportados</div></div><div><div class="lne-v">14.8M</div><div class="lne-l">Usuarios totales en 2026*</div></div><div><div class="lne-v">56%</div><div class="lne-l">Cuota móvil en 2026*</div></div></div></div>


Las páginas vistas por usuario aumentaron mientras la duración media de sesión disminuyó. El tráfico a donaciones y las donaciones completadas crecieron, pero la conversión cayó. Estas observaciones apuntan a oportunidades de investigación, no a una prueba de la eficacia del diseño.

<p class="project-caption">Fuente: informes internos de la red, todas las localidades, de 2024 al 1 de diciembre de 2026 (*año parcial). Observaciones a nivel de plataforma, no resultados causales de mi trabajo.</p>

## Aprendizajes

### Devolver al lector a la conversación

Mi contribución más significativa fue defender al usuario principal: el lector. Animé a los stakeholders a replantearse qué busca la gente y qué la motiva a interactuar, equilibrando las necesidades del negocio con las de las personas que dan sentido a la plataforma.

### Diseñar dentro de restricciones reales

Trabajar con stakeholders me enseñó que los productos consolidados cargan con historia, reconocimiento y valor emocional. El mayor reto fue equilibrar la usabilidad con las preferencias del negocio y la continuidad de marca. Las soluciones más gratificantes fueron aquellas en las que la simplicidad se convirtió en el principio central, como Nation y Eventos.

### Qué haría diferente

Simplificaría la experiencia de principio a fin, desde la creación de contenido en el CMS hasta el recorrido del lector, y revisaría el sistema de color para resolver problemas de contraste y accesibilidad.

### Investigación futura

Investigaría si los lectores encuentran lo que necesitan y si el contenido local conecta con sus intereses. Las pruebas de usabilidad, las entrevistas y la analítica de comportamiento podrían orientar el descubrimiento de contenido y las oportunidades de patrocinio relevantes, protegiendo la privacidad y la independencia editorial.

## El diseño nunca está terminado

Este proyecto reforzó mi convicción de que el diseño debe empezar por entender a las personas, no por suponer lo que necesitan. Modernizar una plataforma consolidada exige empatía, negociación, pensamiento crítico y la capacidad de cuestionar decisiones existentes respetando la identidad del producto.

Para mí, el diseño es un proceso continuo de entender, cuestionar y conectar.

{% raw %}<script>(function () {
  "use strict";
  var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function setupCarousel(c) {
    if (c.getAttribute("data-lne-ready")) { return; }
    c.setAttribute("data-lne-ready", "1");
    var viewport = c.querySelector(".lne-viewport");
    var track = c.querySelector(".lne-track");
    var slides = c.querySelectorAll(".lne-slide");
    var tabs = c.querySelectorAll(".lne-seg [role=tab]");
    var prev = c.querySelector(".lne-prev");
    var next = c.querySelector(".lne-next");
    var count = c.querySelector(".lne-count");
    var cur = 0;
    if (reduce) { track.style.transition = "none"; }
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      cur = i;
      track.style.transform = "translateX(" + (-100 * i) + "%)";
      Array.prototype.forEach.call(tabs, function (t, j) { t.setAttribute("aria-selected", String(i === j)); t.tabIndex = (i === j) ? 0 : -1; });
      Array.prototype.forEach.call(slides, function (s, j) {
        s.setAttribute("aria-hidden", String(i !== j));
        Array.prototype.forEach.call(s.querySelectorAll(".lne-screen"), function (el) { el.tabIndex = (i === j) ? 0 : -1; });
      });
      if (prev) { prev.disabled = (i === 0); }
      if (next) { next.disabled = (i === slides.length - 1); }
      if (count) { count.textContent = (i + 1) + " / " + slides.length; }
    }
    Array.prototype.forEach.call(tabs, function (t, i) {
      t.addEventListener("click", function (e) { e.preventDefault(); go(i); });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); tabs[cur].focus(); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); tabs[cur].focus(); }
      });
    });
    if (prev) { prev.addEventListener("click", function (e) { e.preventDefault(); go(cur - 1); }); }
    if (next) { next.addEventListener("click", function (e) { e.preventDefault(); go(cur + 1); }); }
    var startX = null, startY = 0;
    viewport.addEventListener("pointerdown", function (e) { startX = e.clientX; startY = e.clientY; c.removeAttribute("data-lne-swiped"); }, { passive: true });
    viewport.addEventListener("pointerup", function (e) {
      if (startX === null) { return; }
      var dx = e.clientX - startX, dy = e.clientY - startY;
      startX = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) { c.setAttribute("data-lne-swiped", "1"); go(cur + (dx < 0 ? 1 : -1)); }
    }, { passive: true });
    viewport.addEventListener("pointercancel", function () { startX = null; });
    viewport.addEventListener("dragstart", function (e) { e.preventDefault(); });
    go(0);
  }
  function setupTabs(g) {
    if (g.getAttribute("data-lne-ready")) { return; }
    g.setAttribute("data-lne-ready", "1");
    var btns = g.querySelectorAll("[role=tab]");
    function select(i) {
      Array.prototype.forEach.call(btns, function (b, j) {
        b.setAttribute("aria-selected", String(i === j));
        b.tabIndex = (i === j) ? 0 : -1;
        var p = document.getElementById(b.getAttribute("aria-controls"));
        if (p) { p.hidden = (i !== j); }
      });
    }
    Array.prototype.forEach.call(btns, function (b, i) {
      b.addEventListener("click", function (e) { e.preventDefault(); select(i); });
      b.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          var n = (i + (e.key === "ArrowRight" ? 1 : -1) + btns.length) % btns.length;
          select(n); btns[n].focus();
        }
      });
    });
  }
  function viewer() {
    var v = document.querySelector("dialog.lne-viewer");
    if (v) { return v; }
    var first = document.querySelector(".lne[data-close]");
    v = document.createElement("dialog");
    v.className = "lne-viewer";
    v.setAttribute("aria-label", "Image viewer");
    v.innerHTML = "<div class=\"vbar\"><span class=\"vcap\"></span><button type=\"button\" class=\"vclose\"></button></div><div class=\"vscroll\"><img alt=\"\"></div>";
    v.querySelector(".vclose").textContent = first ? first.getAttribute("data-close") : "Close";
    v.querySelector(".vclose").addEventListener("click", function () { v.close(); });
    v.addEventListener("click", function (e) { if (e.target === v || e.target.className === "vscroll") { v.close(); } });
    document.body.appendChild(v);
    return v;
  }
  function setupScreen(s) {
    if (s.getAttribute("data-lne-ready")) { return; }
    s.setAttribute("data-lne-ready", "1");
    function open() {
      var c = s.closest("[data-lne-carousel]");
      if (c && c.getAttribute("data-lne-swiped")) { c.removeAttribute("data-lne-swiped"); return; }
      var im = s.querySelector("img");
      var v = viewer();
      var vi = v.querySelector(".vscroll img");
      vi.src = im.currentSrc || im.src; vi.alt = im.alt;
      v.querySelector(".vcap").textContent = im.alt;
      v.querySelector(".vscroll").scrollTop = 0;
      if (typeof v.showModal === "function") { v.showModal(); } else { window.open(vi.src, "_blank"); }
    }
    s.addEventListener("click", open);
    s.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    var vp = s.querySelector(".lne-vp.lne-scroll");
    if (vp) { vp.addEventListener("scroll", function () { if (vp.scrollTop > 20) { s.classList.add("lne-scrolled"); } }, { passive: true }); }
  }
  function init() {
    each(".lne [data-lne-carousel]", setupCarousel);
    each(".lne [data-lne-tabs]", setupTabs);
    each(".lne .lne-screen", setupScreen);
  }
  init();
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); }
  window.addEventListener("load", init);
  document.addEventListener("turbo:load", init);
  document.addEventListener("turbolinks:load", init);
  document.addEventListener("pjax:complete", init);
  document.addEventListener("swup:contentReplaced", init);
})();
</script>{% endraw %}
