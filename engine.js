// main loop placeholder
const canvas=document.getElementById('game');const ctx=canvas.getContext('2d');function loop(){ctx.clearRect(0,0,1280,720);requestAnimationFrame(loop);}loop();