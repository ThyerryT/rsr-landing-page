/* RSR - comportamento da página: links do WhatsApp, formulário de orçamento e simulador de rateio */
// Número do WhatsApp com DDI e DDD; a mensagem é codificada na URL
const url=m=>'https://wa.me/5581986333334?text='+encodeURIComponent(m);
const ext=a=>{a.target='_blank';a.rel='noopener'};
document.querySelectorAll('[data-msg]').forEach(a=>{a.href=url(a.dataset.msg);ext(a)});
document.querySelectorAll('[data-to]').forEach(a=>{a.href=url('Olá, Rildo! Quero saber o valor do translado em carro executivo do aeroporto do Recife para '+a.dataset.to+'.');ext(a)});
const $=i=>document.getElementById(i);
// A data da viagem não pode ser anterior a hoje
const hoje=new Date();$('dt').min=hoje.getFullYear()+'-'+String(hoje.getMonth()+1).padStart(2,'0')+'-'+String(hoje.getDate()).padStart(2,'0');
// Formulário: monta a mensagem e abre o WhatsApp (os campos de saída e destino são obrigatórios)
$('orc').addEventListener('submit',e=>{e.preventDefault();
const date=$('dt').value?$('dt').value.split('-').reverse().join('/'):'a combinar';
const link=url(`Olá, Rildo! Quero um orçamento.\nVeículo: ${$('v').value}\nSaindo de: ${$('o').value}\nIndo para: ${$('d').value}\nData: ${date}\nPassageiros: ${$('q').value||'a confirmar'}\nViagem: ${$('t').value}`);
const a=document.createElement('a');a.href=link;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
$('aviso').innerHTML='Se o WhatsApp não abrir, <a target="_blank" rel="noopener">toque aqui</a> ou chame (81) 98633-3334.';$('aviso').querySelector('a').href=link});
// Rateio: divide o valor combinado pelo número de pessoas; entradas inválidas mostram orientação
function calc(){const v=parseFloat($('cv').value),p=parseInt($('cp').value,10);
const ok=v>0&&p>0,digitou=$('cv').value!==''||$('cp').value!=='';
$('cr').textContent=(ok?Math.ceil(v/p*100-1e-7)/100:0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
$('cm').textContent=(!ok&&digitou&&$('cv').value!==''&&$('cp').value!=='')?'Informe um valor e um número de pessoas maiores que zero.':''}
$('cv').addEventListener('input',calc);$('cp').addEventListener('input',calc);
