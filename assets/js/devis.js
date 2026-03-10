
console.log('PRO devis js loaded');
const PRIX={Essentiel:{'8x4':299,'10x5':349,'12x6':399},Confort:{'8x4':690,'10x5':790,'12x6':890},Premium:{'8x4':1590,'10x5':1790,'12x6':1990}};
const OPT={ouv:120,ferm:120,pack:220,urg:0.30};
const f=document.getElementById('form-devis');
if(f){function calc(){let tot=PRIX[f.formule.value][f.format.value];if(f.pack.checked)tot+=OPT.pack;else{if(f.ouverture.checked)tot+=OPT.ouv;if(f.fermeture.checked)tot+=OPT.ferm;}if(f.urgence.checked)tot+=tot*OPT.urg;document.getElementById('out').innerHTML='Estimation : '+tot+' €';}
f.addEventListener('input',calc);calc();}
