import Component2 from './Component2.jsx'

export default function Component1({ message }) {
  console.log('Component1 received:', message)

  return (
    <div>
      <p>Component 1</p>
      <Component2 message={message} />
    </div>
  )
}
