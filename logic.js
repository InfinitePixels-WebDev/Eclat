// Wait for the page to load
window.addEventListener("load", function () {
	// Hide loader after page load
	setTimeout(function () {
		document.getElementById("loader").classList.add("hidden");
	}, 1500);

	// Animate hero elements
	document.querySelector(".hero").classList.add("animate");
});

// Header scroll effect
window.addEventListener("scroll", function () {
	const header = document.querySelector("header");
	const backToTop = document.getElementById("backToTop");

	if (window.scrollY > 50) {
		header.classList.add("scrolled");
	} else {
		header.classList.remove("scrolled");
	}

	if (window.scrollY > 500) {
		backToTop.classList.add("visible");
	} else {
		backToTop.classList.remove("visible");
	}

	// Animate elements on scroll
	animateOnScroll();

	// Update active nav link
	updateActiveNavLink();
});

// Back to top functionality
document.getElementById("backToTop").addEventListener("click", function () {
	window.scrollTo({
		top: 0,
		behavior: "smooth",
	});
});

// Mobile menu functionality
const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
const closeMobileNav = document.querySelector(".close-mobile-nav");
const mobileNav = document.getElementById("mobile-nav");

mobileMenuBtn.addEventListener("click", function () {
	mobileNav.classList.add("open");
	document.body.style.overflow = "hidden";

	// Animate mobile nav items with delay
	const navItems = document.querySelectorAll(".mobile-nav-links li");
	navItems.forEach((item, index) => {
		item.style.transitionDelay = index * 0.1 + "s";
	});
});

closeMobileNav.addEventListener("click", function () {
	mobileNav.classList.remove("open");
	document.body.style.overflow = "auto";
});

// Close mobile nav when clicking on a link
const mobileNavLinks = document.querySelectorAll(".mobile-nav-links a");
mobileNavLinks.forEach((link) => {
	link.addEventListener("click", function () {
		mobileNav.classList.remove("open");
		document.body.style.overflow = "auto";
	});
});

// Testimonial slider
const testimonials = [
	{
		text: '"An absolutely phenomenal dining experience. Every dish was a masterpiece of flavor and presentation. The service was impeccable, and the ambiance was perfect for our anniversary celebration."',
		author: "- Emma & James Richardson",
	},
	{
		text: '"The tasting menu was extraordinary. Each course surprised and delighted us. The wine pairings were perfectly matched. Worth every penny for this culinary journey."',
		author: "- Michael Chen",
	},
	{
		text: '"From the moment we walked in, we felt special. The staff anticipated our every need. The sommelier\'s recommendations were spot on. A truly memorable evening."',
		author: "- Sophia Rodriguez",
	},
];

let currentTestimonial = 0;
const testimonialElement = document.querySelector(".testimonial");
const prevTestimonialBtn = document.getElementById("prev-testimonial");
const nextTestimonialBtn = document.getElementById("next-testimonial");

function showTestimonial(index) {
	testimonialElement.classList.remove("animate");
	setTimeout(() => {
		testimonialElement.innerHTML = `
                    <p class="testimonial-text">${testimonials[index].text}</p>
                    <p class="testimonial-author">${testimonials[index].author}</p>
                `;
		testimonialElement.classList.add("animate");
	}, 300);
}

prevTestimonialBtn.addEventListener("click", function () {
	currentTestimonial =
		(currentTestimonial - 1 + testimonials.length) % testimonials.length;
	showTestimonial(currentTestimonial);
});

nextTestimonialBtn.addEventListener("click", function () {
	currentTestimonial = (currentTestimonial + 1) % testimonials.length;
	showTestimonial(currentTestimonial);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
	anchor.addEventListener("click", function (e) {
		e.preventDefault();

		const targetId = this.getAttribute("href");
		if (targetId === "#") return;

		const targetElement = document.querySelector(targetId);
		if (targetElement) {
			window.scrollTo({
				top: targetElement.offsetTop - 80,
				behavior: "smooth",
			});
		}
	});
});

// Update active navigation link based on scroll position
function updateActiveNavLink() {
	const sections = document.querySelectorAll("section");
	const navLinks = document.querySelectorAll(
		".nav-links a, .mobile-nav-links a"
	);

	let currentSection = "";

	sections.forEach((section) => {
		const sectionTop = section.offsetTop;
		const sectionHeight = section.clientHeight;

		if (window.scrollY >= sectionTop - 100) {
			currentSection = section.getAttribute("id");
		}
	});

	navLinks.forEach((link) => {
		link.classList.remove("active");
		if (link.getAttribute("href") === `#${currentSection}`) {
			link.classList.add("active");
		}
	});
}

// Reserve button functionality
const reserveBtn = document.querySelector(".reserve-btn");
reserveBtn.addEventListener("click", function () {
	document.querySelector("#reservation").scrollIntoView({
		behavior: "smooth",
	});
});

// Animate elements on scroll
function animateOnScroll() {
	const elements = document.querySelectorAll(
		".section, .about-image, .menu-item, .gallery-item, .chef-card, .event-card, .award-item, .reservation-form"
	);

	elements.forEach((element) => {
		const elementPosition = element.getBoundingClientRect().top;
		const screenPosition = window.innerHeight / 1.3;

		if (elementPosition < screenPosition) {
			element.classList.add("animate");
		}
	});
}

// Custom cursor
const customCursor = document.getElementById("custom-cursor");
const cursorFollower = document.getElementById("cursor-follower");

document.addEventListener("mousemove", function (e) {
	customCursor.style.left = e.clientX + "px";
	customCursor.style.top = e.clientY + "px";

	setTimeout(() => {
		cursorFollower.style.left = e.clientX + "px";
		cursorFollower.style.top = e.clientY + "px";
	}, 100);
});

// Cursor effects on interactive elements
const interactiveElements = document.querySelectorAll(
	"a, button, .menu-item, .gallery-item, .event-card, .chef-card"
);

interactiveElements.forEach((element) => {
	element.addEventListener("mouseenter", () => {
		customCursor.style.transform = "translate(-50%, -50%) scale(1.5)";
		cursorFollower.style.transform = "translate(-50%, -50%) scale(1.5)";
		cursorFollower.style.opacity = "0.2";
	});

	element.addEventListener("mouseleave", () => {
		customCursor.style.transform = "translate(-50%, -50%) scale(1)";
		cursorFollower.style.transform = "translate(-50%, -50%) scale(1)";
		cursorFollower.style.opacity = "0.5";
	});
});

// Initialize page
showTestimonial(currentTestimonial);
animateOnScroll();

// Pause carousel on hover
const galleryTrack = document.getElementById("galleryTrack");
if (galleryTrack) {
	galleryTrack.addEventListener("mouseenter", function () {
		galleryTrack.style.animationPlayState = "paused";
	});
	galleryTrack.addEventListener("mouseleave", function () {
		galleryTrack.style.animationPlayState = "running";
	});
}
// Parallax fallback for mobile browsers that ignore background-attachment: fixed
(function () {
	var testimonials = document.querySelector(".testimonials");
	if (!testimonials) return;
	var isMobile = /Mobi|Android/i.test(navigator.userAgent);
	if (isMobile) {
		window.addEventListener("scroll", function () {
			var y = window.scrollY;
			testimonials.style.backgroundPosition = "center " + y * 0.5 + "px";
		});
	}
})();
