async function insertionsort() {
    await highlight(0,0)
    await highlight(1,1)
    document.getElementById("before").innerText = unsorted
    for(let i = 1; i < unsorted.length; i++){
        await highlight(2,4)
        let key = unsorted[i];
        let j = i - 1;
        while(j >= 0 && unsorted[j] > key){
            await highlight(5,8)
            unsorted[j + 1] = unsorted[j];
            j--;
        }
        unsorted[j + 1] = key;
        document.getElementById("during").innerText = unsorted
        await highlight(9,10)
    }
    document.getElementById("after").innerText =unsorted
    console.log(unsorted)
    await highlight(11,12)
}
        
import {sleep,highlight,array} from './source.js';
const unsorted = array

    

const codeAsString = insertionsort.toString()
let codelines = codeAsString.split("\n")
                   codelines = codelines.filter(line => !line.includes("highlight"));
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
document.getElementById("sortBtninsertion").addEventListener("click", insertionsort);        
  
                    
                    
                    
        