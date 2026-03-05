import { setStyleChoice } from "./TransientState.js"

const handleSizeChoice = (event) => {
    if(event.target.name === "style") {
        setStyleChoice(parseInt(event.target.value))
    }
}

export const StyleOptions = async () => {
    const response = await fetch("http://localhost:8088/styles")
    const styles = await response.json()

    document.addEventListener("change", handleSizeChoice)

    let optionsHTML = ""

    // for (const style of styles) {
    //     optionsHTML += `<div>
    //         <input type='radio' name='style' value='${style.id}' /> ${style.style}
    //     </div>`
    // }

    const styleStringArray = styles.map(
        (style) => {
            return `<div>
              <input type='radio' name='style' value='${style.id}' /> ${style.style}
          </div>`
        }
    )

    optionsHTML += styleStringArray.join("")
    
    return optionsHTML
}