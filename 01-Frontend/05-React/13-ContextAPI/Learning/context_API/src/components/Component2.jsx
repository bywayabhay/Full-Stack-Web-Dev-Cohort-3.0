import Component3 from './Component3.jsx'

export default function Component2({ message }) {
  console.log('Component2 received:', message)

  return (
    <div>
      <p>Component 2</p>
      <Component3 message={message} />
    </div>
  )
}
