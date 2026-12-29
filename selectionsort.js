async function selectionsort() {
    const unsorted = array//highlight
await highlight(0,0)
await highlight(1,3)
let ordered = 0
let location = 0
document.getElementById("before").innerText = unsorted
for(let i = 0; i < unsorted.length; i++){
    await highlight(4,5)
        let tmp = Number.MAX_SAFE_INTEGER
        for(let j = ordered; j < unsorted.length; j++){
            await highlight(6,6)
            await highlight(7,7)
            if(unsorted[j] < tmp){
                await stagger(7,3)
                location = j
                tmp = unsorted[j]
            }
        }
       await stagger(12,5)
        tmp = unsorted[ordered]
        unsorted[ordered]=unsorted[location]
        unsorted[location]=tmp
        ordered++
        document.getElementById("during").innerText = unsorted
    }
document.getElementById("after").innerText = unsorted
}
import {sleep,highlight, array,stagger} from './source.js';

const codeAsString = selectionsort.toString()
let codelines = codeAsString.split("\n")

codelines = codelines.filter(line => !line.includes("highlight"));//strip out func calls
codelines = codelines.filter(line => !line.includes("stagger"));
let output = codelines.join("\n")
const display = document.getElementById("codedisplay");
display.innerHTML = "";
let indent = "__ "
let skip = 0
let found = 0
for (let i = 0; i < codelines.length-1; i++) {
    const li = document.createElement("li");
    if(codelines[i].includes("{")){
        let j = codelines.length-1
        for(let p = 0; p < skip; p ++){
            while(!codelines[j].includes("}")){
                j--
            }
            j--
        }
        skip++
        for(let k = i+1; k < j; k++){
            codelines[k] = indent + codelines[k]
        }
    }
    li.textContent = codelines[i];
    display.appendChild(li);
}
const li = document.createElement("li");
li.textContent = "}";
display.appendChild(li);
document.getElementById("sortBtnSel").addEventListener("click", selectionsort);        