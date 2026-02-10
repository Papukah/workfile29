document.body.style.background = 'red';

setTimeout(() => document.body.style.background = '', 3000);
function sayHi() {
    alert("Hello");
}

window.sayHi();
const list = document.getElementById('myList');
for (let i = 1; i <= 5; i++) {

    const listItem = document.createElement('li');

    listItem.textContent = '67';

    list.appendChild(listItem);
}
const btn = document.getElementById('modeBtn');

btn.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
});
const showButton = document.getElementById('showBtn');
const inputField = document.getElementById('myInput');
const resultDisplay = document.getElementById('result');

showButton.addEventListener('click', function() {
    const text = inputField.value

    if (text === "") {
        alert("search");
    } else {
        resultDisplay.innerText = text;
    }
});
function getAllParaElems() {
    const allParas = document.getElementsByTagName("p");
    const num = allParas.length;
    alert(`There are ${num} paragraph in this document`);
}

function div1ParaElems() {
    const div1 = document.getElementById("div1");
    const div1Paras = div1.getElementsByTagName("p");
    const num = div1Paras.length;
    alert(`There are ${num} paragraph in #div1`);
}

function div2ParaElems() {
    const div2 = document.getElementById("div2");
    const div2Paras = div2.getElementsByTagName("p");
    const num = div2Paras.length;
    alert(`There are ${num} paragraph in #div2`);
}

document.getElementById("btn1").addEventListener("click", getAllParaElems);
document.getElementById("btn2").addEventListener("click", div1ParaElems);
document.getElementById("btn3").addEventListener("click", div2ParaElems);
const students  = [
    {
        name: 'luka',
        grades: [20,40,70]
    },
    {
        name: 'gio',
        grades: [60,80,100]
    },
    {
        name: 'irakli',
        grades: [10,20,5]
    }
]
function f() {
    let showArg = () => alert(arguments[0]);
    showArg();
}

f(1);
let str = "PAPRIKAA";

alert( [...str] );
let sum = 0;

console.log('luka 67')

console.log(students)

let florrNum = 67777777.;

console.log(florrNum.floor)
florrNum.floor

let arrey = ['one', 'two', 'three', 'four', 'five'];

arrey.push('123');

arrey.pop( 'one' );

console.log( arrey )

let num = arrey.length;

if (num < 8) {
    console.log( 'password must e over 8 words.' );
}
else {
    console.log( 'password created' );
}

const atmAccount = {
    owner: "mamuka papuka",
    pin: 1234,
    balance: 500,
    dailyLimit: 400,
    failedAttempts: 0,
    isLocked: false,
    transactions: []
};

function authenticate(account, enteredPin) {
    if ( atmAccount.isLocked === true) {
        console.log("False");
    }
    else if ( atmAccount.pin === 1234 ) {
        atmAccount.failedAttempts = 0;
        console.log("True");
    }
    else if ( atmAccount.pin !== 1234)  {
        atmAccount.failedAttempts++;
    }
    else if ( atmAccount.failedAttempts === 3)  {
        atmAccount.isLocked = true;
    }
}
authenticate(atmAccount, 1234);

function checkBalance(account) {
    console.log( atmAccount.balance );
}
checkBalance(atmAccount)

function deposit(account, amount) {
    if (typeof amount !== 'number' || amount <= 0) {
        console.log("amount must be a positive number")
        return atmAccount.amount;
    }
    atmAccount.balance += amount;

    atmAccount.transactions.push ({ type: "DEPOSIT", amount:atmAccount.amount })
    return atmAccount.balance;
}
let aa = 10;
let bb = 20;
let cc = aa + bb;
console.log("sum of aa/bb:", cc);

let aString = "Testing things";
let aSlice = aString.slice(0, 5);
console.log("sliced test:", aSlice);

let myName = "Alex";
let myAge = 25;
console.log("start");
let user = {
    name: myName,
    age: myAge,
    status: 'learning'
};
console.log("my user obj:", user);
let copy1 = Object.assign({}, user);
let copy2 = structuredClone(user);
console.log("deep copy done:", copy2);

let prices = [10.5, 5.25, 20.0, 100];
console.log("prices list is " + prices);

let sale = prices.map(p => p * 0.5);
console.log("half price results:", sale);
let bigStuff = prices.filter(p => p > 10);
console.log("expensive things:", bigStuff);

let total = prices.reduce((a, b) => a + b, 0);
console.log("total is", total);

let msg = "   I dont like coding JS   ";
let clean = msg.trim();
console.log(clean.toUpperCase());
let snacks = ["Pizza", "Burger", "Taco"];
snacks.push("Sushi");
console.log("added sushi");



for (let step = 0; step < 5; step++) {
    console.log("Walking east one step");
}

const inventory = [
    { name: "asparagus", type: "vegetables" },
    { name: "bananas", type: "fruit" },
    { name: "goat", type: "meat" },
    { name: "cherries", type: "fruit" },
    { name: "fish", type: "meat" },
];


let numberTest = 1234001251251652365_1;
console.log("numberTest:", numberTest);