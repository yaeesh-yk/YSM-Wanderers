
var i = 0;
var images = [];
var time = 3000;

// Array of images
images[0] = 'images/hunza1.webp';
images[1] = 'images/hunza2.webp';
images[2] = 'images/hunza3.webp';

function changeIMG() {
    // Get the image element
    var a = document.getElementsByClassName('slide')[0];

    // Change the source of the image
    a.src = images[i];

    // Increment the index or reset it
    if (i < images.length - 1) {
        i++;
    } else {
        i = 0;
    }

    // Call changeIMG again after `time` milliseconds
    setTimeout(changeIMG, time);
}

// Start the slideshow when the page loads
window.onload = changeIMG;

