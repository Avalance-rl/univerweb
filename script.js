  details.setAttribute('aria-label', 'Подробности новости');

  const cat = document.createElement('div');
  cat.className = 'kicker';
  cat.textContent = 'Категория: ' + (news.category || 'Общее');

  const teaser = document.createElement('p');
  teaser.textContent = news.teaser || '';

  details.appendChild(cat);
  details.appendChild(teaser);

  const actions = document.createElement('div');
  actions.className = 'actions';

  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.type = 'button';
  btn.textContent = 'Читать далее';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', details.id);

  btn.addEventListener('click', () => toggle(details, btn));

  actions.appendChild(btn);

  art.appendChild(h2);
  art.appendChild(meta);
  art.appendChild(actions);
  art.appendChild(details);

  newsGrid.appendChild(art);
}

function toggle(detailsEl, btn) {
  const isOpen = detailsEl.classList.contains('open');

  if (isOpen) {
    detailsEl.style.maxHeight = detailsEl.scrollHeight + 'px';
    requestAnimationFrame(() => {
      detailsEl.style.maxHeight = '0px';
      detailsEl.classList.remove('open');
      btn.textContent = 'Читать далее';
      btn.setAttribute('aria-expanded', 'false');
    });
  } else {
    detailsEl.classList.add('open');
    detailsEl.style.maxHeight = detailsEl.scrollHeight + 'px';
    btn.textContent = 'Свернуть';
    btn.setAttribute('aria-expanded', 'true');

    detailsEl.addEventListener('transitionend', function unset(e) {
      if (e.propertyName === 'max-height') {
        detailsEl.style.maxHeight = 'none';
        detailsEl.removeEventListener('transitionend', unset);
      }
    });
  }
}

loadNews();
})();
