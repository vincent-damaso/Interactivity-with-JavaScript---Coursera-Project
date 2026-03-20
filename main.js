function upDate(previewPic){

    const image = document.querySelector('#image');
    image.innerHTML = previewPic.alt;
    image.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo(){

    const image = document.querySelector('#image');
    image.innerHTML = 'Hover over an image below to display here.'
    image.style.backgroundImage = ''

}

window.addEventListener('load', function () {
    const previews = document.querySelectorAll('.preview');

    for (let i = 0; i < previews.length; i++) {
        previews[i].setAttribute('tabindex', '0');
    }
});