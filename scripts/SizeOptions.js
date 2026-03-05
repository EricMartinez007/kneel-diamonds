import { setSizeChoice } from "./TransientState.js"

const handleSizeChoice = (event) => {
    if (event.target.name === "size") {
        setSizeChoice(parseInt(event.target.value))
    }
}

export const SizeOptions = async () => {
    const response = await fetch("http://localhost:8088/sizes")
    const sizes = await response.json()

    document.addEventListener("change", handleSizeChoice)

    let optionsHTML = ""

    // for (const size of sizes) {
    //     optionsHTML += `<div>
    //         <input type='radio' name='size' value='${size.id}' /> ${size.carets}
    //     </div>`
    // }
 
 // Use map() to generate new array of strings
    const sizesStringArray = sizes.map(
        (size) => {
          return `<div>
              <input type='radio' name='size' value='${size.id}' /> ${size.carets}
          </div>`
        }
    )

    // This function needs to return a single string, not an array of strings
    optionsHTML += sizesStringArray.join("")

    return optionsHTML
}