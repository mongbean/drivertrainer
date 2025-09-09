//0 = purple, 1 = green
import { resources } from "../Resources.js";
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
ctx.font = '48px serif';
function randomRamp() {
    const seq = [];
    for (var i = 0; i<9; i++){
        let a = Math.floor(Math.random() * 3);
        if (a < 2){
            seq.push(0);
        }else{
            seq.push(1);
        }
    }
    return seq;
}
function randomMotif() {
    let a = Math.floor(Math.random() * 3);
    if (a == 0){
        return [1,0,0,1,0,0,1,0,0];
    }else if (a == 1){
        return [0,1,0,0,1,0,0,1,0];
    }else{
        return [0,0,1,0,0,1,0,0,1];
    }
}
function drawRamp(seq, ctx) {
    for (let i = 0; i<9; i++){
        if (seq[i] == 0){
            if (!resources.images.purple.isLoaded){
                console.log("purple image not loaded yet");
            }
            ctx.drawImage(resources.images.purple.image, i*80, i*40+150, 70, 70);
        }else{
            if (!resources.images.green.isLoaded){
                console.log("green image not loaded yet");
            }
            ctx.drawImage(resources.images.green.image, i*80, i*40+150, 70, 70);
        }
    }   
}
function drawMotif(motif, ctx) {
    for (let i = 0; i<3; i++){
        if (motif[i] == 0){
            ctx.drawImage(resources.images.purple.image, i*80, 0, 70, 70);
        }else{
            ctx.drawImage(resources.images.green.image, i*80, 0, 70, 70);
        } 
    }
}
function numPattern(seq, shift, motif){
    let count = 0;
    for (var i = 0; i<9-shift; i++){
        if (seq[i] == motif[i+shift]){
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
while (!resources.images.purple.isLoaded || !resources.images.green.isLoaded){
    console.log("waiting for images to load");
    await new Promise(resolve => setTimeout(resolve, 50));
}
while (true){
    let seq = randomRamp();
    let motif = randomMotif();
    drawRamp(seq, ctx)
    drawMotif(motif, ctx);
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
                ctx.clearRect(1000, 460, 500, 500);
            }, 500);
        }
    }
    const time = Math.floor((Date.now() - start)/10)/100;
    ctx.fillText("Correct after " + time + " seconds and " + wrong + " wrong guesses", 200, 200);
    await new Promise(resolve => setTimeout(resolve, 3000));
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}