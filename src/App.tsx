import Header from './components/Header/Header'
import TopHeadline from './components/Header/TopHeadline'
import Advertorial from './components/Advertorial/Advertorial'
import FaqSchema from './components/Faq/FaqSchema'
import Footer from './components/Footer/Footer'
function App() {
  return (
    <>
      <FaqSchema />
      <TopHeadline />
      <div className="max-w-7xl mx-auto px-4">
        <Header />
        <Advertorial />
      </div>
      <Footer />
    </>
  )
}

export default App
