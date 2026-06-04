import CompC from "./CompC"

function CompB({name}) {
  return (
    <div>
        <h2>Second Component</h2>
        <CompC name={name}/>
    </div>
  )
}

export default CompB