import { useState } from 'react'
import './App.css'
import ip1 from './assets/ip1.webp'
import ip2 from './assets/ip2.webp'
import ip3 from './assets/ip3.jpg'
import Slider1 from './assets/1.jpg'
import Slider2 from './assets/2.jpg'
import Slider3 from './assets/3.jpg'
import Slider4 from './assets/4.jpg'
import Logo from './assets/logo.png'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <header>
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={Slider1} alt="Slide 1" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider2} alt="Slide 2" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider3} alt="Slide 3" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider4} alt="Slide 3" />
            </SwiperSlide>
          </Swiper>
        </header>
        <section className="produtos">

          {/* Produto 1 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={ip1} alt="" className="img-card" />
              <h2 className="titulo-card">iPhone 15 pro max</h2>
              <p className="desc">O iPhone 15 Pro Max traz design elegante, câmera avançada com zoom óptico e desempenho poderoso para quem quer o melhor da Apple.</p>
              <p className="preco">R$ 5.289,99</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (72)</div>
              <div className="off">- 10%</div>
            </div>
          </a>

          {/* Produto 2 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={ip2} alt="" className="img-card" />
              <h2 className="titulo-card">iPhone 16</h2>
              <p className="desc">O iPhone 16 oferece experiência fluida, bateria duradoura e câmeras aprimoradas, perfeito para quem busca qualidade e eficiência.</p>
              <p className="preco">R$8.349,99</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (15)</div>
              <div className="off">- 5%</div>
            </div>
          </a>

          {/* Produto 3 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={ip3} alt="" className="img-card" />
              <h2 className="titulo-card">Iphone 17 pro</h2>
              <p className="desc">O iPhone 17 Pro redefine inovação com tela ProMotion mais brilhante, chip ultrarrápido e recursos de fotografia profissional.</p>
              <p className="preco">R$ 10.999,90</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (302)</div>
              <div className="off">- 10%</div>
            </div>
          </a>

        </section>
        <section className="destaque">

        <iframe 
  src="https://www.youtube.com/embed/_-AS5DtDeqs?autoplay=1&mute=1&controls=0&loop=1&playlist=_-AS5DtDeqs&modestbranding=1" 
  frameborder="0" 
  allow="autoplay; fullscreen">
</iframe>


        </section>
        
        <footer>

          <img src={Logo} alt="" className="logo-footer" />

          <div className="social-icons">
            <div className="icon">
              <img src="" alt="" id="instagram" />
            </div>
            <div className="icon">
              <img src="" alt="" id="discord" />
            </div>
            <div className="icon">
              <img src="" alt="" id="x" />
            </div>
            <div className="icon">
              <img src="" alt="" id="youtube" />
            </div>
          </div>

        </footer>
      </main>
    </>
  )
}

export default App
