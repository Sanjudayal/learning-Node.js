
let width = 10,
height = 5;

function calculateArea(width, height) {
  return width * height;
}

const area = calculateArea(width, height);
if ( area > 100) {
  console.log("the area is large.");
} else {
  console.log("the area is small.");
}

if (area > 100) {
  console.log("area is greater then or equal to 100");
}
