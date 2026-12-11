import Component4 from './Component4.jsx'

export default function Component3({ message }) {
  console.log('Component3 received:', message)

  return (
    <div>
      <p>Component 3</p>
      <Component4 message={message} />
    </div>
  )
}
