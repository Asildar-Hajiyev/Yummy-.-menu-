let headList = document.getElementById('headList')
let launchList =document.getElementById('launchList')
let cardList = document.getElementById('cardList')

head.map((item=>{
headList.innerHTML+=`
     <li class="max-lg:border-b max-lg:border-gray-300 max-lg:py-3 px-3">
              <a href='#${item.link}'
                class="relative text-gray-500 text-bold hover:text-black
after:content-[''] after:absolute after:left-0 after:-bottom-2
after:h-[2px] after:w-0 after:bg-red-800
after:transition-all after:duration-300
hover:after:w-full">${item.name}</a>
            </li>
`
}))

launch.map(item=>{
    launchList.innerHTML+=`
        <li ><a class=" relative text-gray-500 text-bold hover:text-black
after:content-[''] after:absolute after:left-0 after:-bottom-2
after:h-[2px] after:w-0 after:bg-red-800
after:transition-all after:duration-300
hover:after:w-full" href="#${item.id}">${item.name}</a></li>
    `
})

pizzas.map(item=>{
    cardList.innerHTML+=`
        <div class="animate__bounceIn bg-white p-3">
              <a href="javascript:void(0)" class="block">
                <div class="aspect-[12/11] p-4">
                  <img src="${item.img}" alt="Product 1"
                    class="w-full h-full object-contain" />
                </div>

                <div class="text-center gap-2 mt-4">
                  <h5 class="text-base font-semibold text-slate-900">${item.name}</h5>
                  <p class="text-slate-600 text-[13px] mt-2">${item.desc}</a>
                  <h6 class="text-red-700 text-2xl font-semibold ml-auto">$${item.price} </h6>
                </div>
            </div>
    `
})


