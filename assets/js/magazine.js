(() => {
  const topics = document.querySelector('.topics-toggle');
  if (topics) {
    topics.hidden = false;
    topics.onclick = () => topics.setAttribute('aria-expanded', String(topics.getAttribute('aria-expanded') !== 'true'));
    topics.parentElement.onkeydown = e => {
      if(e.key === 'Escape') { topics.setAttribute('aria-expanded','false'); topics.focus(); }
    };
  }
  const post = document.querySelector('.post-single');
  if (!post) return;
  const toc = post.querySelector('details.toc');
  if (toc) {
    toc.addEventListener('click', event => {
      if (event.target.closest('a')) toc.open = false;
    });
    document.addEventListener('click', e => { if (!toc.contains(e.target)) toc.open = false; });
    document.addEventListener('keydown', e => {
      if(e.key === 'Escape' && toc.open){toc.open = false; toc.querySelector('summary').focus();}
    });
  }
  const photos = Array.from(post.querySelectorAll('.entry-cover img, .post-content img:not(.in-text)'))
    .filter(img => !img.closest('button') && !img.src.startsWith('data:'));
  if (!photos.length) return;
  const modal = document.createElement('dialog');
  modal.className = 'viewer';
  modal.setAttribute('aria-label','Galerie de l’article');
  modal.innerHTML = '<div class="picture"><img alt=""></div><div class="bar"><button aria-label="Image précédente">←</button><span aria-live="polite"></span><button aria-label="Image suivante">→</button><button class="zoom" aria-label="Agrandir ou réduire">＋</button><button class="close" aria-label="Fermer" autofocus>×</button></div>';
  document.body.append(modal);
  const [prev,next,zoom,close] = modal.querySelectorAll('button');
  const picture = modal.querySelector('img');
  const caption = modal.querySelector('span');
  let current = 0, start;
  function show(n){
    current = (n + photos.length) % photos.length;
    const source = photos[current];
    picture.src = source.src;
    picture.alt = source.alt;
    caption.textContent = (current+1) + ' / ' + photos.length + '  ' + (source.alt || source.closest('figure')?.querySelector('figcaption')?.innerText || '');
    modal.classList.remove('enlarged');
    zoom.textContent = '＋';
    picture.parentElement.scrollTo(0,0);
  }
  photos.forEach((img,i) => {
    const link = img.closest('a');
    if(link && link.href !== img.src) return;
    if(!link) {
      img.tabIndex = 0;
      img.setAttribute('role','button');
      img.setAttribute('aria-label','Agrandir · '+(img.alt || 'Image '+(i+1)));
      img.onkeydown = e => { if(['Enter',' '].includes(e.key)){ e.preventDefault(); img.click(); } };
    }
    img.classList.add('zoomable');
    (link || img).addEventListener('click',e=>{
      if(e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      show(i);
      modal.showModal();
    });
  });
  prev.hidden = next.hidden = photos.length < 2;
  prev.onclick = () => show(current-1);
  next.onclick = () => show(current+1);
  zoom.onclick = picture.onclick = () => {
    zoom.textContent = modal.classList.toggle('enlarged') ? '−' : '＋';
  };
  close.onclick = () => modal.close();
  modal.onclick = e => { if(e.target === modal || e.target === picture.parentElement) modal.close(); };
  modal.onkeydown = e => {
    if(modal.classList.contains('enlarged')) return;
    if(e.key === 'ArrowLeft') prev.click();
    if(e.key === 'ArrowRight') next.click();
  };
  picture.ontouchstart = e => { start = e.touches.length === 1 ? e.touches[0].clientX : null; };
  picture.ontouchend = e => {
    if(start == null || modal.classList.contains('enlarged')) return;
    const delta = e.changedTouches[0].clientX-start;
    if(Math.abs(delta)>65) show(current - Math.sign(delta));
  };
})();
