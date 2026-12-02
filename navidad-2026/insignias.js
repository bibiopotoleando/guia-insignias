const badgeData = [{"id": "nadal26_gordo", "nombre": "El Gordo del Bosque", "detalle": "El Gordo del Bosque"}, {"id": "nadal26_segundo", "nombre": "La Fortuna del Bosque", "detalle": "El Gordo del Bosque"}, {"id": "nadal26_terceiro", "nombre": "Un Poco de Suerte", "detalle": "El Gordo del Bosque"}, {"id": "nadal26_sorte", "nombre": "La Suerte Llamó a la Puerta", "detalle": "El Gordo del Bosque"}, {"id": "nadal26_juego_regalos", "nombre": "Maestría de los Regalos", "detalle": "Regalos revueltos"}, {"id": "nadal26_juego_frase", "nombre": "Maestría de las Palabras", "detalle": "La frase de Navidad"}, {"id": "nadal26_juego_taller", "nombre": "Detective del Taller", "detalle": "El taller de las letras"}, {"id": "nadal26_juego_cartas", "nombre": "Campeón del Taller", "detalle": "Cartas del taller"}, {"id": "nadal26_juego_escape", "nombre": "Llave del Bosque Nevado", "detalle": "Escape del bosque nevado"}];
(() => {
  const script = document.currentScript;
  const section = document.createElement('section');
  section.className = 'navidad-2026';
  section.id = 'insignias-navidad-2026';
  section.setAttribute('aria-labelledby','navidad-insignias-title');
  section.innerHTML = '<header><p>Navidad en el Bosque</p><h2 id="navidad-insignias-title">Insignias de Navidad 2026</h2></header><ul class="navidad-grid"></ul>';
  const grid = section.querySelector('ul');
  const native = new Map(Array.from(document.querySelectorAll('.badge img[src]'), image => [
    image.getAttribute('src').split('/').pop().split('?')[0], image.closest('.badge')
  ]));
  for (const badge of badgeData) {
    const name = badge.id + '.png';
    const original = native.get(name);
    const owned = original && !original.classList.contains('locked');
    if (original) {
      original.hidden = true;
      original.style.setProperty('display', 'none', 'important');
      const group = original.closest('.category');
      if (group && Array.from(group.querySelectorAll('.badge')).every(card => card.hidden)) group.hidden = true;
    }
    const card = document.createElement('li');
    card.className = 'navidad-insignia' + (owned ? ' conseguida' : '');
    const image = new Image();
    image.alt = '';
    image.loading = 'lazy';
    image.src = new URL('../im%C3%A1genes/' + name, script.src);
    image.addEventListener('error', () => image.remove(), { once:true });
    const label = document.createElement('strong');
    label.textContent = badge.nombre;
    const source = document.createElement('span');
    source.textContent = badge.detalle;
    card.append(image, label, source);
    if (script.dataset.personal === 'true' || document.querySelector('.badge, .stats')) {
      const status = document.createElement('span');
      status.className = 'navidad-estado';
      status.textContent = owned ? 'Desbloqueada' : 'Por conseguir';
      card.append(status);
    }
    grid.append(card);
  }
  script.parentElement.insertBefore(section, script);
})();
