const player = document.querySelector('#campaign-player');
const play = player.querySelector('button');
play.hidden = false;
play.addEventListener('click', () => {
  const video = document.createElement('iframe');
  video.title = 'Panadol Cold & Flu office-worker commercial';
  video.src = 'https://www.youtube-nocookie.com/embed/yqHkFs0WViU?autoplay=1';
  video.allow = 'autoplay; encrypted-media; picture-in-picture';
  video.allowFullscreen = true;
  player.replaceChildren(video);
  video.focus();
}, { once: true });
