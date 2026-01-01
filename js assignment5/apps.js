alert("Welcome to pc builder! customize youre computer")
var pcBuild = ["PC case", "power supply", ]
var menu = prompt("select youre favortie compnay \n 0 HP \n 1 Dell \n 2 lenovo \n 3 acer")
var company ;

if( menu =="0" ){
    company = "HP"
}else if( menu == "1"){
    company = "Dell"
}else if( menu == "2"){
    company = "Lenovo"
}else if( menu == "3"){
    company = "acer"
}else{
    alert("Enter company?")
}

pcBuild.unshift(company)

var gCard = prompt("Select graphic crad \n 0 1GB \n 1 2GB \n 2 3GB")
var cGB =(1);

if( gCard == "0"){
      pcBuild.push("1GB")
}else if( gCard == "1"){
  cGB++
}else if( gCard == "2"){
  cGB++
  cGB++
}

var finalGB = cGB +"GB";
pcBuild.push(finalGB)


var ramPlus = prompt("apky pass aik option hai ager ap 1gb graphic card kam kara lo to apko 6GB ram milay gi")


// after 

// pcBuild.splice(3, 1, "1GB");

// muja ya PCBUILD ka 2or3 ko copy kar na hai 

var copy =pcBuild.slice(1,3)

console.log(copy)
