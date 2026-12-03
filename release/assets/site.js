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
const emailForm=document.querySelector('[data-email-form]');
if(emailForm){
  emailForm.addEventListener('submit',event=>{
    event.preventDefault();
    if(!emailForm.reportValidity())return;
    const data=new FormData(emailForm);
    const name=String(data.get('name')||'').trim();
    const email=String(data.get('email')||'').trim();
    const message=String(data.get('message')||'').trim();
    const body=`Hello Juliet,\n\n${message}\n\n${name}\n${email}`;
    const href='mailto:js@julietskidelsky.com?subject='+encodeURIComponent('Website enquiry')+'&body='+encodeURIComponent(body);
    const feedback=document.querySelector('[data-form-feedback]');
    feedback.textContent='Your email app will open with a draft. Please review and send it there. If it does not open, email js@julietskidelsky.com directly.';
    window.location.href=href;
  });
}
