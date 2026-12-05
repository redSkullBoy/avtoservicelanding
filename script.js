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
grid.innerHTML=services.map((s,i)=>`<article class="service-card"><div class="service-icon">${s.icon}</div><h3>${s.title}</h3><p>${s.desc}</p><button class="service-more" data-index="${i}">Подробнее ↗</button></article>`).join('');

const serviceModal=document.querySelector('#serviceModal');
const serviceContent=document.querySelector('#serviceModalContent');
document.querySelectorAll('.service-more,.service-card').forEach(el=>{
  el.addEventListener('click',e=>{
    const i=Number((e.target.closest('.service-card')?.querySelector('.service-more')||e.target).dataset.index);
    if(Number.isNaN(i)) return;
    const s=services[i];
    serviceContent.innerHTML=`<span class="kicker">УСЛУГА ${s.icon}</span><h2>${s.title}</h2><p>${s.full}</p><div class="modal-list">${s.items.map(x=>`<div>✓ ${x}</div>`).join('')}</div><button class="btn btn-red open-form" data-service="${s.title}">Записаться на услугу ↗</button>`;
    openModal(serviceModal);
    serviceContent.querySelector('.open-form').addEventListener('click',()=>{closeModal(serviceModal);openForm(serviceContent.querySelector('.open-form').dataset.service)});
  });
});

const formModal=document.querySelector('#formModal'), form=document.querySelector('#leadForm'), select=document.querySelector('#serviceSelect');
function openModal(m){m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closeModal(m){m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.style.overflow=''}
function openForm(service){ if(service){select.innerHTML=`<option>${service}</option>`+services.filter(s=>s.title!==service).map(s=>`<option>${s.title}</option>`).join('')} openModal(formModal)}
document.querySelectorAll('.open-form').forEach(b=>b.addEventListener('click',()=>openForm(b.dataset.service)));
document.querySelectorAll('.modal-close,.modal-backdrop').forEach(x=>x.addEventListener('click',()=>{closeModal(serviceModal);closeModal(formModal)}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal(serviceModal);closeModal(formModal)}});

form.addEventListener('submit',e=>{
  e.preventDefault();
  document.querySelector('#formSuccess').classList.add('show');
  setTimeout(()=>{form.reset();document.querySelector('#formSuccess').classList.remove('show');closeModal(formModal)},2200);
});

document.querySelector('.burger').addEventListener('click',()=>document.querySelector('.mobile-menu').classList.toggle('open'));
document.querySelectorAll('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.mobile-menu').classList.remove('open')));

document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const target=document.querySelector(a.getAttribute('href'));
  if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth'})}
}));
