import './App.css'
import Skeleton from './demo1/skeleton-demo/Skeleton'
import Spinner from './demo1/spinner-demo/Spinner'

function App() {


  return (
    <>
      <section id="center">
        <div className="hero">
        <h1>Más allá del pixel perfect. DEMO</h1>
        </div>
        
      
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <Spinner/>
        </div>
        <div id="social">
          <Skeleton/>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
