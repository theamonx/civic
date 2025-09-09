let queryDailog = `

<div class="sm:w-4/5 md:w-2/3 mx-auto p-4 md:p-16 mt-28 md:mt-40 font-poppins space-y-4 relative z-30">
          <div class="bg-white rounded-xl shadow-lg shadow-neutral-400 p-8 md:p-16 relative">
            <div class="relative">
              <h1 class="text-2xl md:text-4xl text-neutral-800 mb-8">Let's Plan Your Trip</h1>
              <div class="absolute -bottom-2 left-0 h-0.5 w-40 bg-sky-500"></div>
            </div>

            <div>
                <form class="space-y-4 w-full grid md:grid-cols-2 gap-x-8 gap-y-2">
                  <div>
                    <label class="text-neutral-700 text-sm" for="name">Name<span class="text-red-500">*</span></label>
                    <input type="text" id="name" name="name" placeholder="Name of Traveler" class="w-full p-2 mt-2 text-sm md:text-base text-neutral-800 border border-neutral-400 rounded-lg">
                  </div>
                  <div>
                    <label class="text-neutral-700 text-sm" for="phone">Phone<span class="text-red-500">*</span></label>
                    <input type="tel" id="phone" name="phone" placeholder="Mobile" class="w-full p-2 mt-2 text-sm md:text-base text-neutral-800 border border-neutral-400 rounded-lg">
                  </div>
                  <div class="md:col-span-2">
                    <label class="text-neutral-700 text-sm" for="email">Email<span class="text-red-500">*</span></label>
                    <input type="email" id="email" name="email" placeholder="EMAIL ID" class="w-full p-2 mt-2 text-sm md:text-base text-neutral-800 border border-neutral-400 rounded-lg">
                  </div>
                  <div>
                    <label class="text-neutral-700 text-sm" for="companions">No. of People</label>
                    <input type="number" id="companions" name="companions" placeholder="Number of Adults/Children" class="w-full p-2 mt-2 text-sm md:text-base text-neutral-800 border border-neutral-400 rounded-lg">
                  </div>
                  <div>
                    <label class="text-neutral-700 text-sm" for="category">Category</label>
                    <input type="text" id="category" name="category" placeholder="Category/Type of Tour" class="w-full p-2 mt-2 text-sm md:text-base text-neutral-800 border border-neutral-400 rounded-lg">
                  </div>
                  <div>
                    <label class="text-neutral-700 text-sm" for="destination">Destination</label>
                    <input type="text" id="destination" name="destination" placeholder="Destination" class="w-full p-2 mt-2 text-sm md:text-base text-neutral-800 border border-neutral-400 rounded-lg">
                  </div>
                  <div>
                    <label class="text-neutral-700 text-sm" for="date">Expected Date To Travel</label>
                    <input type="date" id="date" name="date" placeholder="Expected Date To Travel" class="w-full p-2 mt-2 text-sm md:text-base text-neutral-800 border border-neutral-400 rounded-lg">
                  </div>
                  <div class="md:col-span-2">
                    <label class="text-neutral-700 text-sm" for="desc">Your Query</label>
                    <textarea id="desc" name="desc" placeholder="Your Query" rows="4" class="w-full p-2 mt-2 text-sm md:text-base text-neutral-800 border border-neutral-400 rounded-lg"></textarea>
                  </div>
                  <div class="md:col-span-2 flex justify-end">
                    <button class="bg-black text-white font-bold text-center w-32 p-2 ml-auto rounded-lg">Send</button>
                  </div>
                </form>
              </div>
            </div>
                        <p class="hidden text-sm md:text-base text-green-600 text-center my-8">We will contact you as soon as possible!</p>
            </div>

`;

function loadQueryDailog(cross){
  const queryDailogContainer = document.getElementById("query-dailog")
  queryDailogContainer.innerHTML = queryDailog;
  if(cross){
    queryDailogContainer.firstElementChild.firstElementChild.innerHTML += `<button onclick="document.getElementById('query-dailog').classList.replace('block', 'hidden')" class="absolute top-0 right-0 m-4 md:m-8">
                    <svg xmlns="http://www.w3.org/2000/svg" class="fill-neutral-600 min-w-fit h-5" viewBox="0 0 384 512"><!--! Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2024 Fonticons, Inc. --><path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/></svg>
                </button>`;
  }
}

window.addEventListener('scroll', ()=>{
  if (window.scrollY > 800) {
    document.getElementById('query-dailog').classList.replace('block', 'hidden')
  }
})
