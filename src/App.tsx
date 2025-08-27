import { micromark } from 'micromark'
const html = micromark('## Hello, *world*!')
function App() {

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </>
  )
}

export default App
