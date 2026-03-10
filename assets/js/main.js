
console.log('PRO main loaded');
document.querySelectorAll('.compare').forEach(c=>{
  const before=c.querySelector('.before');
  const after=c.querySelector('.after');
  const slider=c.querySelector('input');
  slider.addEventListener('input',()=>{
    after.style.width = slider.value + '%';
  });
});
