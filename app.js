const seed=[
{description:'Ventas del día',category:'Ventas',date:'2026-12-11',kind:'Ingreso',amount:1250},
{description:'Compra de insumos',category:'Insumos',date:'2026-12-10',kind:'Costo',amount:380},
{description:'Pago de internet',category:'Servicios',date:'2026-12-09',kind:'Gasto',amount:169},
{description:'Pedido empresarial',category:'Ventas',date:'2026-12-08',kind:'Ingreso',amount:860},
{description:'Compra de café',category:'Insumos',date:'2026-12-07',kind:'Costo',amount:540},
{description:'Servicio de limpieza',category:'Servicios',date:'2026-12-06',kind:'Gasto',amount:120},
{description:'Ventas del fin de semana',category:'Ventas',date:'2026-12-05',kind:'Ingreso',amount:1780}];
let data=[...seed],filter='Todos';const $=s=>document.querySelector(s);
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cash=n=>'Bs '+Number(n).toLocaleString('es-BO',{minimumFractionDigits:2,maximumFractionDigits:2});
const dateFmt=s=>{let [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('es-BO',{day:'2-digit',month:'short',year:'numeric'}).replace('.','')};
function toast(s){let t=$('#toast');t.textContent=s;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2400)}
function go(id){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===id));document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page===id));$('#crumb').textContent=({home:'Resumen',moves:'Movimientos',stats:'Indicadores',ai:'Asistente IA',alerts:'Alertas',plans:'Mi plan'})[id];$('#sidebar').classList.remove('open');if(id==='moves')render();window.scrollTo(0,0)}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));
$('#menu').onclick=()=>$('#sidebar').classList.toggle('open');
function row(m){let k=m.kind==='Ingreso'?'income':m.kind==='Costo'?'cost':'expense';return '<tr><td><strong>'+safe(m.description)+'</strong></td><td>'+safe(m.category)+'</td><td>'+dateFmt(m.date)+'</td><td><span class="tag '+k+'">'+m.kind+'</span></td><td class="'+(k==='income'?'amount-in':'amount-out')+'">'+(k==='income'?'+ ':'− ')+cash(m.amount)+'</td></tr>'}
function render(){let q=$('#search').value.toLowerCase(),list=data.filter(m=>(filter==='Todos'||m.kind===filter)&&(m.description+' '+m.category).toLowerCase().includes(q));$('#rows').innerHTML=list.length?list.map(row).join(''):'<tr><td colspan="5">No se encontraron movimientos.</td></tr>';$('#recent').innerHTML=data.slice(0,4).map(row).join('');$('#count').textContent='Mostrando '+list.length+' de '+data.length+' movimientos. Los cambios solo se guardan en esta sesión.'}
document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));render()});$('#search').oninput=render;
const backdrop=$('#backdrop');function open(){backdrop.classList.add('open')}function close(){backdrop.classList.remove('open');$('#movementForm').reset();$('#date').value='2026-12-11'}
$('#new1').onclick=open;$('#new2').onclick=open;$('#close').onclick=close;$('#cancel').onclick=close;backdrop.onclick=e=>{if(e.target===backdrop)close()};document.onkeydown=e=>{if(e.key==='Escape')close()};
$('#movementForm').onsubmit=e=>{e.preventDefault();let amount=Number($('#amount').value);if(!Number.isFinite(amount)||amount<=0)return toast('Introduce un monto válido.');data.unshift({description:$('#desc').value.trim(),category:$('#category').value,date:$('#date').value,kind:$('input[name="kind"]:checked').value,amount});close();render();go('moves');toast('Movimiento agregado a la demostración.')};
const answers=[
[['balance','significa'],'El balance es la diferencia entre los ingresos registrados y los costos y gastos registrados. En este ejemplo: Bs 15.680 − Bs 7.260 = <strong>Bs 8.420</strong>. Es un indicador interno; no equivale necesariamente a utilidad contable ni a efectivo disponible.'],
[['gast','dónde','donde'],'En la distribución del ejemplo, insumos y mercadería representan Bs 4.100, servicios Bs 1.260 y otros gastos Bs 1.900. La categoría con mayor importe es <strong>insumos y mercadería</strong>. Comprueba que cada registro esté bien clasificado.'],
[['margen'],'El margen de balance es el balance dividido entre los ingresos: Bs 8.420 ÷ Bs 15.680 = <strong>53,7%</strong>. Describe qué proporción de los ingresos queda después de restar los costos y gastos registrados.'],
[['ingreso','venta'],'Los ingresos registrados en el periodo suman Bs 15.680. El panel muestra una variación de +8,4% respecto al periodo anterior. Esa comparación depende de que ambos periodos estén completos.']];
function send(q){q=q.trim();if(!q)return;let box=$('#messages'),u=document.createElement('div');u.className='bubble user-bubble';u.innerHTML='<p>'+safe(q)+'</p>';box.append(u);let low=q.toLowerCase(),answer=answers.find(a=>a[0].some(k=>low.includes(k)));let a=document.createElement('div');a.className='bubble';a.innerHTML='<b>✳</b><p>'+(answer?answer[1]:'Puedo explicar los indicadores del panel. Prueba preguntando por tu balance, margen, ingresos o distribución de gastos. Esta demostración no consulta fuentes externas ni genera recomendaciones financieras personalizadas.')+'</p>';box.append(a);$('#question').value='';box.scrollTop=box.scrollHeight}
$('#chat').onsubmit=e=>{e.preventDefault();send($('#question').value)};
document.querySelectorAll('.suggestions button').forEach(b=>b.onclick=()=>send(b.textContent));
$('#premium').onclick=()=>toast('La contratación Premium no está habilitada en esta demostración.');
render();