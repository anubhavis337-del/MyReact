import React from "react"
const Button =({children,onclick})=>{
    console.log("rendering button",children)
    return(
    <div>
        <button onClick={onclick}>{children}
            </button>
              </div>
    )
}
export default React.memo(Button)