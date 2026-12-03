document.documentElement.classList.add('js');
const menuButton=document.querySelector('[data-menu-toggle]');
const navigation=document.querySelector('#main-nav');
if(menuButton&&navigation){
  menuButton.hidden=false;
  menuButton.addEventListener('click',()=>{
    const open=menuButton.getAttribute('aria-expanded')!=='true';
    menuButton.setAttribute('aria-expanded',String(open));
    menuButton.textContent=open?'Close':'Menu';
    navigation.classList.toggle('is-open',open);
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&menuButton.getAttribute('aria-expanded')==='true'){
      menuButton.setAttribute('aria-expanded','false');menuButton.textContent='Menu';
      navigation.classList.remove('is-open');menuButton.focus();
    }
  });
}
