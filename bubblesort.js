async function bubblesort() {
    document.getElementById("before").innerText = unsorted
    for(let i = 0; i < unsorted.length-1;i++){
            await  highlight(1,2)
                for(let j = 0; j < unsorted.length-1; j++){
                await  highlight(3,3)
                await  highlight(4,4)
                    if(unsorted[j] > unsorted[j+1]){
                    await highlight(4,8)
                        let x = unsorted[j+1]
                        unsorted[j+1] = unsorted[j]
                        unsorted[j] = x
                    }
                    document.getElementById("during").innerText = unsorted
                    document.getElementById("eye").innerText = unsorted.length.toString() +" "+ i//highlight
                    await highlight(9,9)
                    await highlight(10,11)
                }
            }
            document.getElementById("after").innerText =unsorted
            console.log(unsorted)
            await highlight(12,14)
        }
        
        
        import {sleep,highlight,array} from './source.js';
        const unsorted = array


let bubhigh = 0;



const codeAsString = bubblesort.toString()
let codelines = codeAsString.split("\n")
//document.getElementById("poop").innerText = codelines

/* for(let i = 0; i < codelines.length;i++){
    if(codelines[i].includes("highlight")){
        codelines.splice(i,1)
        }
        }*/
                   codelines = codelines.filter(line => !line.includes("highlight"));
                   /*for(let i = 1; i < codelines.length;i+=2){
                    codelines.splice(i,1,"\n")
                    }*/
                   //let output = codelines.toString()
                   //output.replaceAll(",","\n")
                   let output = codelines.join("\n")
                   
                   // document.getElementById("poop").innerText = codelines.join("\n")
                   
                   
                    const display = document.getElementById("codedisplay");
                   display.innerHTML = "";
                   let indent = "__ "
                   let skip = 0
                   let found = 0
                   for (let i = 0; i < codelines.length-1; i++) {
                       const li = document.createElement("li");
                        if(codelines[i].includes("{")){
                            let j = codelines.length-1
                            /*while(!codelines[j].includes("}")){
                                codelines[j+1] = indent + codelines[j+1]
                                j++
                            }*/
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
document.getElementById("sortBtnBub").addEventListener("click", bubblesort);        
  
                    
                    
                    
                    