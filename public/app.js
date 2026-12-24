const list=document.querySelector('#list');
const status=document.querySelector('#status');
const total=document.querySelector('#total');
const pageLabel=document.querySelector('#pageLabel');
const prev=document.querySelector('#prev');
const next=document.querySelector('#next');
const reload=document.querySelector('#reload');
const pageSizeSelect=document.querySelector('#pageSize');
let currentPage=1;
let totalPages=1;
const pageSize=6;
let currentPageSize=pageSize;
function renderOrders(items){
  list.replaceChildren();
  for(const item of items){const card=document.createElement('article');card.className='item';
    const badge=document.createElement('span');badge.className='pill';badge.textContent=item.status;
    const title=document.createElement('h3');title.textContent='#'+item.id+' · '+item.customer;
    const details=document.createElement('p');details.textContent=item.item+' · '+item.date;
    card.append(badge,title,details);list.append(card);
  }
}
function updatePagination(){
  // TODO 1: запишите номер текущей страницы и totalPages в pageLabel.
  pageLabel.textContent=`Страница ${totalPages ? currentPage : 0} из ${totalPages}`;
  // TODO 2: отключите prev на первой странице, next — на последней.
  prev.disabled=currentPage<=1;
  next.disabled=currentPage>=totalPages;
}
async function loadPage(page, requestedPageSize=currentPageSize){
  status.textContent='Загружаем страницу…';status.classList.remove('error');
  prev.disabled=true;next.disabled=true;reload.disabled=true;
  pageSizeSelect.disabled=true;
  try{
    // TODO 3: составьте URL /api/orders с параметрами page и limit=pageSize.
    const params=new URLSearchParams({page, limit:requestedPageSize});
    // TODO 4: вызовите fetch, проверьте response.ok и получите JSON.
    const response=await fetch('/api/orders?'+params.toString());
    if(!response.ok) throw new Error('HTTP '+response.status);
    const data=await response.json();
    // TODO 5: обновите currentPage, totalPages и total из ответа.
    currentPage=data.page;
    totalPages=data.totalPages;
    currentPageSize=data.limit;
    total.textContent=data.total;
    // TODO 6: вызовите renderOrders и updatePagination, обновите status.
    renderOrders(data.items);
    status.textContent=data.items.length ? 'Заказы загружены' : 'Заказов пока нет';
    updatePagination();
  }catch(error){status.textContent='Ошибка загрузки: '+error.message;status.classList.add('error');updatePagination();}
  finally{
    reload.disabled=false;
    pageSizeSelect.value=String(currentPageSize);
    pageSizeSelect.disabled=false;
  }
}
// TODO 7: обработайте клики prev, next и reload.
prev.addEventListener('click', ()=>{
  if(currentPage>1) loadPage(currentPage-1);
});
next.addEventListener('click', ()=>{
  if(currentPage<totalPages) loadPage(currentPage+1);
});
reload.addEventListener('click', ()=>loadPage(currentPage));
pageSizeSelect.addEventListener('change', ()=>loadPage(1, Number(pageSizeSelect.value)));
// TODO 8: загрузите первую страницу.
loadPage(currentPage);
