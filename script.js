console.log("Script started");


//Changes the whole color of the Vinyl to the users content.
function VinylRecord(){
    console.log("click");

    let colorPicker = document.getElementById("vinyl-color");
    let vinylRecord = document.getElementById("vinyl-preview");

    colorPicker.style.backgroundColor = colorPicker.value;

    let vinylColorPicker = document.getElementById("vinyl-color");
    vinylColorPicker.addEventListener("change", VinylRecord);
}

// Function to update vinyl text

}
