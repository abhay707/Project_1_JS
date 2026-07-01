/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  arr.map((item)=>{
    if(item.profession === "developer"){
      console.log(`id : ${item.id}, Name : ${item.name}, Age : ${item.age}, Profession : ${item.profession}`);
    }
  })
}

function PrintDeveloperbyForEach() {
  arr.forEach((item)=>{
    if(item.profession === "developer"){
      console.log(`id : ${item.id}, Name : ${item.name}, Age : ${item.age}, Profession : ${item.profession}`);
    }
  })
}

function addData() {
  let newData = { id: 4, name: "Abhay", age: "21", profession: "Engineer" }
  arr.push(newData);
  arr.forEach((item)=>{
    console.log(`id : ${item.id}, Name : ${item.name}, Age : ${item.age}, Profession : ${item.profession}`);
  })
}

function removeAdmin() {
  arr.forEach((item)=>{
    if(item.profession === "admin"){
      arr.pop(item);
    }
  })

  arr.forEach((item)=>{
    console.log(`id : ${item.id}, Name : ${item.name}, Age : ${item.age}, Profession : ${item.profession}`);
  })  

}

function concatenateArray() {
  let newDate = [
    { id: 5, name: "Jatin", age: "23", profession: "Engineer" },
    { id: 6, name: "Judo", age: "25", profession: "developer" },
    { id: 7, name: "Sumit", age: "29", profession: "admin" },
  ]

  arr = arr.concat(newDate);
  arr.forEach((item)=>{
    console.log(`id : ${item.id}, Name : ${item.name}, Age : ${item.age}, Profession : ${item.profession}`);
  })
}
