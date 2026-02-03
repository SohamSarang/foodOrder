import { Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Slider from "./components/Slider"
//import PNF from "./components/PNF"
import About from "./pages/About"
import Contact from "./pages/Contact"
//import Service from "./pages/Service"
import Login from "./pages/Login"
import Register from "./pages/Register"

function App() {
  return (
     <>
      <Router> 
          <div classname="container-fluid">
            <div classname="row">
              <div classname="col-12">
                <Header />
              </div>
            </div>
          </div>

        <Routes>
          <Route
            path="/"
            element={
              <>
                
                  <div classname="row">
                    <div classname="col-12">
                      <Slider />
                    </div>
                  </div>
                
                <div classname="container-fluid">
                  <div classname="row">
                    <div classname="col-12">
                      <Product />
                    </div>
                  </div>
                </div>

              </>
            }
          />
          <Route path="/About" element={<About />} />
          <Route path="/Services" element={<Services />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Register" element={<Register />} />
          <Route path="*" element={<PNF />} />
          </Routes>
          <div classname="container-fluid">
            <div classname="row">
              <div classname="col-12">
                <Footer />
              </div>
            </div>
          </div>
        

        </Router> 
    </>
  )
}


export default App
