import React from "react"
const Title = ()=>{
    console.log("title is rendering")
    return(
        <div>
<h1>Title</h1>
        </div>
    )
}
export default React.memo(Title)