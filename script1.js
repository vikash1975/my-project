// let newBtn=document.createElement("button");
// newBtn.innerText="Click me";

// newBtn.style.backgroundColor="red";
// newBtn.style.color="white";

// document.querySelector("body").prepend(newBtn);


// let para=document.getElementById("para");
// para.innerText="I am a girl";



// let para=document.querySelector("p");
// para.getAttribute("class");
// para.setAttribute("class", "newClass")

// in this old class remove when we set new class but i want both old an new so we use classlist


// let para=document.querySelector("p");
// para.classList.add("newClass")

// // for removing
// para.classList.remove("newClass");




// Create a button when we click change to dark and again click change to light?

// let modeBtn=document.querySelector("#mode");
// let body=document.querySelector("body");
// let currMode="light";
// modeBtn.addEventListener("click", ()=>{
//     // console.log("change to mode");

//     if(currMode==="light"){
//         currMode="dark";
//         body.classList.add("dark");
//         body.classList.remove("light")
//     }else{
//         currMode="light";
//          body.classList.add("light");
//          body.classList.remove("dark");
//     }
//     console.log(currMode);
    
    
// })





// let box=document.getElementById("box");
// box.addEventListener("mouseover", ()=>{
//  box.style.backgroundColor="yellow";
//  box.style.color="red";
// });
// // box.addEventListener("mouseover", ()=>{
// //     box.style.color="red";
// // });

// box.addEventListener("mouseout", ()=>{
//     box.style.backgroundColor="white";
//     box.style.color="green";
// })



// let box=document.getElementById("box");
// box.onmouseover=function(){
//     box.style.backgroundColor="red";
// }

// box.onmouseout=function(){
//     box.style.backgroundColor="white";
// }


// let btn=document.getElementById("btn");
// btn.addEventListener("click", ()=>{
//     alert("Hello World");
// })



// let para=document.getElementById("para");
// para.addEventListener("click", ()=>{
//     para.innerText="I want to become a web developer."
// })



// let btn=document.getElementById("btn");
// let body=document.querySelector("body");
// btn.addEventListener("mouseover", ()=>{
//     body.style.background="red";
// })

// btn.addEventListener("mouseleave", ()=>{
// body.style.background="green";
// })



// let input=document.getElementById("input");

// let output=document.createElement("p");

// input.addEventListener("input", ()=>{
//     output.textContent=input.value;
//     document.body.appendChild(output);
// })



// let btn=document.getElementById("btn");
// btn.addEventListener("click", ()=>{
//     btn.disabled=true;
// })



// let box=document.getElementById("box");
// box.addEventListener("mouseover",()=>{
//     box.style.borderColor="red";
// })

// box.addEventListener("mouseleave", ()=>{
//     box.style.borderColor="black";
// })




// let text=document.getElementById("text");

// text.addEventListener("focus", ()=>{
//     text.style.backgroundColor="yellow";
// })

// text.addEventListener("blur", ()=>{
//     text.style.backgroundColor="white";
// })



// let submit=document.getElementById("submit");
// submit.addEventListener("click", ()=>{
//     console.log("Form Submitted");
    
// })




// let list=document.getElementById("myList");
// list.addEventListener("click", (e)=>{
//     if(e.target.tagName==="LI"){
//         console.log(e.target.innerText);
        
//     }
// })




// let btn=document.getElementById("btn");
// let container=document.getElementById("container");
// let para=document.createElement("p");
// btn.addEventListener("dblclick", ()=>{
// para.innerText="I am a boy";
// container.appendChild(para);
// })



// let text=document.getElementById("myText");
// text.addEventListener("keydown", (e)=>{
//     console.log("pressed key:", e.key);
// })




// let options=document.getElementById("options");
// options.addEventListener("change", (e)=>{
//   alert(e.target.value);
// })



// let box=document.getElementById("box");
// let btn=document.getElementById("btn");
// btn.addEventListener("click", ()=>{
//     if(box.style.display==="none"|| box.style.display===""){
//         box.style.display="block";
//     }else{
//         box.style.display="none";
//     }
// })




// let count=0;
// let btn=document.getElementById("myBtn");
// let btn1=document.getElementById("btn");
// let counter=document.getElementById("number")
// btn.addEventListener("click", ()=>{
//    count++;
//    counter.textContent=count;
// })

// btn1.addEventListener("click", ()=>{
//     count--;
//     counter.textContent=count;
// })






// let input=document.getElementById("item");
// let btn=document.getElementById("btn");
// let list=document.getElementById("list");


// btn.addEventListener("click", ()=>{
//     let tasktext=input.value.trim();
//     if(tasktext===""){
//         alert("plz enter some value");
//         return;
//     }
//     let li=document.createElement("li")
//     li.textContent=tasktext;

//     let delbtn=document.createElement("button");
//     delbtn.textContent="delete";


//     delbtn.addEventListener("click",()=>{
//         list.removeChild(li);
//     })

//     li.appendChild(delbtn);

//     list.appendChild(li);

//     input.value="";


// })





// Ek button banao → uspe click karte hi ek paragraph ka text change ho jaye.

// let btn=document.getElementById("btn");
// let para=document.getElementById("para");


// btn.addEventListener("click", ()=>{
//     para.innerText="This is a good boy"
// })
// btn.addEventListener("dblclick",()=>{
//     para.innerText="I am a good boy"
// })





//Ek input box banao → jisme user type kare to uska text live niche <p> tag me show ho.

// let input=document.getElementById("text");
// let para=document.getElementById("para");

// input.addEventListener("input",()=>{
//     para.textContent=input.value;
// })



//Ek button banao → uspe click karte hi background color random color me change ho jaye

// function getRandomColor(){
//     let r=Math.floor(Math.random() * 256);
//     let g=Math.floor(Math.random() * 256);
//     let b=Math.floor(Math.random() * 256);
//     return `rgb(${r},${g},${b})`;

// };

// let btn=document.getElementById("btn");
// let body=document.querySelector("body");
// btn.addEventListener("click",()=>{
// document.body.style.backgroundColor=getRandomColor();
// })




// Ek image banao → uspe mouseover karte hi dusri image dikhe, aur mouseout pe wapas pehli image.

// let image=document.getElementById("image");
// image.addEventListener("mouseover", ()=>{
//     image.style.backgroundColor="skyblue";
// })

// image.addEventListener("mouseout", ()=>{
//     image.style="none";
// })




//Ek checkbox banao → tick karne pe ek message dikhe: "You agreed!", untick karne pe "You disagreed!".

// let check=document.getElementById("check");
// let message=document.getElementById("message");
// check.addEventListener("click", ()=>{
//    message.textContent=check.checked ? 'You agreed' : 'You disagreed';
// })




//Ek counter app banao jisme + aur - button ho → click karne pe number increase/decrease ho.

// let count=0;
// let para=document.getElementById("para");
// let increase=document.getElementById("increase");
// let decrease=document.getElementById("decrease");

// increase.addEventListener("click", ()=>{
//     count++;
//     para.textContent=count;
// })
// decrease.addEventListener("click",()=>{
//     count--;
//     para.textContent=count;
// 


// -----------Calculator----------------------

// let input1=document.getElementById("input1");
// let input2=document.getElementById("input2");
// let result=document.getElementById("result");

// function add(){
//     let num1=parseInt(input1.value);
//     let num2=parseInt(input2.value);
//     result.textContent="Result : "+ (num1 + num2);
// }

// function sub(){
//     let num1=parseInt(input1.value);
//     let num2=parseInt(input2.value);
//     result.textContent="Result : "+ (num1 - num2);
// }

// function mul(){
//     let num1=parseInt(input1.value);
//     let num2=parseInt(input2.value);
//     result.textContent="Result : "+ (num1 * num2);
// }

// function div(){
//     let num1=parseInt(input1.value);
//     let num2=parseInt(input2.value);
//     result.textContent="Result : "+ (num1 / num2);
// }


// document.getElementById("add").addEventListener("click",add);
// document.getElementById("sub").addEventListener("click",sub);
// document.getElementById("mul").addEventListener("click",mul);
// document.getElementById("div").addEventListener("click",div);


//--------------------Counter---------------

// let countDisplay=document.getElementById("count");
// let Increment=document.getElementById("increment");
// let Decrement=document.getElementById("decrement");
// let clear=document.getElementById("clr");
// let errorMsg=document.getElementById("error");
// let count=0;

// Increment.addEventListener("click", ()=>{
//     count++;
//     countDisplay.textContent=count;
//     errorMsg.style.display="none";
//     clear.style.display="inline-block";
// })

// Decrement.addEventListener("click",()=>{
//     if(count>0){
//         count--;
//         countDisplay.textContent=count;
//         errorMsg.style.display="none";
//     if(count===0){
//         clear.style.display="none";
//     }
// }else{
//     errorMsg.style.display="block";
// }
// })

// clear.addEventListener("click", ()=>{
//     count=0;
//     countDisplay.textContent = count;
//     clear.style.display="none";
//     errorMsg.style.display="none";
// })

let employees=[];
let idCounter=1;
let form=document.getElementById("form");
let message=document.getElementById("message");
let added=document.getElementById("added");
let employeeList=document.getElementById("employeeList");
let btn=document.getElementById("btn");

btn.addEventListener("click", (e)=>{
e.preventDefault();
let name=document.getElementById("name").value.trim();
let profession=document.getElementById("profession").value.trim();
let age=document.getElementById("age").value.trim();

if(name===""|| profession===""|| age===""){
    message.textContent="Error, plz filled all values";
    message.style.color="red";
    return;
}


let newEmployee={
  id:idCounter++,
  name:name,
  profession:profession,
  age:age,
};

employees.push(newEmployee);

  message.textContent = "Success: Employee added!";
  message.style.color = "green";


   document.getElementById("name").value = "";
  document.getElementById("profession").value = "";
  document.getElementById("age").value = "";

  renderEmployees();


})
// Function to show employees
function renderEmployees() {
  if (employees.length === 0) {
    employeeList.textContent = "Currently 0 Employees";
    return;
  }

  employeeList.innerHTML = ""; 

  employees.forEach((emp) => {
    let empDiv = document.createElement("div");
    empDiv.className = "employee-card";

    empDiv.innerHTML = `
      <span>${emp.name}</span>
      <span>${emp.profession}</span>
      <span>${emp.age}</span>
      <button class="delete-btn" onclick="deleteEmployee(${emp.id})">Delete</button>
    `;

    employeeList.appendChild(empDiv);
  });
}

// Delete employee
function deleteEmployee(id) {
  employees = employees.filter(emp => emp.id !== id);
  renderEmployees();
}

