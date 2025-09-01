const convert = document.querySelector('button');
const money = document.querySelector('#money');
const cMoney = document.querySelector('.convertmoney');
const err = document.querySelector('.error');
let originMoney = "EUR"
let convertMoney = "USD"

fetch("https://blockchain.info/ticker")
.then(res => res.json())
.then(res => {
    console.log(res)
    sessionStorage.setItem('EUR', res.EUR.last);
    sessionStorage.setItem('USD', res.USD.last);
    sessionStorage.setItem('CHF', res.CHF.last);
    sessionStorage.setItem('CAD', res.CAD.last);
    sessionStorage.setItem('CNY', res.CNY.last);
    sessionStorage.setItem('GBP', res.GBP.last);
    sessionStorage.setItem('JPY', res.JPY.last);
    sessionStorage.setItem('RUB', res.RUB.last);
    sessionStorage.setItem('DKK', res.DKK.last);
    sessionStorage.setItem('INR', res.INR.last);
})

const select1 = document.querySelector('.inpmoney .moneyType');

const select2 = document.querySelector('.after .moneyType');

select1.addEventListener("change", ()=>{
    originMoney = select1.value;
})

select2.addEventListener("change", ()=>{
    convertMoney = select2.value;
})

convert.addEventListener('click', ()=>{
    const val = money.value.replace(',','.');
    const start = parseFloat(sessionStorage.getItem(originMoney));
    const end = parseFloat(sessionStorage.getItem(convertMoney)); 
    if(val.trim() === '' || isNaN(Number(val))){
        err.style.display = 'block'
        return;
    }else{
        err.style.display = 'none'
    }

    let convert = (parseFloat(val) / start) * end;

    cMoney.textContent = convert.toFixed(2);

})