
import Navigation from "../Component/Navigation";
import Footer from '../Component/footer'
import ServiceSection from '../Component/ServiceSection'
import HeroSection  from "../Component/HeroSection"
import Fleet from '../Component/Fleet';
import Chauffeur from '../Component/Chauffeur';
import About from '../Component/About';
import Search from "../Component/Search";
import 'bootstrap/dist/css/bootstrap.min.css'


function Home() {

    return (
    <>

     <Navigation/>
     <HeroSection/>
     <About/>
     <Fleet/>
     <Chauffeur/>
      <ServiceSection/>
     <Footer/>
      <Search/>
     
    </>
  )
}

export default Home
