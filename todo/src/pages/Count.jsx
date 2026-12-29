import React from "react";
const Count =({text})=>{
    console.log(`rendering,${text}`)
    return(
<div>
    <div>
    {text}
    </div>
</div>
    )
}
export default React.memo(Count);