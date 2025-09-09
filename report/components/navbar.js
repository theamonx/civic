const nav_link_tree = {
    "Home": "/",
    "Report": "/",
    "Notifications": "/",
    "More": {
        "Blogs": "/",
        "Career": "/",
        "About Us": "/",
        "Newsletter": "/",
    },
    "Contact Us": "/pages/contact.html"
}

function nav_link(obj){
    let nav_tree = `
        <ul class=" flex flex-col md:flex-row gap-4 md:gap-10 lg:gap-16 items-start  md:items-end justify-around md:justify-end text-sm md:text-base relative z-40 pt-4 pb-8">
    `;

    for(const item in obj){
        if(typeof obj[item] === "string"){
            nav_tree += `
            <li class="relative group hover-element pl-2">
                <a href="${obj[item]}" class="group-hover:text-yellow-500 group-hover:font-bold transition-colors duration-300 cursor-pointer peer">${item}</a>
                <div class="absolute w-full h-0.5 bg-yellow-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></div>
            </li>
            `
        } else {
            nav_tree += `
            <li class="relative group hover-element pl-2">
                <p class="group-hover:text-yellow-500 group-hover:font-bold group-hover:scale-105 transition-colors duration-300 cursor-pointer peer">${item}</p>
                <div class="absolute w-full h-0.5 bg-yellow-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></div>
                <ul class="hidden group-hover:block w-40 md:w-60 absolute top-0 md:top-full right-full md:right-auto md:left-0 z-50 text-neutral-600 bg-neutral-200 shadow-xl transition-all duration-300 ease-out opacity-0 group-hover:opacity-100 text-sm">`
                for(const sub_item in obj[item]){
                    if(typeof obj[item][sub_item] === "string"){
                        nav_tree += `<li class="group/subitem hover:bg-neutral-100 transition-all duration-300 h-9 flex items-center"><a href="${obj[item][sub_item]}" class="block group-hover/subitem:text-yellow-600 group-hover/subitem:font-bold group-hover/subitem:scale-105 transition-colors duration-300 pl-8" >${sub_item}</a></li>`
                    } else {
                        nav_tree += `
                        <li class="group/subitem group hover-element w-full hover:bg-neutral-100 h-9 flex items-center">
                            <span class="group-hover/subitem:text-yellow-600 group-hover/subitem:font-bold group-hover/subitem:scale-105 transition-colors duration-300 cursor-pointer pl-8">${sub_item}</span>
                            <ul class="hidden group-hover/subitem:block w-40 md:w-60 absolute top-0 left-full z-50 text-neutral-600 bg-neutral-200  transition-all duration-300 ease-in-out opacity-0 group-hover/subitem:opacity-100">`
                        for(const unit_item in obj[item][sub_item]){
                            if(typeof obj[item][sub_item][unit_item] === "string"){
                                nav_tree += `
                                <li class="hover:bg-neutral-100 transition-all group/unit duration-300 h-9 flex items-center">
                                    <a href="${obj[item][sub_item][unit_item]}" class="block group-hover/unit:text-yellow-700 group-hover/unit:scale-105 group-hover/unit:font-bold transition-colors duration-300 pl-8">${unit_item}</a>
                                </li>
                                `;
                            }
                        }
                        nav_tree += `
                            </ul>
                        </li>`
                    }
                }
            nav_tree += `
                </ul>
            </li>`;
        }
    }
    nav_tree += `
        <button onclick="
                document.getElementById('navlinks').classList.replace('translate-x-0', 'translate-x-full')" class="md:hidden absolute top-0 right-0">
                        <svg xmlns="http://www.w3.org/2000/svg" class="fill-neutral-600 min-w-fit h-5" viewBox="0 0 384 512"><!--! Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2024 Fonticons, Inc. --><path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/></svg>
                    </button>
                </ul>     
    </ul>
    `;
    ;
    document.getElementById('navlinks').innerHTML = nav_tree;
    console.log(nav_tree);
}



function loadNavbar(){
    document.getElementById("navbar").innerHTML = `
        <div class="font-poppins absolute left-0 top-0 w-full overflow-x-clip bg-transparent">
    
        <div class="flex justify-between py-4 px-4 lg:px-16 bg-transparent text-white  items-center relative w-[300%] md:w-full animate-three-slides md:animate-none">
            <!-- info: contact -->
            <div class="w-1/3 md:w-auto">
                <div class="flex gap-4 md:gap-8">
                    <!-- group: phone -->
                    <div class="flex gap-2 md:gap-4">
                        <!-- path: svg-path -->
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="910 196 36 36" class="min-w-fit h-3 md:h-4"
                                xmlns:xlink="http://www.w3.org/1999/xlink" fill="none" version="1.1">
                                <g id="shape-da312d07-c748-80c2-8006-7ae6e91e0a08">
                                    <defs></defs>
                                    <g id="fills-da312d07-c748-80c2-8006-7ae6e91e0a08">
                                        <path
                                            d="M921.594,197.731C921.053,196.423,919.625,195.727,918.261,196.100L912.074,197.787C910.851,198.125,910.000,199.236,910.000,200.501C910.000,217.896,924.104,232.000,941.499,232.000C942.764,232.000,943.875,231.149,944.213,229.926L945.900,223.739C946.273,222.375,945.577,220.947,944.269,220.406L937.519,217.594C936.373,217.115,935.044,217.446,934.264,218.409L931.423,221.875C926.473,219.534,922.466,215.527,920.125,210.577L923.591,207.743C924.554,206.956,924.885,205.634,924.406,204.488L921.594,197.731ZZ"
                                            style="fill:#fff;fill-opacity:1"></path>
                                    </g>
                                </g>
                            </svg>
                        </div>
                        <!-- text: +91 9411871186 -->
                        <div class="text-[10px] md:text-xs">+91 9411871186</div>
                    </div>
                    <!-- group: email -->
                    <div class="flex gap-2 md:gap-4">
                        <!-- path: svg-path -->
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="1212 196 48 36" class="min-w-fit h-3 md:h-4"
                                xmlns:xlink="http://www.w3.org/1999/xlink" fill="none" version="1.1">
                                <g id="shape-da312d07-c748-80c2-8006-7ae765a54447">
                                    <defs></defs>
                                    <g id="fills-da312d07-c748-80c2-8006-7ae765a54447">
                                        <path
                                            d="M1218.000,200.500C1217.175,200.500,1216.500,201.175,1216.500,202.000L1216.500,204.072L1232.672,217.347C1234.612,218.941,1237.397,218.941,1239.337,217.347L1255.500,204.072L1255.500,202.000C1255.500,201.175,1254.825,200.500,1254.000,200.500L1218.000,200.500ZZM1216.500,209.894L1216.500,226.000C1216.500,226.825,1217.175,227.500,1218.000,227.500L1254.000,227.500C1254.825,227.500,1255.500,226.825,1255.500,226.000L1255.500,209.894L1242.187,220.825C1238.587,223.778,1233.403,223.778,1229.812,220.825L1216.500,209.894ZZM1212.000,202.000C1212.000,198.691,1214.691,196.000,1218.000,196.000L1254.000,196.000C1257.309,196.000,1260.000,198.691,1260.000,202.000L1260.000,226.000C1260.000,229.309,1257.309,232.000,1254.000,232.000L1218.000,232.000C1214.691,232.000,1212.000,229.309,1212.000,226.000L1212.000,202.000ZZ"
                                            style="fill:#fff;fill-opacity:1"></path>
                                    </g>
                                </g>
                            </svg>
                        </div>
                        <!-- text: Awaratrippy@gmail.com -->
                        <div class="text-[10px] md:text-xs">Awaratrippy@gmail.com</div>
                    </div>
    
                </div>
    
            </div>
    
            <div class="inline space-x-8 text-[10px] md:text-xs w-1/3 md:w-auto text-center">
                <a href="" class="hover:animate-none animate-pulse">Corporate Travels</a>            
                <a href="" class="hover:animate-none animate-pulse">Hire a Cab</a>            
                <a href="" class="hover:animate-none animate-pulse">Weekend Trip</a>            
            </div>
            <div class="hidden md:block">
            <form id="searchBar" class="relative w-48 mx-auto" >
                <input type="text" id="searchInput" class="p-1 text-xs rounded-full border border-white w-48 focus-visible:outline-none"/>
                <button type="submit" class="absolute right-2 top-1.5 w-3.5 h-3.5 z-20">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="1621.5 580 50 50.007"
                            xmlns:xlink="http://www.w3.org/1999/xlink" fill="none" version="1.1">
                            <g id="shape-e1fe37f4-2304-80bf-8006-7edb6bf8f60b" style="fill:#000" rx="0" ry="0">
                                <defs></defs>
                                <g id="shape-e1fe37f4-2304-80bf-8006-7edb6bf8f60c" style="display:none">
                                    <defs></defs>
                                    <g id="fills-e1fe37f4-2304-80bf-8006-7edb6bf8f60c">
                                        <rect rx="0" ry="0" x="1621.4999999999995" y="580"
                                            transform="matrix(1.000000, 0.000000, 0.000000, 1.000000, 0.000000, 0.000000)"
                                            width="50" height="50" fill="none" style="fill:none"></rect>
                                    </g>
                                </g>
                                <g id="shape-e1fe37f4-2304-80bf-8006-7edb6bf8f60d">
                                    <defs></defs>
                                    <g id="fills-e1fe37f4-2304-80bf-8006-7edb6bf8f60d">
                                        <path
                                            d="M1662.125,600.313C1662.125,604.795,1660.670,608.936,1658.219,612.295L1670.582,624.668C1671.803,625.889,1671.803,627.871,1670.582,629.092C1669.361,630.312,1667.379,630.312,1666.158,629.092L1653.795,616.719C1650.436,619.180,1646.295,620.625,1641.812,620.625C1630.592,620.625,1621.500,611.533,1621.500,600.313C1621.500,589.092,1630.592,580.000,1641.812,580.000C1653.033,580.000,1662.125,589.092,1662.125,600.313ZZM1641.812,614.375C1649.579,614.375,1655.875,608.079,1655.875,600.313C1655.875,592.546,1649.579,586.250,1641.812,586.250C1634.046,586.250,1627.750,592.546,1627.750,600.313C1627.750,608.079,1634.046,614.375,1641.812,614.375ZZ"
                                            style="fill:#fff;fill-opacity:1"></path>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </button>
            </form>
            </div>

            <div class="flex justify-center gap-16 md:gap-8  w-1/3 md:w-auto">
    
                <!-- svg: insta -->
                <div>
                <a href="https://www.instagram.com/awaratrippyofficial_1/" target="_blank">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="1830 198 36 36" class="min-w-fit h-4 md:h-5"
                        xmlns:xlink="http://www.w3.org/1999/xlink" fill="none" version="1.1">
                        <g id="shape-da312d07-c748-80c2-8006-7ae61bca0ebe">
                            <defs></defs>
                            <g id="fills-da312d07-c748-80c2-8006-7ae61bca0ebe">
                                <path
                                    d="M1848.000,211.714C1845.633,211.715,1843.715,213.634,1843.715,216.001C1843.716,218.368,1845.635,220.287,1848.002,220.286C1850.369,220.286,1852.288,218.367,1852.288,216.000C1852.286,213.633,1850.367,211.715,1848.000,211.714ZZM1858.021,208.419C1857.580,207.301,1856.695,206.417,1855.578,205.975C1853.890,205.309,1849.872,205.459,1848.000,205.459C1846.128,205.459,1842.114,205.304,1840.422,205.975C1839.304,206.417,1838.419,207.301,1837.978,208.419C1837.312,210.107,1837.461,214.128,1837.461,215.999C1837.461,217.870,1837.312,221.887,1837.981,223.580C1838.422,224.698,1839.307,225.583,1840.425,226.024C1842.112,226.690,1846.130,226.540,1848.003,226.540C1849.876,226.540,1853.889,226.696,1855.581,226.024C1856.699,225.583,1857.583,224.698,1858.025,223.580C1858.696,221.893,1858.541,217.871,1858.541,216.000C1858.541,214.129,1858.696,210.113,1858.021,208.419ZZM1848.000,222.589C1844.361,222.589,1841.411,219.639,1841.411,216.000C1841.411,212.361,1844.361,209.411,1848.000,209.411C1851.639,209.411,1854.589,212.361,1854.589,216.000C1854.591,217.748,1853.898,219.425,1852.662,220.662C1851.425,221.898,1849.748,222.591,1848.000,222.589ZZM1854.861,210.672C1854.239,210.673,1853.678,210.298,1853.439,209.723C1853.201,209.149,1853.332,208.487,1853.772,208.047C1854.212,207.607,1854.874,207.475,1855.448,207.713C1856.023,207.951,1856.398,208.512,1856.398,209.134C1856.400,209.542,1856.239,209.934,1855.951,210.223C1855.663,210.513,1855.272,210.675,1854.861,210.672ZZM1862.143,198.000L1833.857,198.000C1831.727,198.000,1830.000,199.727,1830.000,201.857L1830.000,230.143C1830.000,232.273,1831.727,234.000,1833.857,234.000L1862.143,234.000C1864.273,234.000,1866.000,232.273,1866.000,230.143L1866.000,201.857C1866.000,199.727,1864.273,198.000,1862.143,198.000ZZM1860.767,221.304C1860.663,223.363,1860.193,225.188,1858.690,226.688C1857.186,228.187,1855.363,228.667,1853.306,228.765C1851.184,228.884,1844.821,228.884,1842.699,228.765C1840.639,228.661,1838.821,228.190,1837.315,226.688C1835.809,225.185,1835.336,223.359,1835.238,221.304C1835.118,219.181,1835.118,212.817,1835.238,210.696C1835.341,208.637,1835.806,206.812,1837.315,205.313C1838.824,203.813,1840.647,203.339,1842.699,203.241C1844.821,203.121,1851.184,203.121,1853.306,203.241C1855.366,203.345,1857.190,203.815,1858.690,205.318C1860.190,206.821,1860.669,208.647,1860.767,210.706C1860.887,212.821,1860.887,219.179,1860.767,221.304ZZ"
                                    style="fill:#fff;fill-opacity:1"></path>
                            </g>
                        </g>
                    </svg>
                </a>
                </div>
    
                <!-- avg: facebook -->
                <div>
                <a href="https://www.facebook.com/share/19feZ2oqej/" target="_blank">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="1926.5 201 36 36" class="min-w-fit h-4 md:h-5"
                        xmlns:xlink="http://www.w3.org/1999/xlink" fill="none" version="1.1">
                        <g id="shape-da312d07-c748-80c2-8006-7ae58ce1249c">
                            <defs></defs>
                            <g id="fills-da312d07-c748-80c2-8006-7ae58ce1249c">
                                <path
                                    d="M1958.643,201.000L1930.357,201.000C1928.227,201.000,1926.500,202.727,1926.500,204.857L1926.500,233.143C1926.500,235.273,1928.227,237.000,1930.357,237.000L1941.386,237.000L1941.386,224.761L1936.324,224.761L1936.324,219.000L1941.386,219.000L1941.386,214.609C1941.386,209.615,1944.359,206.856,1948.913,206.856C1951.094,206.856,1953.375,207.245,1953.375,207.245L1953.375,212.147L1950.862,212.147C1948.386,212.147,1947.614,213.684,1947.614,215.259L1947.614,219.000L1953.141,219.000L1952.257,224.761L1947.614,224.761L1947.614,237.000L1958.643,237.000C1960.773,237.000,1962.500,235.273,1962.500,233.143L1962.500,204.857C1962.500,202.727,1960.773,201.000,1958.643,201.000ZZ"
                                    style="fill:#fff;fill-opacity:1"></path>
                            </g>
                        </g>
                    </svg>
                </a>
                </div>
    
                <!-- svg: whatsapp -->
                <div>
                <a href="https://wa.me/message/AGB6UCAGZTKVP1" target="_blank">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="2023 201 36 36" class="min-w-fit h-4 md:h-5"
                        xmlns:xlink="http://www.w3.org/1999/xlink" fill="none" version="1.1">
                        <g id="shape-da312d07-c748-80c2-8006-7ae5282b0ab7">
                            <defs></defs>
                            <g id="fills-da312d07-c748-80c2-8006-7ae5282b0ab7">
                                <path
                                    d="M2041.000,208.296C2035.158,208.296,2030.409,213.046,2030.401,218.888C2030.401,220.888,2030.963,222.841,2032.024,224.521L2032.273,224.922L2031.204,228.828L2035.214,227.775L2035.600,228.008C2037.223,228.972,2039.087,229.487,2040.992,229.487L2041.000,229.487C2046.834,229.487,2051.712,224.738,2051.712,218.896C2051.712,216.067,2050.490,213.407,2048.489,211.406C2046.480,209.397,2043.829,208.296,2041.000,208.296ZZM2047.228,223.436C2046.962,224.183,2045.693,224.858,2045.082,224.946C2044.070,225.099,2043.282,225.019,2041.265,224.151C2038.075,222.769,2035.986,219.554,2035.825,219.346C2035.664,219.137,2034.523,217.618,2034.523,216.051C2034.523,214.484,2035.343,213.713,2035.640,213.391C2035.929,213.070,2036.275,212.989,2036.492,212.989C2036.701,212.989,2036.918,212.989,2037.103,212.997C2037.296,213.005,2037.561,212.925,2037.818,213.544C2038.083,214.179,2038.718,215.746,2038.798,215.906C2038.879,216.067,2038.935,216.252,2038.822,216.461C2038.212,217.682,2037.561,217.634,2037.890,218.196C2039.120,220.310,2040.349,221.041,2042.221,221.981C2042.543,222.142,2042.728,222.118,2042.912,221.901C2043.097,221.692,2043.708,220.969,2043.917,220.655C2044.126,220.334,2044.343,220.390,2044.632,220.495C2044.921,220.599,2046.488,221.371,2046.810,221.531C2047.131,221.692,2047.340,221.772,2047.421,221.901C2047.493,222.054,2047.493,222.696,2047.228,223.436ZZM2055.143,201.000L2026.857,201.000C2024.728,201.000,2023.000,202.728,2023.000,204.857L2023.000,233.143C2023.000,235.272,2024.728,237.000,2026.857,237.000L2055.143,237.000C2057.272,237.000,2059.000,235.272,2059.000,233.143L2059.000,204.857C2059.000,202.728,2057.272,201.000,2055.143,201.000ZZM2040.992,231.632C2038.854,231.632,2036.757,231.094,2034.901,230.081L2028.143,231.857L2029.951,225.252C2028.834,223.323,2028.247,221.129,2028.247,218.879C2028.255,211.856,2033.969,206.143,2040.992,206.143C2044.399,206.143,2047.597,207.469,2050.008,209.879C2052.411,212.290,2053.857,215.488,2053.857,218.896C2053.857,225.919,2048.015,231.632,2040.992,231.632ZZ"
                                    style="fill:#fff;fill-opacity:1"></path>
                            </g>
                        </g>
                    </svg>
                </a>
                </div>
    
            </div>
    
        </div>
        <div class="flex justify-between items-center px-4 lg:px-16 py-2 w-full text-black md:text-white transition-all duration-300 ease-out">
    
            <!-- logo -->
            <div class="w-10 h-10 md:h-16 md:w-16 outline-1 outline-white rounded-full flex items-center">
                <a href="/"><img src="/assets/newlogo3.png" alt="" class="w-10 md:w-16 h-auto m-auto filter invert"></a>
            </div>
    
            <!-- social -->
            <div>
                <button class="md:hidden"  onclick="
                    document.getElementById('navlinks').classList.replace('translate-x-full', 'translate-x-0')">
                    <svg xmlns="http://www.w3.org/2000/svg" class="min-w-fit fill-white h-5 scale-y-[-1]" viewBox="0 0 448 512"><!--! Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2024 Fonticons, Inc. --><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>
                </button>
                <div id="navlinks" class="md:static md:translate-x-0 top-0 right-0 translate-x-full w-40 md:w-auto absolute shadow-md shadow-black md:shadow-none transform ease-in-out duration-300 text-black md:text-white bg-white md:bg-transparent z-50 pt-4 md:pr-4 px-4 md:pl-0">
                </div>
            </div>
        </div>
    </div>
    
    `;
    nav_link(nav_link_tree);
}

loadNavbar();


let nav_loaded = false;

document.addEventListener('DOMContentLoaded', () => {
    nav_loaded = true;
})

document.getElementById('searchBar').addEventListener('submit', (event)=>{
    event.preventDefault();
    search();
})


window.addEventListener('scroll', () => {
    if(nav_loaded){
        const header = document.getElementById('navbar').children[0].children[0];
        const navbar = document.getElementById('navbar').children[0];
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-md', 'fixed', 'bg-white', 'text-black', 'shadow-neutral-600');
            navbar.classList.remove('bg-transparent',  'text-white', 'absolute');
            header.classList.add('bg-black');
            header.classList.remove('bg-transparent');
            navbar.children[1].children[0].classList.add('filter', 'invert');
            navbar.children[1].children[1].children[0].classList.add('filter', 'invert');
            navbar.children[1].children[1].children[1].classList.replace('md:text-white', 'md:text-black');
        } else {
            navbar.classList.remove('shadow-md', 'fixed', 'bg-white', 'text-black', 'shadow-neutral-600');
            navbar.classList.add('bg-transparent',  'text-white', 'absolute');
            header.classList.remove('bg-black');
            header.classList.add('bg-transparent');
            navbar.children[1].children[0].classList.remove('filter', 'invert');
            navbar.children[1].children[1].children[0].classList.remove('filter', 'invert');
            navbar.children[1].children[1].children[1].classList.remove('filter', 'invert');
            navbar.children[1].children[1].children[1].classList.replace('md:text-black', 'md:text-white');
        }
    }
})