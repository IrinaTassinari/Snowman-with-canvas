const canvas = document.querySelector('#snowman')
const ctx = canvas.getContext('2d')
function makeCircle(x,y,r,color='white'){
    ctx.beginPath()
    ctx.arc(x,y,r,0, 2*Math.PI)
    ctx.fillStyle = color
    ctx.fill()
    ctx.stroke()
    console.log()
}
makeCircle(200,300,60)
makeCircle(200,200,45)
makeCircle(200,125,30)
makeCircle(190,120,5)
makeCircle(210,120,5)
makeCircle(190,120,2,'black')
makeCircle(210,120,2,color='black')

// buttons
makeCircle(200,220,2,'black')
makeCircle(200,200,2,'black')
makeCircle(200,180,2,'black')


const buttons = 8

let startAngle = -Math.PI/6
let endAngle = Math.PI/6
for (let i = 0; i < buttons; i++) {
   let angle = startAngle+(i*(endAngle-startAngle))/(buttons-1)
    let x = 200 + 40 *Math.sin(angle)
    let y = 100 + 40 *Math.cos(angle)
makeCircle(x,y,2,'black')
}

//надо поиграться с пуговицами
// const buttons = 8

// let startAngle = -Math.PI/8
// let endAngle = Math.PI/2
// for (let i = 0; i < buttons; i++) {
//    let angle = startAngle+(i*(endAngle-startAngle))/(buttons-1)
//     let x = 200 + 40 *Math.sin(angle)
//     let y = 100 + 40 *Math.cos(angle)
// makeCircle(x,y,2,'black')
// }


//arms
ctx.beginPath();
  ctx.moveTo(155, 200);//start
  ctx.lineTo(100, 160);//end

  ctx.moveTo(245, 200);//start
  ctx.lineTo(300, 160);//end
  ctx.stroke();


//nose
  ctx.beginPath();
  ctx.moveTo(200, 130);
  ctx.lineTo(240, 135); 
  ctx.lineTo(200, 125); 
  ctx.closePath();
  ctx.fillStyle = "orange";
  ctx.fill();
  ctx.stroke();


//нос через ф-ю
    // function makeNous(x1, y1, x2, y2, x3, y3) {
    // ctx.beginPath();
    // ctx.moveTo(x1, y1);
    // ctx.lineTo(x2, y2); 
    // ctx.lineTo(x3, y3); 
    // ctx.closePath();
    // ctx.fillStyle = "orange";
    // ctx.fill();
    // ctx.stroke();
    // }
    // makeNous(200, 130, 225, 135, 200, 135);

ctx.fillStyle = "rgba(92, 89, 89, 1)";
ctx.fillRect(174, 50, 50, 50);
