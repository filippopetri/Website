; (function () {

	'use strict';

	var parallax = function () {
		if (window.innerWidth >= 992) {
			$(window).stellar({
				responsive: false
			});
		}
	};

	var contentWayPoint = function () {
		var i = 0;
		$('.animate-box').waypoint(function (direction) {

			if (direction === 'down' && !$(this.element).hasClass('animated-fast')) {

				i++;

				$(this.element).addClass('item-animate');
				setTimeout(function () {

					$('body .animate-box.item-animate').each(function (k) {
						var el = $(this);
						setTimeout(function () {
							var effect = el.data('animate-effect');
							if (effect === 'fadeIn') {
								el.addClass('fadeIn animated-fast');
							} else if (effect === 'fadeInLeft') {
								el.addClass('fadeInLeft animated-fast');
							} else if (effect === 'fadeInRight') {
								el.addClass('fadeInRight animated-fast');
							} else {
								el.addClass('fadeInUp animated-fast');
							}

							el.removeClass('item-animate');
						}, k * 100, 'easeInOutExpo');
					});

				}, 50);

			}

		}, { offset: '85%' });
	};

	var goToTop = function () {

		$('.js-gotop').on('click', function (event) {

			event.preventDefault();

			$('html').css('scroll-behavior', 'auto');
			$('html, body').animate({ scrollTop: 0 }, 600, 'easeInOutCubic', function () {
				$('html').css('scroll-behavior', '');
			});

			return false;
		});

		$(window).scroll(function () {

			var $win = $(window);
			if ($win.scrollTop() > 200) {
				$('.js-top').addClass('active');
			} else {
				$('.js-top').removeClass('active');
			}

		});

	};

	var loaderPage = function () {
		$(".fh5co-loader").fadeOut("slow");
	};

	var darkModeButton = function () {
		const $btn = $('#darkModeToggle');
		if (!$btn.length) return;


		$btn.addClass('active');
	};

	var adjustMainPadding = function () {
		var navbar = document.getElementById('topNav');
		var main = document.querySelector('main');
		if (navbar && main) {
			main.style.paddingTop = navbar.offsetHeight + 'px';
		}
	};

	window.addEventListener('load', adjustMainPadding);
	window.addEventListener('resize', adjustMainPadding);

	var topNavHighlight = function () {
		// solo i link del menu in alto che puntano a una sezione della pagina
		const sections = Array.from(document.querySelectorAll('#topNav ul a[href^="#"]'))
			.map(link => ({ link, el: document.getElementById(link.getAttribute('href').slice(1)) }))
			.filter(s => s.el);
		const links = Array.from(document.querySelectorAll('#topNav ul a'));
		if (!sections.length) return;

		let locked = false; // true mentre la pagina scorre dopo un click
		let timer;

		function setActive(active) {
			links.forEach(l => l.classList.toggle('active', l === active));
		}

		function updateActiveLink() {
			// linea di riferimento: a un terzo dello schermo
			const line = window.innerHeight / 3;
			let active = links[0]; // Home

			sections.forEach(s => {
				if (s.el.getBoundingClientRect().top <= line) active = s.link;
			});

			// in fondo alla pagina vince l'ultima sezione
			if (window.scrollY > 10 &&
				window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) {
				active = sections[sections.length - 1].link;
			}

			setActive(active);
		}

		function unlockLater() {
			clearTimeout(timer);
			timer = setTimeout(() => { locked = false; }, 200);
		}

		window.addEventListener('scroll', () => {
			if (locked) unlockLater();
			else updateActiveLink();
		}, { passive: true });

		// se l'utente scorre a mano, l'evidenziazione torna a seguirlo
		['wheel', 'touchstart'].forEach(type =>
			window.addEventListener(type, () => { locked = false; }, { passive: true }));

		sections.forEach(s => s.link.addEventListener('click', () => {
			locked = true;
			setActive(s.link);
			s.link.blur();
			unlockLater();
		}));

		updateActiveLink();
	};

	var smoothScrollWithOffset = function () {
		const links = document.querySelectorAll('#topNav a[href^="#"], .fullscreen-menu a[href^="#"]');

		links.forEach(link => {
			link.addEventListener('click', function (e) {
				const targetId = this.getAttribute('href');
				if (targetId.startsWith('#')) {
					e.preventDefault();

					const targetEl = document.querySelector(targetId);
					if (targetEl) {
						const navbar = document.querySelector('#topNav');
						let navHeight = navbar ? navbar.offsetHeight : 0;

						if (window.innerWidth < 768) {
							navHeight = 0;
						}

						const targetPos = targetEl.offsetTop - navHeight;
						window.scrollTo({
							top: targetPos,
							behavior: 'smooth'
						});
					}

					const fullscreenMenu = document.getElementById('fullscreenMenu');
					if (fullscreenMenu) fullscreenMenu.classList.remove('active');
				}
			});
		});
	};

	$(function () {
		contentWayPoint();
		goToTop();
		loaderPage();
		parallax();
		darkModeButton();
		topNavHighlight();
		smoothScrollWithOffset();
	});


	window.addEventListener('load', () => {
		const glideEl = document.querySelector(".glide");
		let slider;
		if (glideEl) {
			const glide = new Glide(glideEl, {
				type: 'carousel',
				perView: 1,
				focusAt: 'center',
				gap: 20
			});

			// Auto-generate bullets
			const bulletsContainer = document.createElement('div');
			bulletsContainer.className = 'glide__bullets';
			bulletsContainer.setAttribute('data-glide-el', 'controls[nav]');
			glideEl.appendChild(bulletsContainer);

			const slides = glideEl.querySelectorAll('.glide__slide');
			slides.forEach((_, index) => {
				const btn = document.createElement('button');
				btn.className = 'glide__bullet';
				btn.setAttribute('data-glide-dir', `=${index}`);
				bulletsContainer.appendChild(btn);
			});

			glide.mount();
			slider = glide;
		}

		// I cloni creati da Glide non entrano nella galleria
		const originals = [...document.querySelectorAll('.glide__slide:not(.glide__slide--clone) a.glightbox')];
		if (!originals.length) return;

		const lightbox = GLightbox({
			elements: originals.map(a => ({ href: a.href, type: 'image' })),
			touchNavigation: true,
			loop: true
		});

		let lastLink;
		glideEl.addEventListener('click', e => {
			const link = e.target.closest('a.glightbox');
			if (!link) return;
			e.preventDefault();
			lastLink = link;
			link.blur(); // evita l'avviso aria-hidden
			lightbox.openAt(originals.findIndex(a => a.href === link.href));
		});
		let duration;
		lightbox.on('open', () => {
			duration = slider.settings.animationDuration;
			slider.settings.animationDuration = 0;
		});
		lightbox.on('slide_changed', () => slider.go(`=${lightbox.getActiveSlideIndex()}`));
		lightbox.on('close', () => {
			originals[lightbox.getActiveSlideIndex()].focus({ preventScroll: true });
			setTimeout(() => { slider.settings.animationDuration = duration; }, 100);
		});
	});

	// Year 
	document.addEventListener('DOMContentLoaded', function () {
		const yearElement = document.getElementById('year');
		if (yearElement) {
			yearElement.textContent = new Date().getFullYear();
		}
	});

	document.addEventListener('DOMContentLoaded', () => {
		const bootstrapHamburger = document.querySelector('.navbar-toggle');
		const fullscreenMenu = document.getElementById('fullscreenMenu');

		if (bootstrapHamburger && fullscreenMenu) {
			bootstrapHamburger.addEventListener('click', function (e) {
				e.preventDefault();
				fullscreenMenu.classList.toggle('active');
			});

			fullscreenMenu.querySelectorAll('a').forEach(link => {
				link.addEventListener('click', () => {
					fullscreenMenu.classList.remove('active');
				});
			});
		}
	});

}());

// Nasconde i pulsanti scorrendo in giù, li mostra scorrendo in su
(function () {
	let lastY = window.scrollY;
	let lastHeight = document.documentElement.scrollHeight;
	window.addEventListener('scroll', function () {
		const y = window.scrollY;
		const height = document.documentElement.scrollHeight;
		// se cambia l'altezza della pagina (es. cambio lingua), non è l'utente che scorre
		if (height !== lastHeight) {
			lastHeight = height;
			lastY = y;
			return;
		}
		if (Math.abs(y - lastY) < 5) return; // ignora i micro movimenti
		const menuOpen = document.querySelector('.fullscreen-menu.active');
		document.body.classList.toggle('buttons-hidden', y > lastY && y > 60 && !menuOpen);
		lastY = y;
	}, { passive: true });
}());