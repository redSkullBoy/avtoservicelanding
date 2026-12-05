const services=[
{title:"Техническое обслуживание",icon:"01",desc:"Масла, жидкости, колодки, свечи, ремни и ГРМ — с согласованием каждой замены.",full:"Плановое техническое обслуживание автомобиля с проверкой основных узлов и заменой необходимых расходных материалов.",items:["Замена масла и фильтров","Проверка технических жидкостей","Проверка тормозной системы","Контроль подвески и основных узлов"]},
{title:"Ремонт двигателя",icon:"02",desc:"От диагностики до обкатки: разберём, найдём причину и вернём мотору ресурс.",full:"Диагностика двигателя, поиск неисправности, дефектовка, ремонт или замена деталей, сборка и проверка результата.",items:["Диагностика","Дефектовка","Ремонт и замена деталей","Проверка после ремонта"]},
{title:"Ремонт ходовой части",icon:"03",desc:"Шаровые, ступицы, амортизаторы, рычаги, пневмоподвеска — на 5 подъёмниках.",full:"Диагностика и ремонт подвески и ходовой части автомобилей различных марок.",items:["Амортизаторы","Шаровые и сайлентблоки","Рычаги и ступичные подшипники","ШРУСы и пневмоподвеска"]},
{title:"Обслуживание коробок передач",icon:"04",desc:"Замена масла на станции или вручную. Масла MOTUL и FEBI.",full:"Обслуживание классических АКПП, вариаторов и роботизированных трансмиссий DSG.",items:["Диагностика коробки","Замена трансмиссионной жидкости","Обслуживание АКПП","Вариаторы и DSG"]},
{title:"Ремонт электрооборудования",icon:"05",desc:"Компьютерная диагностика, генераторы, стартеры, жгуты, системы комфорта.",full:"Поиск неисправностей электросистем автомобиля и ремонт электрооборудования.",items:["Компьютерная диагностика","Генератор и стартер","Проводка и жгуты","Системы комфорта"]},
{title:"Развал-схождение",icon:"06",desc:"Стенд JOHN BEAN ARAGO 3D2 ULTRA, калибровка каждые 3 месяца.",full:"Проверка геометрии колёс и регулировка углов установки колёс на современном 3D-оборудовании.",items:["3D-диагностика","Проверка геометрии","Регулировка углов","Контроль результата"]},
{title:"Шиномонтаж",icon:"07",desc:"Снятие и установка колёс, монтаж и балансировка.",full:"Сезонный шиномонтаж и обслуживание колёс.",items:["Снятие и установка","Монтаж и демонтаж шин","Балансировка","Ремонт проколов"]},
{title:"Кондиционер",icon:"08",desc:"Заправка, очистка, диагностика и ремонт компрессора.",full:"Диагностика системы кондиционирования, поиск утечек, обслуживание и ремонт компонентов.",items:["Диагностика системы","Проверка герметичности","Заправка и очистка","Ремонт компонентов"]},
{title:"Ремонт тормозных систем",icon:"09",desc:"Колодки, диски, суппорты, цилиндры, шланги и трубки.",full:"Диагностика и ремонт тормозной системы автомобиля.",items:["Замена колодок","Замена дисков","Обслуживание суппортов","Проверка магистралей"]},
{title:"Ремонт колёсных дисков",icon:"10",desc:"Восстановим форму и внешний вид дисков до R23.",full:"Восстановление формы и внешнего вида колёсных дисков с учётом допустимости и безопасности ремонта.",items:["Диагностика повреждений","Восстановление формы","Восстановление внешнего вида","Диски до R23"]},
{title:"Тюнинг автомобиля",icon:"11",desc:"Шумоизоляция, фаркоп, видеорегистраторы, парктроники, защита двигателя.",full:"Установка дополнительного оборудования и аксессуаров под задачи автомобиля.",items:["Шумоизоляция","Фаркопы","Видеорегистраторы","Парктроники и камеры","Защита двигателя"]}
];

const grid=document.querySelector('#servicesGrid');
if(grid){
  grid.innerHTML=services.map((s,i)=>`<article class="service-card" data-index="${i}"><div class="service-icon">${s.icon}</div><h3>${s.title}</h3><p>${s.desc}</p><button type="button" class="service-more" data-index="${i}">Подробнее ↗</button></article>`).join('');
}

const serviceModal=document.querySelector('#serviceModal');
const serviceContent=document.querySelector('#serviceModalContent');
const formModal=document.querySelector('#formModal');
const form=document.querySelector('#leadForm');
const select=document.querySelector('#serviceSelect');
const formSuccess=document.querySelector('#formSuccess');
const submitBtn=form?form.querySelector('button[type="submit"]'):null;
let submitTimer=null;

if(select){
  select.innerHTML=`<option value="Консультация / диагностика">Консультация / диагностика</option>`+services.map(s=>`<option value="${s.title}">${s.title}</option>`).join('');
}

function syncBodyLock(){
  const hasOpen=Boolean(document.querySelector('.modal.open'));
  document.body.style.overflow=hasOpen?'hidden':'';
}
function openModal(m){
  if(!m) return;
  m.classList.add('open');
  m.setAttribute('aria-hidden','false');
  syncBodyLock();
}
function closeModal(m){
  if(!m||!m.classList.contains('open')) return;
  m.classList.remove('open');
  m.setAttribute('aria-hidden','true');
  if(m===formModal&&submitTimer){
    clearTimeout(submitTimer);
    submitTimer=null;
    if(form) form.reset();
    if(formSuccess) formSuccess.classList.remove('show');
    if(submitBtn) submitBtn.disabled=false;
  }
  syncBodyLock();
}
function openForm(service){
  if(!formModal) return;
  if(submitTimer){
    clearTimeout(submitTimer);
    submitTimer=null;
  }
  if(formSuccess) formSuccess.classList.remove('show');
  if(submitBtn) submitBtn.disabled=false;
  if(select){
    if(service&&Array.from(select.options).some(o=>o.value===service)){
      select.value=service;
    }else{
      select.selectedIndex=0;
    }
  }
  openModal(formModal);
}

if(grid&&serviceModal&&serviceContent){
  grid.addEventListener('click',e=>{
    const card=e.target.closest('.service-card');
    if(!card) return;
    const i=Number(card.dataset.index);
    if(Number.isNaN(i)||!services[i]) return;
    const s=services[i];
    serviceContent.innerHTML=`<span class="kicker">УСЛУГА ${s.icon}</span><h2>${s.title}</h2><p>${s.full}</p><div class="modal-list">${s.items.map(x=>`<div>✓ ${x}</div>`).join('')}</div><button type="button" class="btn btn-red open-form" data-service="${s.title}">Записаться на услугу ↗</button>`;
    openModal(serviceModal);
    serviceContent.querySelector('.open-form').addEventListener('click',()=>{
      closeModal(serviceModal);
      openForm(s.title);
    });
  });
}

document.querySelectorAll('.open-form').forEach(b=>b.addEventListener('click',()=>openForm(b.dataset.service)));
document.querySelectorAll('.modal-close,.modal-backdrop').forEach(x=>x.addEventListener('click',()=>{
  closeModal(x.closest('.modal'));
}));

const burger=document.querySelector('.burger');
const mobileMenu=document.querySelector('.mobile-menu');
function setMenuOpen(isOpen){
  if(!mobileMenu||!burger) return;
  mobileMenu.classList.toggle('open',isOpen);
  burger.setAttribute('aria-expanded',String(isOpen));
}
if(burger&&mobileMenu){
  burger.addEventListener('click',()=>setMenuOpen(!mobileMenu.classList.contains('open')));
  document.querySelectorAll('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>setMenuOpen(false)));
}

document.addEventListener('keydown',e=>{
  if(e.key!=='Escape') return;
  if(formModal&&formModal.classList.contains('open')) return closeModal(formModal);
  if(serviceModal&&serviceModal.classList.contains('open')) return closeModal(serviceModal);
  if(mobileMenu&&mobileMenu.classList.contains('open')) setMenuOpen(false);
});

if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(submitTimer) return;
    if(submitBtn) submitBtn.disabled=true;
    if(formSuccess) formSuccess.classList.add('show');
    submitTimer=setTimeout(()=>{
      submitTimer=null;
      form.reset();
      if(formSuccess) formSuccess.classList.remove('show');
      if(submitBtn) submitBtn.disabled=false;
      closeModal(formModal);
    },2200);
  });
}

document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const href=a.getAttribute('href');
  if(!href||href==='#') return;
  const target=document.querySelector(href);
  if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth'})}
}));
