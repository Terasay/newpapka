
function easeIn(t) {
	return t * t;
}

function smoothScrollTo(targetY, duration = 700) {
	const startY = window.scrollY || window.pageYOffset;
	const diff = targetY - startY;
	let start;
	function step(timestamp) {
		if (!start) start = timestamp;
		const elapsed = timestamp - start;
		let progress = Math.min(elapsed / duration, 1);
		progress = easeIn(progress);
		window.scrollTo(0, startY + diff * progress);
		if (elapsed < duration) {
			requestAnimationFrame(step);
		}
	}
	requestAnimationFrame(step);
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
	link.addEventListener('click', function(e) {
		const href = this.getAttribute('href');
		if (href.length > 1 && document.querySelector(href)) {
			e.preventDefault();
			const target = document.querySelector(href);
			const rect = target.getBoundingClientRect();
			// учесть фиксированное меню
			const offset = window.innerWidth < 700 ? 60 : 80;
			const targetY = rect.top + window.scrollY - offset;
			smoothScrollTo(targetY);
		}
	});
});

const header = document.querySelector('.main-header');
function handleHeaderScroll() {
	const scrollY = window.scrollY || window.pageYOffset;
	if (scrollY <= 0) {
		header.classList.remove('hide');
		header.classList.add('show');
	} else {
		header.classList.remove('show');
		header.classList.add('hide');
	}
}
window.addEventListener('scroll', handleHeaderScroll);
header.classList.add('show');

const slides = document.querySelectorAll('.slide');
const bars = document.querySelectorAll('.slider-bar');
const leftArrow = document.querySelector('.slider-arrow.left');
const rightArrow = document.querySelector('.slider-arrow.right');
let current = 0;
let timer = null;
let isAnimating = false;

function showSlide(idx, direction = 1) {
	if (isAnimating || idx === current) return;
	isAnimating = true;
	const prev = current;
	bars[prev].classList.remove('active');
	bars[idx].classList.add('active');

	slides.forEach((slide, i) => {
		slide.classList.remove('to-left', 'to-right', 'active');
	});

	if (direction > 0) {
		slides[prev].classList.add('to-left');
		slides[idx].classList.add('active');
		slides[idx].style.transform = 'translateX(100%)';
		setTimeout(() => {
			slides[idx].style.transform = 'translateX(0)';
		}, 10);
	} else {
		slides[prev].classList.add('to-right');
		slides[idx].classList.add('active');
		slides[idx].style.transform = 'translateX(-100%)';
		setTimeout(() => {
			slides[idx].style.transform = 'translateX(0)';
		}, 10);
	}

	setTimeout(() => {
		slides[prev].classList.remove('to-left', 'to-right', 'active');
		slides[idx].classList.add('active');
		slides[idx].style.transform = '';
		isAnimating = false;
	}, 700);
	current = idx;
}

function nextSlide() {
	showSlide((current + 1) % slides.length, 1);
}

function prevSlide() {
	showSlide((current - 1 + slides.length) % slides.length, -1);
}

function startAuto() {
	timer = setInterval(nextSlide, 5000);
}

function stopAuto() {
	clearInterval(timer);
}

if (slides.length) {
	leftArrow.addEventListener('click', () => {
		stopAuto();
		prevSlide();
		startAuto();
	});
	rightArrow.addEventListener('click', () => {
		stopAuto();
		nextSlide();
		startAuto();
	});
	bars.forEach((bar, i) => {
		bar.addEventListener('click', () => {
			stopAuto();
			showSlide(i, i > current ? 1 : -1);
			startAuto();
		});
	});
	// Инициализация
	slides.forEach((slide, i) => {
		slide.classList.remove('active', 'to-left', 'to-right');
		slide.style.transform = '';
	});
	bars[0].classList.add('active');
	slides[0].classList.add('active');
	startAuto();
}
