const dialog = document.querySelector('.dialog');
const openButton = document.querySelector('.save__button');
const closeButton = document.querySelector('.dialog__button');

openButton.addEventListener('click', () => {
  dialog.showModal();
});

closeButton.addEventListener('click', () => {
  dialog.close();
});