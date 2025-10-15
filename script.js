
const product = {
    plainBurger: {
        name: 'GAMBURGER',
        price: 10000,
        kcall: 400,
        amount: 0,
        CalcSum() {
            return this.price * this.amount
        },
        CalcKcall() {
            return this.kcall * this.amount
        }
    },
    freshBurger: {
        name: 'GAMBURGER FRESH',
        price: 20500,
        kcall: 600,
        amount: 0,
        CalcSum() {
            return this.price * this.amount
        },
        CalcKcall() {
            return this.kcall * this.amount
        }
    },
    freshCombo: {
        name: 'FRESH COMBO',
        price: 31900,
        kcall: 800,
        amount: 0,
        CalcSum() {
            return this.price * this.amount
        },
        CalcKcall() {
            return this.kcall * this.amount
        }
    }
}

// console.log(product);

let btn = document.querySelectorAll('.main__product-btn')

// console.log(btn.length);

for (let i = 0; i < btn.length; i++) {
    
    let btnI = btn[i];

    btnI.addEventListener('click', function() {

        // console.log(this.closest('.main__product').getAttribute('id'));

        prepere(this)
    })
}


function prepere(el) {

    let parent = el.closest('.main__product');
    let parentID = parent.getAttribute('id');

    // console.log(parentID);

    let num = parent.querySelector('.main__product-num');
    let price = parent.querySelector('.main__product-price span');
    let kcall = parent.querySelector('.main__product-kcall span');

    let sym = el.getAttribute('data-symbol');

    let amount = product[parentID].amount

    // console.log(num);

    if(sym == '+' && amount < 10) {
       amount++
    } else if(sym == '-' && amount > 0) {
        amount--
    }

    num.innerHTML = amount;

    product[parentID].amount = amount;

    price.innerHTML = product[parentID].CalcSum()
    kcall.innerHTML = product[parentID].CalcKcall()

}



let addCart = document.querySelector('.addCart');
let receipt = document.querySelector('.receipt');
let receiptWindow = receipt.querySelector('.receipt__window');
let receiptWindowOut = receipt.querySelector('.receipt__window-out');
let receiptWindowBtn = receipt.querySelector('.receipt__window-btn');

addCart.addEventListener('click', function() {
    receipt.style.display = 'flex';

    setTimeout(() => {
        receipt.style.opacity = '1'
        receiptWindow.style.top = '10%'

    }, 200)

    let menu = `Your cart:\n\n`;
    let totalPrice = 0;
    let totalKcall = 0;


    for (const key in product) {
            if(product[key].amount) {
            menu = menu + `${product[key].name} ${product[key].amount} dona\n`
            totalPrice = totalPrice + product[key].CalcSum()
            totalKcall = totalKcall + product[key].CalcKcall()
            }
    }

    receiptWindowOut.innerHTML = `${menu}\n Total price: ${totalPrice}\n Colories: ${totalKcall}`
}) 

receiptWindowBtn.addEventListener('click', function() {
    location.reload()
})