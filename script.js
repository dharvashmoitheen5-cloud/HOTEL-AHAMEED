let zoomLevel = 1;

function zoomImage(img){

document.getElementById("modal").style.display="flex";

document.getElementById("modalImg").src = img.src;

document.body.style.overflow="hidden";

zoomLevel = 1;

}


function closeModal(){

document.getElementById("modal").style.display="none";

document.body.style.overflow="auto";

}


const modalImg = document.getElementById("modalImg");

modalImg.addEventListener("click",function(e){

e.stopPropagation();

zoomLevel += 0.5;

if(zoomLevel > 3){
zoomLevel = 1;
}

modalImg.style.transform = "scale("+zoomLevel+")";

});