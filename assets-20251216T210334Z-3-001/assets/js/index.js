let themeToggle = document.getElementById('themeToggle');
let scrollToTop =  document.querySelector('#scroll-to-top');

let testimonialsCarousel = document.querySelector('#testimonials-carousel');
let nextTestimonialBtn = document.querySelector('#next-testimonial');
let prevTestimonialBtn = document.querySelector('#prev-testimonial');
let carouselIndicator = document.querySelectorAll('.carousel-indicator');
let currentCarouselIndex = 0

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll('a[role="menuitem"]');

let portfolioFilter = document.querySelectorAll('.portfolio-filter');
let portfolioItem = document.querySelectorAll('.portfolio-item');

let Toggle = document.getElementById('settings-toggle');
let settingSidebar = document.getElementById('settings-sidebar');

let colorOne = document.getElementById('color-toggle');
let colorTow = document.getElementById('color-tow');
let colorThree = document.getElementById('color-three');
let colorFour = document.getElementById('color-four');
let colorFive = document.getElementById('color-five');
let colorSix = document.getElementById('color-six');

let resetColor=document.getElementById('reset-settings');

let cairo = document.getElementById('cairo');
let tajawal = document.getElementById('tajawal');
let alexandria = document.getElementById('Alexandria');

// dark mode

themeToggle.addEventListener('click', function () {
    document.documentElement.classList.toggle('dark');
});

// scrol 

window.onscroll=function(){
    if(this.scrollY>=400){
        scrollToTop.classList.remove('opacity-0' ,'invisible')
    }else{
                scrollToTop.classList.add('opacity-0' , 'invisible')

    }
}
scrollToTop.onclick=function(){
    window.scrollTo({
        top:0,
        behavior:'smooth'
    })
}

// Carousel 

nextTestimonialBtn.addEventListener('click' , ()=>{
    carouselStep(1)
    clearCarouselIndicator()
    displayCarouselIndicator(currentCarouselIndex)
})
prevTestimonialBtn.addEventListener('click' , ()=>{
    carouselStep(-1)
    clearCarouselIndicator()
    displayCarouselIndicator(currentCarouselIndex)

})

function carouselStep(step){
    currentCarouselIndex += step
    if(currentCarouselIndex<0){
        currentCarouselIndex = 3
    }else if(currentCarouselIndex>3){
        currentCarouselIndex = 0
    }
    testimonialsCarousel.style.setProperty('transform' , `translateX(${(100/3)*currentCarouselIndex}%)`)
}

for(let i = 0 ; i < carouselIndicator.length ; i++){
    carouselIndicator[i].addEventListener('click' , (e)=>{

        clearCarouselIndicator()
        currentCarouselIndex = Number(carouselIndicator[i].getAttribute('data-index'))
        testimonialsCarousel.style.setProperty('transform' , `translateX(${(100/3)*currentCarouselIndex}%)`)
        if(carouselIndicator[i].contains(e.target)){
            displayCarouselIndicator(i)
        }
    })
}

function clearCarouselIndicator(){
    for(let i = 0 ; i < carouselIndicator.length ; i++){
        carouselIndicator[i].classList.remove('active' , 'scale-125' , 'bg-accent')
        carouselIndicator[i].classList.add('bg-slate-400', 'dark:bg-slate-600')
    }
}
function displayCarouselIndicator(dot){
    carouselIndicator[dot].classList.add('active' , 'scale-125' ,'bg-accent')
    carouselIndicator[dot].classList.remove('bg-slate-400', 'dark:bg-slate-600')
}

// active link

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop - 120) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("nav-active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("nav-active");
    }
  });
});

// nav & tabs

portfolioFilter.forEach(button => {
  button.addEventListener('click', function () {

    portfolioFilter.forEach(btn => btn.classList.remove('active'));
    this.classList.add('active');

    let filter = this.getAttribute('data-filter');

    portfolioItem.forEach(item => {
      let category = item.getAttribute('data-category');

      if (filter === 'all' || category === filter) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// open and close 

Toggle.addEventListener('click', function () {
  settingSidebar.classList.remove('translate-x-full');
});

let closeMnue=document.getElementById('close-settings');
closeMnue.addEventListener('click',function(){
    settingSidebar.classList.add('translate-x-full');
    console.log('click')

})
// document.addEventListener('click', function(e) {
//     if (!settingSidebar.contains(e.target) && e.target.id !== 'settings-toggle') {
//         settingSidebar.classList.add('translate-x-full');
//     }
// });

// 
function saveFont(fontName) {
  localStorage.setItem('selected-font', fontName);
}

alexandria.addEventListener('click', function() {
  document.body.style.fontFamily = 'Alexandria, sans-serif';
  saveFont('Alexandria, sans-serif');
});

tajawal.addEventListener('click', function() {
  document.body.style.fontFamily = 'Tajawal, sans-serif';
  saveFont('Tajawal, sans-serif');
});

cairo.addEventListener('click', function() {
  document.body.style.fontFamily = 'Cairo, sans-serif';
  saveFont('Cairo, sans-serif');
});
window.addEventListener('DOMContentLoaded', () => {
  const savedFont = localStorage.getItem('selected-font');
  if (savedFont) {
    document.body.style.fontFamily = savedFont;
  }
});

// color change

window.addEventListener('DOMContentLoaded', () => {
  const primary = localStorage.getItem('color-primary');
  const secondary = localStorage.getItem('color-secondary');
  const accent = localStorage.getItem('color-accent');

  if (primary && secondary && accent) {
    document.documentElement.style.setProperty('--color-primary', primary);
    document.documentElement.style.setProperty('--color-secondary', secondary);
    document.documentElement.style.setProperty('--color-accent', accent);
  }
});

function saveColors() {
  const rootStyles = getComputedStyle(document.documentElement);
  localStorage.setItem('color-primary', rootStyles.getPropertyValue('--color-primary'));
  localStorage.setItem('color-secondary', rootStyles.getPropertyValue('--color-secondary'));
  localStorage.setItem('color-accent', rootStyles.getPropertyValue('--color-accent'));
   saveColors();
}

colorOne.addEventListener('click', function() {
  colorOne.style.border= '3px solid #6366f1'
  document.documentElement.style.setProperty('--color-primary', ' #6366f1');
  document.documentElement.style.setProperty('--color-secondary', '#8b5cf6');
  document.documentElement.style.setProperty('--color-accent', '#ec4899'); 
  saveColors() 
});

colorTow.addEventListener('click', function() {
  document.documentElement.style.setProperty('--color-primary', '#ec4899');
  document.documentElement.style.setProperty('--color-secondary', 'rgb(249, 115, 22)'); 
  document.documentElement.style.setProperty('--color-accent', 'orange'); 
    colorTow.style.border= '3px solid rgba(212, 99, 17, 1)'

  saveColors() 
});

colorThree.addEventListener('click', function() {
  document.documentElement.style.setProperty('--color-primary', '#07ad79ff');
  document.documentElement.style.setProperty('--color-secondary', '#07ad79ff');
  document.documentElement.style.setProperty('--color-accent', '#097251ff');
      colorThree.style.border= '3px solid green'

  saveColors() 
});

colorFour.addEventListener('click', function() {
  document.documentElement.style.setProperty('--color-primary', 'rgb(59, 130, 246)');
  document.documentElement.style.setProperty('--color-secondary', 'rgba(76, 134, 228, 1)');
  document.documentElement.style.setProperty('--color-accent', 'rgb(6, 182, 212)');
      colorFour.style.border= '3px solid rgba(10, 113, 131, 1)'

  saveColors() 
});

colorFive.addEventListener('click', function() {
  document.documentElement.style.setProperty('--color-primary', 'rgba(201, 44, 44, 1)');
  document.documentElement.style.setProperty('--color-secondary', 'rgba(228, 80, 104, 1)');
  document.documentElement.style.setProperty('--color-accent', 'rgba(253, 65, 65, 1)');
      colorFive.style.border= '3px solid rgba(150, 32, 32, 1)'

  saveColors();
});

colorSix.addEventListener('click', function() {
  document.documentElement.style.setProperty('--color-primary', 'orange');
  document.documentElement.style.setProperty('--color-secondary', 'orangered');
  document.documentElement.style.setProperty('--color-accent', 'gold');
      colorSix.style.border= '3px solid rgba(228, 105, 18, 1)'

   saveColors();
});

resetColor.addEventListener('click',function(){
  document.documentElement.style.setProperty('--color-primary', ' #6366f1');
  document.documentElement.style.setProperty('--color-secondary', '#8b5cf6');
  document.documentElement.style.setProperty('--color-accent', '#ec4899'); 
   document.body.style.fontFamily = '';
   saveColors();}
   
)