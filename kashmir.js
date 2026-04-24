
var i = 0;
var images = [];
var time = 3000;

// Array of images
images[0] = 'images/kashmir1.jpg';
images[1] = 'images/kashmir2.avif';
images[2] = 'images/kashmir3.avif';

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

