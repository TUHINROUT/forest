import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import Features from '../components/Features.jsx'
import Cabins from '../components/Cabins.jsx'
import Activities from '../components/Activities.jsx'
import Gallery from '../components/Gallery.jsx'
import Testimonials from '../components/Testimonials.jsx'
import WhyChoose from '../components/WhyChoose.jsx'
import Offers from '../components/Offers.jsx'
import BlogFaq from '../components/BlogFaq.jsx'
import Newsletter from '../components/Newsletter.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  return (<>
    <Navbar /><main><Hero /><Features /><Cabins /><Activities /><Gallery />
    <Testimonials /><WhyChoose /><Offers /><BlogFaq /><Newsletter /></main><Footer />
  </>)
}
