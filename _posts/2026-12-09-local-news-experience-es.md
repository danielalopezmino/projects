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
---

<link rel="stylesheet" href="{{ '/assets/css/lne-case-study.css' | relative_url }}">


## Contexto

Una red de noticias locales que da servicio a múltiples comunidades a través de una plataforma digital compartida. El producto conecta a lectores, editores locales, franquiciados y anunciantes.

Mi trabajo se centró en el diseño de interfaz, las estructuras editoriales, la adaptación responsive y la defensa del lector dentro de decisiones lideradas por negocio.


<div class="lne" data-close="Cerrar"><div class="facts"><div><div class="v">≈10</div><div class="l">Secciones diseñadas o rediseñadas</div></div><div><div class="v">5</div><div class="l">Layouts de portada en producción</div></div><div><div class="v">3</div><div class="l">Formatos responsive</div></div></div></div>


## El reto

### Tres perspectivas compitiendo por la misma pantalla

La interfaz heredada mezclaba publicidad y contenido editorial, lo que hacía menos claras las prioridades visuales. Planteé la importancia del lector en las reuniones con stakeholders. El cliente se mostró reticente al principio, pero las propuestas navegables ayudaron a respaldar una modernización por fases.


<div class="lne wide"><div class="band"><div class="arches" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div class="arch"><span class="t">Lectores</span><p>Información local relevante y fácil de leer.</p></div><div class="arch"><span class="t">Editores</span><p>Flexibilidad para publicar y organizar contenido.</p></div><div class="arch"><span class="t">Negocio</span><p>Publicidad, necesidades de los franquiciados y reconocimiento de marca.</p></div></div></div></div>


## Auditoría UX

El diagnóstico inicial se basó en mi observación profesional, no en una investigación formal con usuarios. Identifiqué oportunidades en jerarquía visual, integración publicitaria, navegación y organización responsive.


<div class="lne wide"><div class="panel grey"><div class="audit wire"><figure class="" style=""><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp" style="aspect-ratio:1.777"><img src="{{ '/assets/images/lne_home_before.jpg' | relative_url }}" alt="Portada heredada, wireframe reconstruido" loading="lazy" decoding="async"></span></div><figcaption class="lne-cap">Portada heredada</figcaption></figure><div class="stack"><figure class="" style=""><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp" style="aspect-ratio:1.777"><img src="{{ '/assets/images/lne_article_before.jpg' | relative_url }}" alt="Artículo heredado, wireframe reconstruido" loading="lazy" decoding="async"></span></div><figcaption class="lne-cap">Artículo heredado</figcaption></figure><figure class="" style=""><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp" style="aspect-ratio:1.777"><img src="{{ '/assets/images/lne_events_before.jpg' | relative_url }}" alt="Eventos heredados, wireframe reconstruido" loading="lazy" decoding="async"></span></div><figcaption class="lne-cap">Eventos heredados</figcaption></figure></div></div></div><p class="lne-note">Reconstrucciones simplificadas de las pantallas heredadas. Ilustran la estructura, no problemas de usabilidad medidos.</p></div>


## Estrategia de diseño

### Evolución, no revolución

Modernizar el lenguaje visual existente sin perder el reconocimiento de marca. Priorizar el contenido editorial, conservar los espacios comerciales y reorganizar la navegación en torno a las necesidades del usuario y las llamadas a la acción importantes. Periódicos y revistas digitales inspiraron el enfoque visual.


<div class="lne wide"><div class="band"><div class="arches" style="grid-template-columns:repeat(5,minmax(0,1fr))"><div class="arch"><span class="n">01</span><span class="t">Diagnosticar</span><p>Auditar jerarquía, publicidad, navegación y comportamiento responsive.</p></div><div class="arch"><span class="n">02</span><span class="t">Definir</span><p>Fijar una estrategia evolutiva que proteja el reconocimiento de marca.</p></div><div class="arch"><span class="n">03</span><span class="t">Prototipar</span><p>Entregar prototipos navegables y PDFs para revisión del cliente.</p></div><div class="arch"><span class="n">04</span><span class="t">Aprobar</span><p>El cliente presenta los diseños a un comité para su aprobación final.</p></div><div class="arch"><span class="n">05</span><span class="t">Construir y QA</span><p>Implementación por fases, con más Design QA en las etapas finales.</p></div></div></div></div>


## Portada

### Una plataforma. Cinco formas de contar una historia.

A petición del cliente, diseñé cinco layouts de portada que los editores locales cambian directamente desde el CMS, sin intervención de desarrollo. Todos conservan el espacio publicitario y ofrecen distintas formas de priorizar las noticias según las necesidades editoriales.

Las proporciones de imagen no estaban estandarizadas: los editores conservan libertad sobre lo que suben, así que los layouts debían admitir formatos inconsistentes. El lenguaje visual se modernizó en lugar de reemplazarse.


<div class="lne wide"><div class="panel ink" data-carousel><div class="cc-head"><div class="seg" role="tablist" aria-label="Antes y después"><button type="button" role="tab" id="lne-c1t0" aria-controls="lne-c1s0" aria-selected="true">Antes</button><button type="button" role="tab" id="lne-c1t1" aria-controls="lne-c1s1" aria-selected="false" tabindex="-1">Después</button></div><div class="cc-nav"><button type="button" class="prev" aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><span class="count">1 / 2</span><button type="button" class="next" aria-label="Siguiente"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div></div><div class="track"><div class="slide wire" role="tabpanel" id="lne-c1s0" aria-labelledby="lne-c1t0"><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp" style="aspect-ratio:1.778"><img src="{{ '/assets/images/lne_home_before.jpg' | relative_url }}" alt="Antes: estructura heredada única de la portada" loading="lazy" decoding="async"></span></div><p class="lne-cap"><span>Estructura heredada única</span><span class="tag">Antes</span></p></div><div class="slide" role="tabpanel" id="lne-c1s1" aria-labelledby="lne-c1t1"><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp scroll" style="aspect-ratio:1.778"><img src="{{ '/assets/images/lne_home_desktop.jpg' | relative_url }}" alt="Después: layout por defecto modernizado" loading="lazy" decoding="async"></span><span class="hint">Desliza</span></div><p class="lne-cap"><span>Layout por defecto modernizado</span><span class="tag">Después</span></p></div></div></div></div>


### Tres layouts de uso frecuente

Estos tres layouts están entre los más usados por los editores de la red, según los datos de uso compartidos por el equipo de desarrollo.


<div class="lne wide"><div class="panel warm"><div data-tabs><div class="tabs" role="tablist" aria-label="Layouts de portada"><button type="button" role="tab" id="lne-t0" aria-controls="lne-p0" aria-selected="true" tabindex="0">Por defecto</button><button type="button" role="tab" id="lne-t1" aria-controls="lne-p1" aria-selected="false" tabindex="-1">Layout 2</button><button type="button" role="tab" id="lne-t2" aria-controls="lne-p2" aria-selected="false" tabindex="-1">Layout 4</button></div><div class="tabpane" role="tabpanel" id="lne-p0" aria-labelledby="lne-t0"><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp" style="aspect-ratio:1.364"><img src="{{ '/assets/images/lne_home_desktop.jpg' | relative_url }}" alt="Por defecto: Estructura editorial equilibrada" loading="lazy" decoding="async"></span></div><p class="lne-cap">Estructura editorial equilibrada</p></div><div class="tabpane" role="tabpanel" id="lne-p1" aria-labelledby="lne-t1" hidden><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp" style="aspect-ratio:1.432"><img src="{{ '/assets/images/lne_home_layout2.jpg' | relative_url }}" alt="Layout 2: Noticia destacada inmersiva" loading="lazy" decoding="async"></span></div><p class="lne-cap">Noticia destacada inmersiva</p></div><div class="tabpane" role="tabpanel" id="lne-p2" aria-labelledby="lne-t2" hidden><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp" style="aspect-ratio:1.340"><img src="{{ '/assets/images/lne_home_layout4.jpg' | relative_url }}" alt="Layout 4: Jerarquía estilo revista" loading="lazy" decoding="async"></span></div><p class="lne-cap">Jerarquía estilo revista</p></div></div></div></div>


## Artículo

### Afinar la experiencia de lectura

La intervención en el artículo fue deliberadamente acotada: ajustes de estilo y espaciado dentro del sistema de diseño existente. La imagen principal destacada fue un requisito del cliente; la tipografía, la newsletter, la publicidad y los módulos relacionados ya estaban definidos.

El audio opcional se incorporó por iniciativa del cliente. En móvil, la publicidad sigue reglas por párrafo para no interrumpir el texto a mitad de un párrafo.


<div class="lne wide"><div class="panel ink" data-carousel><div class="cc-head"><div class="seg" role="tablist" aria-label="Antes y después"><button type="button" role="tab" id="lne-c2t0" aria-controls="lne-c2s0" aria-selected="true">Antes</button><button type="button" role="tab" id="lne-c2t1" aria-controls="lne-c2s1" aria-selected="false" tabindex="-1">Después</button></div><div class="cc-nav"><button type="button" class="prev" aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><span class="count">1 / 2</span><button type="button" class="next" aria-label="Siguiente"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div></div><div class="track"><div class="slide wire" role="tabpanel" id="lne-c2s0" aria-labelledby="lne-c2t0"><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp" style="aspect-ratio:1.778"><img src="{{ '/assets/images/lne_article_before.jpg' | relative_url }}" alt="Antes: reconstrucción estructural del artículo" loading="lazy" decoding="async"></span></div><p class="lne-cap"><span>Estructura heredada del artículo</span><span class="tag">Antes</span></p></div><div class="slide" role="tabpanel" id="lne-c2s1" aria-labelledby="lne-c2t1"><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp scroll" style="aspect-ratio:1.778"><img src="{{ '/assets/images/lne_article_after.jpg' | relative_url }}" alt="Después: artículo en escritorio con reproductor de audio" loading="lazy" decoding="async"></span><span class="hint">Desliza</span></div><p class="lne-cap"><span>Artículo con reproductor de audio opcional</span><span class="tag">Después</span></p></div></div></div></div>


## Eventos

### Del descubrimiento a la participación

La interfaz de eventos organiza fecha, categoría, ubicación y hora en tarjetas fáciles de escanear. Las acciones de calendario y mapa se sitúan junto a la información del evento. El layout conserva el espacio publicitario y una acción destacada para enviar eventos.


<div class="lne wide"><div class="panel ink" data-carousel><div class="cc-head"><div class="seg" role="tablist" aria-label="Antes y después"><button type="button" role="tab" id="lne-c3t0" aria-controls="lne-c3s0" aria-selected="true">Antes</button><button type="button" role="tab" id="lne-c3t1" aria-controls="lne-c3s1" aria-selected="false" tabindex="-1">Después</button></div><div class="cc-nav"><button type="button" class="prev" aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><span class="count">1 / 2</span><button type="button" class="next" aria-label="Siguiente"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div></div><div class="track"><div class="slide wire" role="tabpanel" id="lne-c3s0" aria-labelledby="lne-c3t0"><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp" style="aspect-ratio:1.778"><img src="{{ '/assets/images/lne_events_before.jpg' | relative_url }}" alt="Antes: reconstrucción estructural de eventos" loading="lazy" decoding="async"></span></div><p class="lne-cap"><span>Estructura heredada de eventos</span><span class="tag">Antes</span></p></div><div class="slide" role="tabpanel" id="lne-c3s1" aria-labelledby="lne-c3t1"><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp scroll" style="aspect-ratio:1.778"><img src="{{ '/assets/images/lne_events_desktop.jpg' | relative_url }}" alt="Después: índice de eventos, escritorio" loading="lazy" decoding="async"></span><span class="hint">Desliza</span></div><p class="lne-cap"><span>Índice de eventos, escritorio</span><span class="tag">Después</span></p></div></div></div></div>



<div class="lne wide"><div class="panel warm"><div class="flow"><figure class="" style=""><div class="screen phone" role="button" tabindex="0"><span class="bezel"><span class="status" aria-hidden="true"><span>9:41</span><i class="island"></i><i class="bat"></i></span><span class="vp scroll" style="aspect-ratio:0.460"><img src="{{ '/assets/images/lne_events_mobile.jpg' | relative_url }}" alt="Índice de eventos, móvil" loading="lazy" decoding="async"></span></span><span class="hint">Desliza</span></div><figcaption class="lne-cap">1. Descubrir: índice de eventos</figcaption></figure><svg class="arrow" viewBox="0 0 64 24" aria-hidden="true"><path d="M2 12h58M50 3l10 9-10 9"/></svg><figure class="" style=""><div class="screen phone" role="button" tabindex="0"><span class="bezel"><span class="status" aria-hidden="true"><span>9:41</span><i class="island"></i><i class="bat"></i></span><span class="vp scroll" style="aspect-ratio:0.460"><img src="{{ '/assets/images/lne_event_detail_mobile.jpg' | relative_url }}" alt="Detalle de evento, móvil" loading="lazy" decoding="async"></span></span><span class="hint">Desliza</span></div><figcaption class="lne-cap">2. Participar: detalle del evento</figcaption></figure></div></div></div>


## Diseño responsive

### Distintos dispositivos. Una sola experiencia editorial.

El móvil siguió siendo la principal categoría de dispositivo en los periodos reportados, mientras el escritorio ganaba cuota. Este contexto refuerza la importancia de adaptar la jerarquía, el flujo de lectura, la funcionalidad y los espacios comerciales a cada dispositivo.


<div class="lne"><div class="chart"><ul class="legend"><li><span class="sw m"></span>Móvil</li><li><span class="sw d"></span>Escritorio</li><li><span class="sw o"></span>Otros</li></ul><div class="brow"><b>2024</b><div class="stack" role="img" aria-label="2024: móvil 70%, escritorio 27%, otros 3%"><span class="m" style="flex:70">70%</span><span class="d" style="flex:27">27%</span><span class="o" style="flex:3"></span></div></div><div class="brow"><b>2025</b><div class="stack" role="img" aria-label="2025: móvil 64%, escritorio 33%, otros 3%"><span class="m" style="flex:64">64%</span><span class="d" style="flex:33">33%</span><span class="o" style="flex:3"></span></div></div><div class="brow"><b>2026*</b><div class="stack" role="img" aria-label="2026*: móvil 56%, escritorio 42%, otros 2%"><span class="m" style="flex:56">56%</span><span class="d" style="flex:42">42%</span><span class="o" style="flex:2"></span></div></div><p class="lne-note">Cuota de sesiones por dispositivo. Fuente: informes internos de la red; *2026 hasta el 1 de diciembre. Redondeado.</p></div></div>


### Priorización de contenido: portada


<div class="lne wide"><div class="panel warm"><div class="row"><figure class="" style="width:58%"><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp" style="aspect-ratio:1.364"><img src="{{ '/assets/images/lne_home_desktop.jpg' | relative_url }}" alt="Portada, escritorio" loading="lazy" decoding="async"></span></div><figcaption class="lne-cap">Escritorio</figcaption></figure><figure class="" style="width:22%"><div class="screen tablet" role="button" tabindex="0"><span class="bezel"><span class="vp scroll" style="aspect-ratio:0.620"><img src="{{ '/assets/images/lne_home_tablet.jpg' | relative_url }}" alt="Portada, tablet 960" loading="lazy" decoding="async"></span></span><span class="hint">Desliza</span></div><figcaption class="lne-cap">Tablet, 960</figcaption></figure><figure class="" style="width:13%"><div class="screen phone" role="button" tabindex="0"><span class="bezel"><span class="status" aria-hidden="true"><span>9:41</span><i class="island"></i><i class="bat"></i></span><span class="vp scroll" style="aspect-ratio:0.460"><img src="{{ '/assets/images/lne_home_mobile.jpg' | relative_url }}" alt="Portada, móvil" loading="lazy" decoding="async"></span></span><span class="hint">Desliza</span></div><figcaption class="lne-cap">Móvil</figcaption></figure></div></div><div class="duo" style="margin-top:clamp(16px,2.2vw,28px)"><div><div class="panel cool"><div class="overlap"><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp" style="aspect-ratio:1.400"><img src="{{ '/assets/images/lne_home_layout2.jpg' | relative_url }}" alt="Layout 2, escritorio" loading="lazy" decoding="async"></span></div><div class="screen phone" role="button" tabindex="0"><span class="bezel"><span class="status" aria-hidden="true"><span>9:41</span><i class="island"></i><i class="bat"></i></span><span class="vp scroll" style="aspect-ratio:0.460"><img src="{{ '/assets/images/lne_layout2_mobile.jpg' | relative_url }}" alt="Layout 2, móvil" loading="lazy" decoding="async"></span></span><span class="hint">Desliza</span></div></div></div><p class="lne-cap center">Layout 2: escritorio y móvil</p></div><div><div class="panel warm"><div class="overlap"><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp scroll" style="aspect-ratio:1.400"><img src="{{ '/assets/images/lne_home_layout4.jpg' | relative_url }}" alt="Layout 4, escritorio" loading="lazy" decoding="async"></span><span class="hint">Desliza</span></div><div class="screen phone" role="button" tabindex="0"><span class="bezel"><span class="status" aria-hidden="true"><span>9:41</span><i class="island"></i><i class="bat"></i></span><span class="vp scroll" style="aspect-ratio:0.460"><img src="{{ '/assets/images/lne_layout4_mobile.jpg' | relative_url }}" alt="Layout 4, móvil" loading="lazy" decoding="async"></span></span><span class="hint">Desliza</span></div></div></div><p class="lne-cap center">Layout 4: escritorio y móvil</p></div></div></div>


### Continuidad de lectura y consistencia funcional


<div class="lne wide"><div class="duo"><div><div class="panel sand"><div class="overlap"><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp scroll" style="aspect-ratio:1.200"><img src="{{ '/assets/images/lne_article_desktop.jpg' | relative_url }}" alt="Artículo, escritorio" loading="lazy" decoding="async"></span><span class="hint">Desliza</span></div><div class="screen phone" role="button" tabindex="0"><span class="bezel"><span class="status" aria-hidden="true"><span>9:41</span><i class="island"></i><i class="bat"></i></span><span class="vp scroll" style="aspect-ratio:0.460"><img src="{{ '/assets/images/lne_article_mobile.jpg' | relative_url }}" alt="Artículo, móvil" loading="lazy" decoding="async"></span></span><span class="hint">Desliza</span></div></div></div><p class="lne-cap center">Artículo: continuidad de lectura</p></div><div><div class="panel cool"><div class="overlap"><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp scroll" style="aspect-ratio:1.200"><img src="{{ '/assets/images/lne_events_desktop.jpg' | relative_url }}" alt="Índice de eventos, escritorio" loading="lazy" decoding="async"></span><span class="hint">Desliza</span></div><div class="screen phone" role="button" tabindex="0"><span class="bezel"><span class="status" aria-hidden="true"><span>9:41</span><i class="island"></i><i class="bat"></i></span><span class="vp scroll" style="aspect-ratio:0.460"><img src="{{ '/assets/images/lne_events_mobile.jpg' | relative_url }}" alt="Índice de eventos, móvil" loading="lazy" decoding="async"></span></span><span class="hint">Desliza</span></div></div></div><p class="lne-cap center">Eventos: consistencia funcional</p></div></div></div>


## Más allá del rediseño

### Coherencia sin uniformidad

Más allá del contenido editorial, la plataforma da cabida a la búsqueda de inmuebles, los clasificados locales, las conmemoraciones y el apoyo económico al periodismo local. Cada uno tiene requisitos funcionales y emocionales distintos dentro de un lenguaje visual compartido.

### Inmobiliaria: descubrir propiedades

Controles de búsqueda, tarjetas de propiedad, jerarquía de precios, galería de fotos, mapa y contacto con el agente.


<div class="lne wide"><div class="panel warm"><div class="cols" style="grid-template-columns:1fr 1fr"><figure class="" style=""><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp scroll" style="aspect-ratio:1.000"><img src="{{ '/assets/images/lne_realestate_index.jpg' | relative_url }}" alt="Inmobiliaria, índice" loading="lazy" decoding="async"></span><span class="hint">Desliza</span></div><figcaption class="lne-cap">Índice</figcaption></figure><figure class="" style=""><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp scroll" style="aspect-ratio:1.000"><img src="{{ '/assets/images/lne_realestate_show.jpg' | relative_url }}" alt="Inmobiliaria, ficha de propiedad" loading="lazy" decoding="async"></span><span class="hint">Desliza</span></div><figcaption class="lne-cap">Ficha de propiedad</figcaption></figure></div></div></div>


### Donaciones: apoyar el periodismo local

Selección de frecuencia e importe, formulario de pago, CTA de contribución contextual y reconocimiento a donantes.


<div class="lne wide"><div class="panel cool"><figure class="" style="max-width:860px;margin:0 auto"><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp scroll" style="aspect-ratio:1.250"><img src="{{ '/assets/images/lne_donations.jpg' | relative_url }}" alt="Donaciones, landing y pago" loading="lazy" decoding="async"></span><span class="hint">Desliza</span></div><figcaption class="lne-cap">Landing y pago</figcaption></figure></div></div>


### Clasificados: conectar oportunidades locales

Anuncios destacados y estándar, búsqueda por categoría, tarjetas flexibles e información de contacto práctica.


<div class="lne wide"><div class="panel sand"><div class="cols" style="grid-template-columns:1fr 1.18fr"><figure class="" style=""><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp scroll" style="aspect-ratio:0.900"><img src="{{ '/assets/images/lne_classifieds_index.jpg' | relative_url }}" alt="Clasificados, índice" loading="lazy" decoding="async"></span><span class="hint">Desliza</span></div><figcaption class="lne-cap">Índice</figcaption></figure><figure class="" style=""><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp" style="aspect-ratio:1.058"><img src="{{ '/assets/images/lne_classifieds_show.jpg' | relative_url }}" alt="Clasificados, ficha de anuncio" loading="lazy" decoding="async"></span></div><figcaption class="lne-cap">Ficha de anuncio</figcaption></figure></div></div></div>


### Obituarios: diseñar con sensibilidad

Un tratamiento conmemorativo sobrio, jerarquía guiada por el retrato, In Memoriam e información del servicio.


<div class="lne wide"><div class="panel quiet"><div class="cols" style="grid-template-columns:1fr 1fr"><figure class="" style=""><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp scroll" style="aspect-ratio:1.000"><img src="{{ '/assets/images/lne_obituaries_index.jpg' | relative_url }}" alt="Obituarios, índice" loading="lazy" decoding="async"></span><span class="hint">Desliza</span></div><figcaption class="lne-cap">Índice</figcaption></figure><figure class="" style=""><div class="screen browser" role="button" tabindex="0"><span class="chrome"><i></i><i></i><i></i><span class="url"></span></span><span class="vp scroll" style="aspect-ratio:1.000"><img src="{{ '/assets/images/lne_obituaries_show.jpg' | relative_url }}" alt="Obituarios, página conmemorativa" loading="lazy" decoding="async"></span><span class="hint">Desliza</span></div><figcaption class="lne-cap">Página conmemorativa</figcaption></figure></div></div></div>


## Impacto

### Del diseño a la implementación

Mi contribución abarcó la modernización progresiva de unas diez secciones. La fidelidad de la implementación fue variable, y en las etapas finales se dio más peso al Design QA para detectar discrepancias y sostener la coherencia.


<div class="lne"><div class="facts"><div><div class="v">113M+</div><div class="l">Páginas vistas en los periodos reportados</div></div><div><div class="v">14.8M</div><div class="l">Usuarios totales en 2026*</div></div><div><div class="v">56%</div><div class="l">Cuota móvil en 2026*</div></div></div></div>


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


<script src="{{ '/assets/js/lne-case-study.js' | relative_url }}" defer></script>
