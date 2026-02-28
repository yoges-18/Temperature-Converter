
var f=document.getElementById("f");
var c=document.getElementById("c");
var k=document.getElementById("k");
function fah() {
    let fer = Number(f.value);
    c.value = ((fer - 32) * 5 / 9).toFixed(2);
    k.value = (((fer - 32) * 5 / 9) + 273.15).toFixed(2);
}

function cah() {
    let cel = Number(c.value);
    f.value = ((cel * 9 / 5) + 32).toFixed(2);
    k.value = (cel + 273.15).toFixed(2);
}

function kah() {
    let kel = Number(k.value);
    c.value = (kel - 273.15).toFixed(2);
    f.value = (((kel - 273.15) * 9 / 5) + 32).toFixed(2);
}