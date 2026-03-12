const months = [
"January","February","March","April","May","June",
"July","August","September","October","November","December"
]

let year = 2026
let currentMonth = 0
let selectedDay = null

const monthYear = document.getElementById("monthYear")
const dates = document.getElementById("dates")

let monthlyTotals = new Array(12).fill(0)
let expensesByDate = {}

function renderCalendar(){

dates.innerHTML=""

monthYear.innerText = months[currentMonth] + " " + year

let firstDay = new Date(year,currentMonth,1).getDay()
let totalDays = new Date(year,currentMonth+1,0).getDate()

for(let i=0;i<firstDay;i++){
let blank=document.createElement("div")
dates.appendChild(blank)
}

for(let d=1; d<=totalDays; d++){

let day=document.createElement("div")
day.innerText=d

day.onclick=()=>{

document.querySelectorAll("#dates div").forEach(e=>{
e.classList.remove("selectedDate")
})

day.classList.add("selectedDate")

selectedDay=d

let fullDate = `${year}-${currentMonth+1}-${d}`

document.getElementById("selectedDate").innerText =
"Selected: " + d + " " + months[currentMonth]

showExpenses(fullDate)

}

dates.appendChild(day)

}

}

document.getElementById("next").onclick=()=>{

currentMonth++

if(currentMonth>11){
currentMonth=0
}

renderCalendar()

}

document.getElementById("prev").onclick=()=>{

currentMonth--

if(currentMonth<0){
currentMonth=11
}

renderCalendar()

}

renderCalendar()


function addExpense(){

if(selectedDay==null){
alert("Select a date first")
return
}

let name=document.getElementById("expenseName").value
let amount=parseFloat(document.getElementById("expenseAmount").value)

if(!name || !amount){
return
}

let dateKey = `${year}-${currentMonth+1}-${selectedDay}`

if(!expensesByDate[dateKey]){
expensesByDate[dateKey]=[]
}

expensesByDate[dateKey].push({name,amount})

monthlyTotals[currentMonth]+=amount

showExpenses(dateKey)

updateGraph()

checkSpending()

}


function showExpenses(dateKey){

let list=document.getElementById("expenseList")

list.innerHTML=""

if(!expensesByDate[dateKey]) return

expensesByDate[dateKey].forEach(exp=>{

let li=document.createElement("li")

li.innerText=`${exp.name} - ₹${exp.amount}`

list.appendChild(li)

})

}


let ctx=document.getElementById("expenseChart")

let chart=new Chart(ctx,{
type:"line",
data:{
labels:months,
datasets:[{
label:"Monthly Spending",
data:monthlyTotals,
borderColor:"#6a7ba2",
backgroundColor:"#a8b6d6",
fill:true,
tension:0.4
}]
}
})


function updateGraph(){

chart.data.datasets[0].data=monthlyTotals

chart.update()

}


function checkSpending(){

let warning=document.getElementById("warning")

if(currentMonth>0){

if(monthlyTotals[currentMonth] > monthlyTotals[currentMonth-1]){

warning.innerText="⚠ You spent more than last month"

}else{

warning.innerText="Good! Spending is lower than last month"

}

}

}


/* lamp effect */

const lamp=document.querySelector(".lamp")

document.addEventListener("mousemove",e=>{

lamp.style.left = e.clientX-150+"px"

lamp.style.top = e.clientY-150+"px"

})