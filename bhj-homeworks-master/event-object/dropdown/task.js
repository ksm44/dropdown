const btn = document.querySelector('.dropdown');
const curent = document.querySelector('.dropdown__value');
const list = document.querySelector('.dropdown__list');

btn.addEventListener('click', (e) => {
	e.stopPropagation();
	list.classList.toggle('dropdown__list_active');
})

document.querySelectorAll('.dropdown__item').forEach((item) => {
	item.addEventListener('click', (e) => {
		e.preventDefault();
		e.stopPropagation();
		list.classList.remove('dropdown__list_active');
		curent.textContent  = item.querySelector('.dropdown__link').textContent ;
	});
});