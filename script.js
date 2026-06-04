const galleryItems = document.querySelectorAll('.gallery-item');
const popup = document.getElementById('popup');
const videoPopup = document.getElementById('popupVideo');
const closePopupBtn = document.getElementById('closePopup');

galleryItems.forEach(item => {
  const video = item.querySelector('video');
  item.addEventListener('mouseenter', () => {
    video.play();
  });
  item.addEventListener('mouseleave', () => {
    video.pause();
    video.currentTime = 0;
  });

  item.addEventListener('click', () => {
    const videoSrc = item.getAttribute('data-video');
    videoPopup.querySelector('source').src = videoSrc;
    videoPopup.load();
    popup.classList.add('active');
    videoPopup.play();
  });
});
closePopupBtn.addEventListener('click', () => {
  videoPopup.pause();
  popup.classList.remove('active');
  videoPopup.currentTime = 0;
  videoPopup.getAttribute('source').src = '';
});
