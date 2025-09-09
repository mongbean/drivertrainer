//0 = purple, 1 = green
import { resources } from "../Resource.js";
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
ctx.drawImage(resources.purple, 0, 0);
function randomRamp() {
    const seq = [];
    for (var i = 0; i<9; i++){
        a = Math.floor(Math.random() * 3);
        if (a < 2){
            seq.push(0);
        }else{
            seq.push(1);
        }
    }
}
function randomMotif() {
    a = Math.floor(Math.random() * 3);
    if (a == 0){
        return [1,0,0,1,0,0,1,0,0];
    }else if (a == 1){
        return [0,1,0,0,1,0,0,1,0];
    }else{
        return [0,0,1,0,0,1,0,0,1];
    }
}
function drawRamp(seq) {
    for (var i = 0; i<9; i++){
        if (seq[i] == 0){
            ctx.drawImage(resources.purple, i*100, 0);
        }else{
            ctx.drawImage(resources.green, i*100, 0);
        }
    }   
}
function numPattern(seq, shift, motif){
    let count = 0;
    for (var i = shift; i<9; i++){
        if (seq[i] == motif[i-shift]){
            count += 1;
        }
    }
    return count;
}
function maxPattern(seq, motif){
    let maxCount = 0;
    for (var shift = 0; shift<9; shift++){
        let count = numPattern(seq, shift, motif);  
        if (count > maxCount){
            maxCount = count;
        }
    }
    return maxCount;
}