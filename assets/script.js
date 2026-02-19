const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

const banner = document.querySelector("#banner")

const bannerImg = document.querySelector(".banner-img")

const bannerText = document.querySelector("#banner p")

const dotsContainer = document.querySelector(".dots")


let currentSlide = 0

const arrowLeft = document.createElement("img")
arrowLeft.src = "./assets/images/arrow_left.png"

arrowLeft.classList.add("arrow", "arrow_left")
banner.appendChild(arrowLeft)

const arrowRight = document.createElement("img")
arrowRight.src = "./assets/images/arrow_right.png"
arrowRight.classList.add("arrow", "arrow_right")
banner.appendChild(arrowRight)

const dot = document.createElement("div");
//dot.classList.List("dot");


function showSlide(index) {

	bannerImg.src = `./assets/images/slideshow/${slides[index].image}`
	bannerText.innerHTML = slides[index].tagLine


	document.querySelectorAll(".dot").forEach(dot => dot.classList.remove("dot_selected"))
	dotsContainer.children[index].classList.add("dot_selected")
}

slides.forEach((slide, index) => {
	const dot = document.createElement("div")
	dot.classList.add("dot")
	
	if (index === 0) {
	dot.classList.add("dot_selected")
	}
	
	dotsContainer.appendChild(dot)
})

// FLÈCHE DE GAUCHE //
arrowLeft.addEventListener("click", () => {
	console.log("flèche gauche clic");
	console.log("slide avant - précédent", currentSlide);
	currentSlide--;
	console.log("slide après - précédent", currentSlide);
	if (currentSlide < 0) {
		console.log("index négatif, retour sur le dernier slide");
		currentSlide = slides.length - 1 ;
	}

	showSlide(currentSlide);

	console.log("Slide affiché", currentSlide);
	
})

// FLÈCHE DE DROITE //

arrowRight.addEventListener("click", () => {
	console.log("flèche droite clic");
	console.log("slide avant - suivant", currentSlide);
	currentSlide++;
	console.log("slide après", currentSlide);
	if (currentSlide >= slides.length){
		console.log ("slide long, retour 1er slide");
		currentSlide = 0;

	}
	showSlide(currentSlide);

	console.log ("Slide affiché", currentSlide);
} )