const image_src = [
  {
    img: "/assets/slides/41.jpg",
    location: "Nepal",
    caption: "BACK ON TOP OF THE WORLD",
  },
  {
    img: "/assets/slides/Ladakh.jpg",
    location: "Leh Ladakh",
    caption: "THE ADVENTURE OF YOUR LIFE",
  },
  {
    img: "/assets/slides/alexey-turenkov-bWJiSZjIgTM-unsplash.jpg",
    location: "Goa",
    caption: "A PERFECT HOLIDAY DESTINATION",
  },
  {
    img: "/assets/slides/DSC03585.jpg",
    location: "North East",
    caption: "THE LAND OF SEVEN SISTERS",
  },
  {
    img: "/assets/slides/DSC_0121.JPG",
    location: "Bir-Billing",
    caption:  "ASIA'S HIGHEST PEAK PARAGLIDING SITE",
  },
  {
    img: "/assets/slides/136531_1b800634.jpg",
    location: "Rajasthan",
    caption: "EXPLORE THE LANDS OF KINGS",
  },
  {
    img: "/assets/slides/Srinagar.jpg",
    location: "Kashmir",
    caption:  "HEAVEN ON EARTH",
  },
];

const main_carousel = document.getElementById("carousel");
const caro_navi = document.getElementById("caro-navi");

let caro_i = 0,
  caro_j = 0;

function loader() {
  if (caro_i < image_src.length) {
    let temp_url = image_src[caro_i].img;
    main_carousel.innerHTML += `
            <div style="width: ${100 / (image_src.length + 1)}%"  class="block bg-black overflow-hidden">
                <div class="h-full w-full relative oveflow-hidden">
                    <img src="${temp_url}" alt="Video Background" class="w-full h-full object-cover animate-slow-zoom">
                    <div class="absolute top-0 left-0 w-full h-full text-center backdrop-brightness-[60%] flex flex-col gap-4 justify-center items-center ">
                        <h1 class="text-4xl md:text-6xl font-poppins font-bold text-white">${image_src[caro_i].location}</h1>
                        <p class="text-sm md:text-md font-bold text-white font-poppins">${image_src[caro_i].caption}</p>
                    </div>
                </div>
            </div>
            `;
    caro_navi.innerHTML += `
                         <button onclick="changeSlide(${
                           caro_i + 1
                         })" class="cursor-pointer non-active-slide rounded-full"></button>
                    `;
    caro_i++;
    setTimeout(loader, 3000);
  } else {
    console.log("Slides loaded");
  }
}

function start_carousel(){
  main_carousel.style.width = `${(image_src.length + 1) * 100}%`;
  main_carousel.children[0].style.width = `${100 / (image_src.length + 1)}%`;
  loader();
  autoSlider();
}
start_carousel();

function autoSlider() {
  if (caro_j <= image_src.length) {
    next_slide(caro_j);
    caro_j++;
    setTimeout(autoSlider, 5000);
  } else if (caro_j > image_src.length) {
    caro_j = 0;
    autoSlider();
  }
}


function next_slide(n) {
  main_carousel.style.transform = `translateX(${-n * (100/(image_src.length + 1))}%)`;
  for(z=0; z < caro_navi.childElementCount; z++){
    if(n === z){
      main_carousel.children[n].classList.replace('animate-none', 'animate-slow-zoom');
      caro_navi.children[n].classList.replace('non-active-slide', 'active-slide');
    } else {
      caro_navi.children[z].classList.replace('active-slide', 'non-active-slide');
      main_carousel.children[z].classList.replace('animate-slow-zoom', 'animate-none');
    }
  }
}

function changeSlide(n) {
  next_slide(n);
  caro_j = n;
}
