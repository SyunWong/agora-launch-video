// Shared timing helpers used by every effect (same as templates/recipes-v21/index.html)
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const seg=(t,a,b)=>clamp((t-a)/(b-a));        // 0→1 progress of t between a and b
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2; // ease in-out cubic: moves
const eo=x=>1-Math.pow(1-x,4);                 // ease out quart: arrivals
const lerp=(a,b,x)=>a+(b-a)*x;
