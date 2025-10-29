const balance = document.querySelector("#netblc");
const income = document.querySelector("#totalinc");
const expense = document.querySelector("#totalexp");
const trans = document.querySelector("#trans");
const form = document.querySelector("#form");
const description = document.querySelector("#desc");
const amount = document.querySelector("#amount");
const isincome = document.querySelector("#isincome");
const submit = document.getElementById("submit");
const reset = document.getElementById("submit");

/*const dummydata = [
    { id : 1, description: "salary", checked: true, amount: 12000  },
    { id : 2, description: "grocery", checked: false, amount: 1400  },
    { id : 3, description: "fees", checked: false, amount: 2000  }
];

let transactions = dummydata;*/

const localStorageTrans = JSON.parse(localStorage.getItem("trans"));

let transactions=localStorage.getItem("trans")!==null?localStorageTrans:[];

function loadTransactionDetails(transaction) {
   const ischecked = transaction.checked;
   const item = document.createElement("tr");
   item.classList.add(ischecked?"inc":"exp");

   const dtone = document.createElement("td");
   dtone.innerText=transaction.description;
   item.appendChild(dtone);

   const dttwo = document.createElement("td");
   dttwo.innerText=transaction.amount;
   item.appendChild(dttwo);

   const dtthree = document.createElement("td");
   dtthree.innerText=transaction.checked?"Income":"Expenses";
   item.appendChild(dtthree);

   const dtfour = document.createElement("dtfour");
   dtfour.innerHTML=`<button id="edit" class="edit-btn" class="ml-[20px]" onclick="editTrans(${transaction.id})">Edit</button>  <button id="delete" class="delete-btn" onclick="removeTrans(${transaction.id})">Delete</button>`;
   item.appendChild(dtfour);

   trans.appendChild(item);
}

function editTrans(id) {
   // console.log(id);
   // console.log(transactions[id].description);
    let tst=transactions.filter((transaction)=>transaction.id===id);
   // console.log(tst);
    const newdesc = prompt("Edit description:", tst[0].description);
    const newamount = prompt("Edit amount:", tst[0].amount);

    if(newdesc&&newamount) {
        transactions.forEach(item => {
             if(item.id===id) {
                item.description=newdesc;
                item.amount=Number(newamount);
             }
        })
        config();
        updateLocatStorage();
    }
    else {
        return;
    }
}

function removeTrans(id) {
    if(confirm("Are you sure you want to delete transaction?")){
        console.log(transactions);
        transactions=transactions.filter((transaction)=>transaction.id!=id);
        config();
        updateLocatStorage();
        console.log(transactions);
    }
    else {
        return;
    }

}

function updateAmount() {
    let total = 0;
    let exp=0;
    let bal=0;
   transactions.forEach(item => {
    if(item.checked==true) {
       total+=Number(item.amount);
    }
    else {
        exp+=Number(item.amount);
    }
   })
   bal=total-exp;

   income.innerHTML=`₹ ${total}`;
   expense.innerHTML=`₹ ${exp}`;
   balance.innerHTML=`₹ ${bal}`;
}

function config() {
    trans.innerHTML="";
    transactions.forEach(loadTransactionDetails);
    updateAmount();
}

function addTransaction(e){
    e.preventDefault();
    if(description.value.trim()==""||amount.value.trim()=="") {
        alert("Please enter description and amount");
    }
    else {
       const transaction={
        id:uniqueId(),
        description:description.value,
        checked:isincome.checked,
        amount:amount.value
       };
       transactions.push(transaction);
       loadTransactionDetails(transaction);
       description.value="";
       amount.value="";
       updateAmount();
       updateLocatStorage();
    }
}
function uniqueId() {
    return Math.floor(Math.random() * 10000000);
}
submit.addEventListener("click", addTransaction);

reset.addEventListener("click",(e)=>{
     e.preventDefault();
    description.value="";
    amount.value="";
})
function renderEntries() {
    const filter = document.querySelector("input[name='filter']:checked").value;
    if(filter==="income") {
        trans.innerHTML="";
        let tst=transactions.filter((transaction)=>transaction.checked===true);
        tst.forEach(loadTransactionDetails);
    }
    else if(filter==="expense") {
        trans.innerHTML="";
        let tst=transactions.filter((transaction)=>transaction.checked===false);
        tst.forEach(loadTransactionDetails);
    }
    else {
        trans.innerHTML="";
        transactions.forEach(loadTransactionDetails);
    }
}
function filterEntries() {
  //  console.log(filter);
    renderEntries();
}

window.addEventListener("load",function(){
    config();
})

function updateLocatStorage() {
   localStorage.setItem("trans",JSON.stringify(transactions));
}