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
function drawRamp(seq, ctx) {
    for (var i = 0; i<9; i++){
        if (seq[i] == 0){
            ctx.drawImage(resources.purple, i*100, i*50);
        }else{
            ctx.drawImage(resources.green, i*100, i*50);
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
    let maxShift = 0;
    for (var shift = 0; shift<9; shift++){
        let count = numPattern(seq, shift, motif);  
        if (count > maxCount){
            maxCount = count;
            maxShift = shift;
        }
    }
    return maxShift;
}
while (true){
    let seq = randomRamp();
    let motif = randomMotif();
    drawRamp(seq, ctx)
    let maxShift = maxPattern(seq, motif);
    let shift = -1;
    var start = Date.now();
    let wrong = 0;
    while (shift !== maxShift) {
        shift = await new Promise(resolve => {
            function onKeyHandler(event) {
                const num = parseInt(event.key, 10);
                if (!isNaN(num) && num >= 0 && num <= 8) {
                    document.removeEventListener('keydown', onKeyHandler); // Remove listener after key press
                    resolve(num);
                }
            }
            document.addEventListener('keydown', onKeyHandler);
        });
        if (shift !== maxShift) {
            wrong += 1;
            ctx.fillText("Wrong", 1000, 500);
            setTimeout(() => {
                ctx.clearRect(1000, 500, 50, 50);
            }, 2000);
        }
    }
    const time = Math.floor((Date.now() - start)/1000);
    ctx.fillText("Correct after " + time + " and " + wrong + " wrong guesses", 1000, 500);
    await new Promise(resolve => setTimeout(resolve, 1000));
}