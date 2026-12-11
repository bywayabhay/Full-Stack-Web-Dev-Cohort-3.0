import Component1 from './components/Component1.jsx'

export default function TestComponent() {
  const message = 'Hello from TestComponent'
  console.log('TestComponent sends:', message)

  return <Component1 message={message} />
}
