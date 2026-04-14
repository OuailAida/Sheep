// Javascript 


let farmerOneSheep = document.getElementById("farmer1");
let farmerTwoSheep = document.getElementById("farmer2");
let result = document.getElementById("result");
const confirmBtn = document.getElementById("confirm-btn");

confirmBtn.addEventListener("click", function() {
  
let farmer1Num = parseInt(farmerOneSheep.value);
let farmer2Num = parseInt(farmerTwoSheep.value);

  if (farmerOneSheep.value > farmerTwoSheep.value) {
    result.textContent = "Farmer one has more sheep 😭";
  } else if (farmerTwoSheep.value > farmerOneSheep.value) {
    result.textContent = "Farmer two has more sheep 🤣";
  } else {
    result.textContent = "Both farmers have equal sheep 😐"
  }
})





