import { useContext } from "react"
import { MyStore } from "../context/MyContext"

export default function Component4() {

  let contextData = useContext(MyStore);
  // console.log(contextData);
  return (
    <div>
      <p>Component 4 & this data coming from MyContext- {contextData} </p>
    </div>
  )
}
