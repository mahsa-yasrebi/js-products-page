const searchInput=document.getElementById("search-input");
const products= document.querySelectorAll(".product-item");
const buttons = document.querySelectorAll(".filter");
// const priceDiv = document.getElementById("search-price");
// const priceButton = priceDiv.querySelector("button");
const priceButton = document.getElementById("search-price").querySelector("button");
// console.log(priceButton);

const changeClass = (filter) => {
    buttons.forEach ((button)=>{
    if (button.dataset.filter === filter){
     button.classList.add ("selected");
    }else {
      button.classList.remove("selected");  
    }
    });
};


const searchHandeler= (event) => {
// console.log("hi");
// وارد کردن حرف به حرف محصولات
const searchValue = event.target.value.toLowerCase().trim();
// const searchValue = event.target.value;
// const searchValue1=searchValue.toLowerCase().trim();

// اسم محصولات رو میگیره و تبدیل به حروف کوچک میکنه
products.forEach ((product) => {
const productName = product.children[1].innerText.toLowerCase();
// مقایسه
if (productName.includes(searchValue)){
product.style.display="block";
}else{
product.style.display="none";

}
});
};

// category

const filterHandler = (event) => {
  const filter = event.target.dataset.filter;

  changeClass(filter);

  products.forEach ((product) => {
  const category = product.dataset.category;

  if(filter === "all"){
    product.style.display="block";
  }else{
    if (filter===category) {
    product.style.display="block";
    }else {
    product.style.display="none";
    } 
  }
  }) ;

};

const searchPriceHandler = event => {
    const searchPrice = +event.target.parentElement.children[0].value;
    // console.log(searchPrice);

    products.forEach (product => {
    const productPrice = product.children[2].innerText;
    // convert to string
    const price = +productPrice.split(" ")[1];
    // console.log(price);
    if (!searchPrice) {
    product.style.display="block";
    }else {
        searchPrice === price 
        ? (product.style.display="block")
        : (product.style.display="none");
         
    }
    });
}

buttons.forEach(button => {
 button.addEventListener("click",filterHandler);
});

// سرچ
searchInput.addEventListener("keyup", searchHandeler);
priceButton.addEventListener("click", searchPriceHandler);