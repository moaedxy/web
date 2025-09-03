


 const color1=document.getElementById("Register")

const colors=["rgb(186, 9, 221)","rgb(124, 68, 216)","rgb( 9, 51, 236)"];
var index=0;
setInterval(()=>
{
    color1.style.backgroundColor=colors[index]
    index=(index +1)%colors.length
}
,1000);