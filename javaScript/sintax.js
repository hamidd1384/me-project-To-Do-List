  import 'bootstrap/dist/css/bootstrap.min.css';
const itemform = document.getElementById('item-form');   
 
const input    = document.getElementById('item-input');   
                                      
const valuediv = document.getElementById('input-invalid');  

const itemlist = document.getElementById('item-list');  

const clearbtn = document.getElementById('clear-btn'); 

const filter   = document.getElementById('filter');

const formbtn  = itemform.querySelector ('button');

let isEditItem = false;    // هست true یا false  مقدارش

           //  افزودن ایتم از لوکال استوریج  به تب  \\
           function displayItems() {
            let itemseve = getitemfromstorag();
       itemseve.forEach(item => { 
        additemTODOM(item) 
           });
       checkd();
           }
          //  form is subnit \\ فورم سابمیت  شد 
   function addItem(e) {

    e.preventDefault();
    
     const newItem = input.value;    // متغیر مقدار ایتم 
     if(newItem == '') {            // شرط که اگه اینپوت خالی بود بیاد و ارور بده 
      valuediv.innerHTML= 'plaese add in item';      // ارور خالی بودن 
      return;        // ریترن کنه و از تابه بزنه بیرون 
    }else{               // اگه شرط اشتباه شد ارور حذف بشه 
      valuediv.innerHTML='';
    };
    if(isEditItem){
          const editmooditem = itemlist.querySelector('.edit-mode');
          // توی  removeitemfromstorag() => مقدار جدید بهش داده میشه برای فیلتر و حذف
            //  مقدارش رو از ایتم که روش کلیک شده میگیره  removeitemfromstorag() 
          checkfortem(editmooditem)
           isEditItem = false;
    } else {
      if(checifitemexissts(newItem)) {
            valuediv.innerHTML= 'That item already exists';
            return;
      } else{
            valuediv.innerHTML= '';
      }
    }
    //   نام فانکشن ها برای مقدار گیری و مقدار دادن به انها    \\
additemTODOM(newItem)
seveitemtostorage(newItem)
  checkd()
   }
   function checkfortem(itemcheck) {
            removeitemfromstorage(itemcheck.textContent);
           itemcheck.remove();
           formbtn.innerHTML = "<iclass=' bi bi-plus'></i> Add Item";
           formbtn.classList.replace( 'class-btn' , 'button-s')
   }
   // چک  کننده وجودایتم اگهر بود true
   function checifitemexissts(item) {
       const itemtostorage = getitemfromstorag(); 
       return  itemtostorage.includes(item);
        
   }
       //     add item  to document      \\
    function additemTODOM(item) {
       // ساخت ایتم 
  const li = document.createElement('li');
    li.className= 'todo-item';
    li.textContent= item;
    //    ساخت ایکون ایتم 
    const icon = createIcon('bi bi-trash3 hed');
    const edit = createIconEdit("bi bi-pencil-square edit")
    li.appendChild(icon)
    li.appendChild(edit)
    itemlist.append(li);
    input.value = ''
    }
     //        add item to storage    \\
    function seveitemtostorage(item) {

      let additemtostorage = getitemfromstorag(); 
        additemtostorage.push(item);
        localStorage.setItem('itemstostorage', JSON.stringify(additemtostorage));
    }
   function getitemfromstorag() {

    let additemtostorage;
       if(localStorage.getItem('itemstostorage') === null) {
        additemtostorage = [];
       } else {
        additemtostorage = JSON.parse(localStorage.getItem('itemstostorage'));
       }
       return additemtostorage;
   }
   function createdivicon() {
      const divicon = document.createElement('div');
    li.appendChild(divicon)
    // li.appendChild(edit)
   }
      // icon \\
  function createIcon(classes) {
    const icon = document.createElement('i');
    icon.className= classes;
    return icon;

  }
  function createIconEdit(classes) {
    const icon = document.createElement('i');
    icon.className= classes;
    return icon;

  }
               // چک کردن شرط برای حذف و اپدیت ایتم  \\
  function onclicke(e) {
    if(e.target.classList.contains('hed')) {
      // شرت حذف ایتم 
      removitem(e.target.parentElement);
       removeitemfromstorage(e.target.parentElement.textContent);
    }else {
      if(e.target.classList.contains('edit')) {
      UpdateItem(e.target)
      isEditItem = true;
      }
    }
  }
      //    clearitem    \\
      function clearitem() {
         itemlist.innerHTML = '';
         localStorage.removeItem('itemstostorage');
         formbtn.classList.replace( 'class-btn' , 'button-s');
         formbtn.innerHTML = "<iclass=' bi bi-plus'></i> Add Item";
         input.value = '';
         checkd()
          isEditItem = false;
      }
               //        حذف ایتم  
    function removitem(item) {
        item.remove();
        //    مقدار تغین شده کلیک بر ایتم هست
      //  removeitemfromstorage(item.textContent);
       checkd();
      }
                   //  مقدار نعین شده کلیک بر ایتم هست  localStorage حذف اتم از   
                     // item   مقدارش با کلیک نعین میشه و یعنی اتم که روش کلیک شده 
      function removeitemfromstorage(item) {
             // از توی استوریج مقدارو دریافت میکنه getitemfromstorag() متغیری ک از  additemtostorage
        let additemtostorage = getitemfromstorag(); 
        additemtostorage = additemtostorage.filter(function(i) {
          return  i !== item;
        }
      )
                // مقدار فیلتر میشه و مقدار کلیک شده فیلتر میشه و ایتم هاهی جدید از اول ساخته میشه و ذخیره
        localStorage.setItem('itemstostorage', JSON.stringify(additemtostorage));
        checkd()
      // console.log('erv,v')
    
      }
         // اپدیت ایتم 
    function UpdateItem(item) {
   
      const itemsete = itemlist.querySelectorAll('li').forEach((iteem => iteem.classList.remove('edit-mode')));

      item.classList.add('edit-mode');
      input.value = item.textContent; 
      formbtn.innerHTML = 'Update Item'
      formbtn.classList.replace('button-s' , 'class-btn')
          }
      // check item is  difault 
  function checkd() {
     const iteme = document.querySelectorAll('li');
     if(iteme.length === 0) {
      clearbtn.style.display = 'none';
      filter.style.display = 'none';
     } else{
          clearbtn.style.display = 'block';
          filter.style.display = 'block';
     }
  }
      //     filter item \\ 
      function filterItems(e) {
        const itemli = itemlist.querySelectorAll('li');
        const text = e.target.value.toLowerCase();

        itemli.forEach(itemq => {
          const itemname =  itemq.firstChild.textContent.toLowerCase(); 
          
          if(itemname.indexOf(text) !== -1) {
            itemq.style.display = 'flex'
            // console.log('good item')
          } else {
            // console.log('good item')
            itemq.style.display = 'none'
          }

        });
      }
      function clickinpufilter(){
        const itemsete = itemlist.querySelectorAll('li').forEach((iteem => iteem.classList.remove('edit-mode')));
            // editmooditem.remove();
            formbtn.classList.replace( 'class-btn' , 'button-s')
            formbtn.innerHTML = "<iclass=' bi bi-plus'></i> Add Item";
            valuediv.innerHTML='';
            input.value = '';
            isEditItem = false;
      }
     //   Event listener   \\
itemform.addEventListener('submit', addItem)
itemlist.addEventListener('click', onclicke)
clearbtn.addEventListener('click', clearitem)
filter.addEventListener('input' , filterItems)     //  اینپوت فیلتر ایتم 
filter.addEventListener('click' , clickinpufilter)    //  اینپوت فیلتر ایتم 
document.addEventListener('DOMContentLoaded', displayItems)  // <!DOCTYPE html> ایونت برای ثپت دیتا در زمان لود شدن  
checkd()
// let addname  = 'hamidd1384'

// console.log(addname)