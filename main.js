
let inputEl = document.getElementById("colourValue")
const button = document.getElementById("getColourBtn")
let selectEl = document.getElementById("modes")
const columnsContainer = document.getElementById("columnsContainer")




button.addEventListener("click", function(){
    let cleanHex = inputEl.value.replace("#", "")
    let mode = selectEl.value

    console.log(mode +" this is the mode")
    console.log(cleanHex)
    fetch(`https://www.thecolorapi.com/scheme?hex=${cleanHex}&format=json&mode=${mode}&count=5`)

    .then (res => res.json())
    .then (data => {

        const columnsHtml = data.colors.map (color =>{
            const hexValue = color.hex.value
           return `
                    <div class="colour-column" data-hex="${hexValue}">
                        <div class="color-bar" style="background-color: ${hexValue}"></div>
                        <div class="color-footer">
                            <span>${hexValue}</span>
                        </div>
                    </div>
`
        }).join("");
        columnsContainer.innerHTML = columnsHtml;

    })
    .catch(err => console.error(err))



})

/*columnsContainer.addEventListener("click", (e)=>{
    let copiedHexValue = (e.target.dataset.hex)
    // 1. Tell the browser to copy your hex variable
navigator.clipboard.writeText(copiedHexValue)
    .then(() => {
       
        
        // (Optional: Instead of an alert, you could temporarily change 
        // the text of the column to say "Copied!" for a smoother UI)
    })
    .catch(err => {
        // 3. Just in case something goes wrong (e.g., browser permissions)
        console.error("Could not copy text: ", err);
    });
})






*/
columnsContainer.addEventListener("click", (e) => {
    // 1. Climb up to find the closest colour-column wrapper
    const clickedColumn = e.target.closest(".colour-column");
    
    // Safety guard: if they clicked between columns or on a margin, stop here
    if (!clickedColumn) return;

    // 2. Find the color bar inside this column to extract its dataset attribute
    // (Or you can move data-hex="${hexValue}" into the .colour-column div itself!)
    const copiedHexValue = clickedColumn.dataset.hex;
    
    // 3. Find the exact span that needs to display "Copied!"
    const textSpan = clickedColumn.querySelector(".color-footer span");

    // 4. Run the Clipboard operation
    navigator.clipboard.writeText(copiedHexValue)
        .then(() => {
            // Store original text (#FFFFFF)
            const originalText = textSpan.textContent;
            
            // Swap to "Copied!"
            textSpan.textContent = "Copied!";
            
            // Wait 1 second and swap back
            setTimeout(() => {
                textSpan.textContent = originalText;
            }, 1000);
        })
        .catch(err => {
            console.error("Could not copy text: ", err);
        });
});