 var i = 1;

while (i < 4) {
  var step = "";
  if (i == 1) {
    step = "step";
  } else {
    step = "steps";
  }

  console.log(i.toString() + " " + step);
  i++; 
}

console.log("Done!");
