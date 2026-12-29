function sleep(x) {
    return new Promise(resolve => setTimeout(resolve, x));
}
async function stagger(start,loop){
    for(let i = 0; i < loop; i++){
       await highlight(start+i,start+i)
    }
}
async function highlight(lineS, lineE){
    const display = document.getElementById("codedisplay");
    const code = display.querySelectorAll("li");
    let speed = 100;
    // console.log(code)
    for(let i = lineS; i <= lineE; i++){
        code[i].className = "glow"
    }
    await sleep(speed);
    for(let i = lineS; i <= lineE; i++){
        code[i].className = ""
    }
    await sleep(speed)
}
let array = [1,7,2,312,9,4,2,3,6,9,1,7,0,31,58,243,768,45124,1,1,4,7,9];
//let array = [5,4,3,2,1]
export{sleep,highlight,array,stagger};