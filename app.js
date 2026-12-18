const gallery = document.querySelector('#gallery');
const dialog = document.querySelector('dialog');
const player = document.querySelector('#player');
const filters = [...document.querySelectorAll('.filters button')];
function openVideo(video) {
  document.querySelector('#player-title').textContent=video.title;
  const frame=document.createElement('iframe');
  frame.src='https://drive.google.com/file/d/'+video.id+'/preview?autoplay=1';
  frame.title=video.title;
  frame.loading='eager';
  frame.allow='autoplay; fullscreen';
  frame.allowFullscreen=true;
  frame.referrerPolicy='strict-origin-when-cross-origin';
  player.replaceChildren(frame);
  dialog.showModal();
}
function videoCard(video, index) {
  const card = document.createElement('button');
  card.className = 'card';
  card.innerHTML = '<span class="frame"><img loading="lazy" alt=""></span><strong></strong>';
  const image = card.querySelector('img');
  if (video.thumbnail) {
    image.onerror = () => {
      const fallback = document.createElement("span");
      fallback.textContent = "AI animation";
      fallback.setAttribute("aria-hidden", "true");
      image.replaceWith(fallback);
    };
  } else {
    image.onerror = () => image.remove();
  }
  image.src = video.thumbnail || (video.name==='Sequence 01.mp4' && video.folder==='Libera' ? 'thumbs/libera-collection-branded.svg' : 'thumbs/'+video.id+'.svg');
  card.querySelector('strong').textContent = video.title;

  card.onclick = () => openVideo(video);
  card.style.setProperty('--delay', (index % 3) * 65 + 'ms');
  observer.observe(card);
  return card;
}
function show(group, selected='All') {
  filters.forEach(button => button.setAttribute('aria-pressed',button.textContent === group));
  gallery.replaceChildren();
  const choices=document.querySelector('#categories');
  choices.replaceChildren();
  choices.hidden=group==='Graphic design';
  choices.setAttribute('aria-label',group==='Local'?'Local clients':'International video categories');
  const items=videos.filter(video=>video.group===group);
  const categories=group==='International'
    ? ['AI Pixar and Cartoon Animations','UGC talking heads','E-commerce Videos','Other Creative Edits']
    : ['Pentium City',...new Set(items.map(video=>video.folder.trim()).filter(name=>name.toLowerCase()!=='pentium city'))];
  for(const name of ['All',...categories]){
    const button=document.createElement('button');
    button.textContent=name;
    button.setAttribute('aria-pressed',String(name===selected));
    button.onclick=()=>{show(group,name);[...choices.children].find(b=>b.textContent===name)?.focus({preventScroll:true});};
    choices.append(button);
  }
  if(group!=='Graphic design'){
    for(const category of categories){
      if(selected!=='All'&&selected!==category)continue;
      const collection=items.filter(video=>group==='International'
        ? video.category===category
        : video.folder.trim().toLowerCase()===category.toLowerCase());
      if(!collection.length)continue;
      const heading=document.createElement('h3');
      heading.className='collection-title';
      heading.textContent=category;
      gallery.append(heading,...collection.map(videoCard));
    }
    return;
  }
  if (group === 'Graphic design') {
    gallery.innerHTML = '<article class="design"><img src="cover.jpg" alt="MovIQ Labs purple brand identity"><h3>ROYAL 24 · Graphic design archive</h3><iframe class="fb" title="ROYAL 24 Facebook design posts" loading="lazy" src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fpeople%2FROYAL-24%2F61571776544625%2F&amp;tabs=timeline&amp;width=500&amp;height=480"></iframe><a class="pill" href="https://www.facebook.com/people/ROYAL-24/61571776544625/photos/" target="_blank" rel="noopener">View designs on Facebook</a></article>';
    return;
  }

}
filters.forEach(button => button.onclick = () => show(button.textContent));
document.querySelector('#close').onclick = () => dialog.close();
dialog.addEventListener('close', () => {
  const film = player.querySelector('video');
  player.replaceChildren();
  if (film) {
    film.pause();
    film.removeAttribute('src');
    film.load();
  }
});

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if(entry.isIntersecting){ entry.target.classList.add('rise'); observer.unobserve(entry.target); }
}),{threshold:.12});
document.querySelectorAll('.hero-copy,.section h2,#portrait,.filters,#bio p,#bio dl,.contact .pill,.kicker').forEach(el => observer.observe(el));
show('International');

const highlightedGallery = document.querySelector('#highlighted-gallery');
if (highlightedGallery) {
  const highlightThumbnails = {
    "1mOyPUwq2LonDwSuyPXWeTQfs89MyBqNX": "highlight-acer.svg",
    "1NPHrazpo22Hftg0Yszw2eTB0jOb6-pQj": "highlight-black-friday.svg",
    "1qoSqG_TzJVMCnVA_8PQOAdYf4FOWKYQd": "highlight-monitors.svg",
    "17mgKCZF8DCo9hSGfB0EKsXwXG5-eWWpe": "highlight-pc-build.svg",
    "1J7jnmmOBy38Bdua8o6Xf96ptGYUcA1QL": "highlight-subwoofer.svg"
  };
  const highlights = videos.filter(video =>
    video.group === 'Local' && video.folder.trim().toLowerCase() === 'pentium city'
  ).map(video => ({ ...video, thumbnail: highlightThumbnails[video.id] }));
  highlights.push({
    id: '1kiEGFLwQ4OKq2j6N1wa8D5voZEvrWCkl',
    title: 'Skeleton AI — The Suit',
    thumbnail: 'highlight-skeleton.svg'
  });
  highlightedGallery.append(...highlights.map(videoCard));
}




document.addEventListener('visibilitychange', () => {
  if (!document.hidden || !dialog.open) return;
  player.querySelector('video')?.pause();
  if (player.querySelector('iframe')) dialog.close();
});
window.addEventListener('pagehide', () => {
  player.querySelector('video')?.pause();
  if (dialog.open) dialog.close();
  player.replaceChildren();
});








