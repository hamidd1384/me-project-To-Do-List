

//                // form  متغیر \\               \\
const itemform = document.getElementById('item-form');
//              // input    ها     \\                \\
const input    = document.getElementById('item-input');
//            //                                       \\
const valuediv = document.getElementById('input-invalid');
//          //
const itemlist = document.getElementById('item-list');
//
const clearbtn = document.getElementById('clear-btn');
//
const filter   = document.getElementById('filter');
//
const formbtn  = itemform.querySelector ('button');


           //  افزودن ایتم به تب  \\
          // تابه //
   function addItem(e) {
    e.preventDefault();

    const newItem = input.value;    // متغیر مقدار ایتم 
    if(newItem == '') {            // شرط که اگه اینپوت خالی بود بیاد و ارور بده 
      valuediv.innerHTML= 'plaese add in item';      // ارور خالی بودن 
      return;        // ریترن کنه و از تابه بزنه بیرون 
    }else{               // اگه شرط اشتباه شد ارور حذف بشه 
      valuediv.innerHTML='';
    }

    const li = document.createElement('li');
    li.className= 'todo-item';
    li.textContent= newItem;
    

    const icon = document.createElement('i');
    icon.className= 'class="bi bi-x-lg';
    li.appendChild(icon)

    console.log(icon)

    itemlist.append(li);



   }



     //   Event listener   \\


itemform.addEventListener('submit', addItem)