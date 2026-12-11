export default function Component4({ message }) {
  console.log('Component4 received:', message)

  return (
    <div>
      <p>Component 4 reads: {message}</p>
    </div>
  )
}
