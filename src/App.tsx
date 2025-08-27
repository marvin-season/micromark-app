import { micromark } from 'micromark';
import { gfmHtml, gfm } from 'micromark-extension-gfm';
import { math, mathHtml } from "micromark-extension-math";

const data = await fetch('/data.md').then(res => res.text())

const html = micromark(data, {
  extensions: [gfm(), math()],
  htmlExtensions: [gfmHtml(), mathHtml(
    {
      output: 'mathml'
    }
  )]
})
function App() {

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </>
  )
}

export default App
