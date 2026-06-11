
import './App.css'

function App() {
  let company="flipkart"
  let position="software developer"
  return (
   <>
   <section style={{textAlign:"center"}}>
   <header style={{display:"flex",justifyContent:"space-evenly"}}>
   <img height={20} width={70}
    src="https://zerodha.com/static/images/logo.svg" alt="logo" />

   <nav style={{display:"flex",gap:"20px",alignItems:"center"}}>
   <a href="">Sign up </a>
   <a href="">About</a>
   <a href=""> Products</a>
   <a href="">Price up </a>
   <a href="">support </a>
   </nav>

   </header>
       <img src="https://zerodha.com/static/images/landing.svg" alt="logo"/>
       <h2>Invest in everything</h2>
       <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
       <button id='btr'>SignUp</button>

       </section>
   </> 
  )
}
export default App
