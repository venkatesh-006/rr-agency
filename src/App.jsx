import { useEffect, useRef, useState } from 'react'
import { shop, products, productCategories } from './data.js'

export default function App() {
  const heroProductStripRef = useRef(null)
  const [qty, setQty] = useState({})
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [address, setAddress] = useState('')
  const [activeCategory, setActiveCategory] = useState(productCategories[0].name)

  useEffect(() => {
    const strip = heroProductStripRef.current
    if (!strip) return undefined

    const track = strip.querySelector('.hero-product-track')
    const set = strip.querySelector('.hero-product-set')
    if (!track || !set) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let paused = reducedMotion.matches
    let resumeTimer

    const pause = () => { paused = true }
    const resume = () => { paused = false }
    const pauseForTouch = (event) => {
      if (event.pointerType === 'touch') pause()
    }
    const resumeAfterTouch = (event) => {
      if (event.pointerType !== 'touch') return
      window.clearTimeout(resumeTimer)
      resumeTimer = window.setTimeout(resume, reducedMotion.matches ? 1000000 : 700)
    }
    const pauseOnMouse = (event) => event.pointerType === 'mouse' && pause()
    const resumeOnMouse = (event) => event.pointerType === 'mouse' && resume()
    const onReducedMotion = (event) => { paused = event.matches }

    const gap = () => parseFloat(window.getComputedStyle(track).columnGap) || 0
    const loopDistance = () => {
      const setWidth = set.getBoundingClientRect().width || set.offsetWidth
      return setWidth > 0 ? setWidth + gap() : 0
    }

    const scrollProducts = window.setInterval(() => {
      if (paused || document.hidden) return
      if (strip.scrollWidth <= strip.clientWidth) return
      const distance = loopDistance()
      if (!distance) return
      strip.scrollLeft += 1
      if (strip.scrollLeft >= distance) strip.scrollLeft = 0
    }, 30)

    strip.addEventListener('pointerenter', pauseOnMouse)
    strip.addEventListener('pointerleave', resumeOnMouse)
    strip.addEventListener('pointerdown', pauseForTouch)
    strip.addEventListener('pointerup', resumeAfterTouch)
    strip.addEventListener('pointercancel', resumeAfterTouch)
    reducedMotion.addEventListener?.('change', onReducedMotion)

    return () => {
      window.clearTimeout(resumeTimer)
      window.clearInterval(scrollProducts)
      strip.removeEventListener('pointerenter', pauseOnMouse)
      strip.removeEventListener('pointerleave', resumeOnMouse)
      strip.removeEventListener('pointerdown', pauseForTouch)
      strip.removeEventListener('pointerup', resumeAfterTouch)
      strip.removeEventListener('pointercancel', resumeAfterTouch)
      reducedMotion.removeEventListener?.('change', onReducedMotion)
    }
  }, [])

  const change = (id, direction) => {
    const product = products.find((item) => item.id === id)
    const step = product?.step || 1
    setQty((q) => ({ ...q, [id]: Math.max(0, (q[id] || 0) + (step * direction)) }))
  }
  const chosen = products.filter((p) => qty[p.id] > 0)

  const message = [
    `Hello ${shop.name}, I would like to order:`,
    ...chosen.map((p) => `• ${p.en}: ${qty[p.id]} ${p.unit}`),
    name && `Name: ${name}`,
    mobile && `Mobile: ${mobile}`,
    address && `Address: ${address}`,
  ].filter(Boolean).join('\n')
  const orderLink = `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(message)}`
  const inquiryLink = `https://wa.me/${shop.whatsapp}`
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.address)}`

  return (
    <>
      <header>
        <a className="logo" href="#top">
          <img src="logo-mark.svg" alt="" />
          <div>RR Agency</div>
        </a>
        <nav>
          <a href="#products">Products</a>
          <a href="#how">How to order</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <div className="hero">
          <div className="hero-banner">
            <div className="hero-image">
              <img src="img/mushroom.png" alt="Fresh mushrooms" />
            </div>
            <div className="hero-content">
              <span className="hero-eyebrow">Trusted local dairy & produce</span>
              <h1>Fresh dairy and mushrooms in Ammachatram</h1>
              <p>Quality milk, curd, paneer, butter, ghee and mushrooms for households and businesses, with reliable wholesale and retail supply.</p>
              <div className="actions">
                <a className="button hero-primary" href="#products">Explore products</a>
                <a className="button hero-secondary" href={`tel:+${shop.whatsapp}`}>Call the shop</a>
              </div>
            </div>
          </div>
          <div className="hero-product-strip" ref={heroProductStripRef} aria-label="Featured products">
            <div className="hero-product-track">
              {[0, 1].map((setIndex) => (
                <div className="hero-product-set" key={setIndex} aria-hidden={setIndex === 1 ? 'true' : undefined}>
                  {products.map((product) => (
                    <div className="hero-product" key={`${setIndex}-${product.id}`}>
                      <img src={`img/${product.image}`} alt={setIndex === 0 ? product.en : ''} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <section id="products">
          <div className="products-shell">
            <div className="section-heading">
              <span>Fresh & reliable</span>
              <h2>Our products</h2>
              <p>Choose quantities for the products you need, then send your order directly to us on WhatsApp.</p>
            </div>

            <div className="product-tabs">
              <div className="product-tab-list" role="tablist" aria-label="Product brands">
                {productCategories.map((category) => (
                  <button
                    className={`product-tab ${activeCategory === category.name ? 'active' : ''}`}
                    key={category.name}
                    type="button"
                    role="tab"
                    id={`category-tab-${category.name.replaceAll(' ', '-').toLowerCase()}`}
                    aria-selected={activeCategory === category.name}
                    onClick={() => setActiveCategory(category.name)}
                  >
                    <span>{category.name}</span>
                    <small>{category.products.length} items</small>
                  </button>
                ))}
              </div>

              {productCategories.map((category) => (
                activeCategory === category.name && (
                  <section
                    className="product-category"
                    key={category.name}
                    role="tabpanel"
                    aria-labelledby={`category-tab-${category.name.replaceAll(' ', '-').toLowerCase()}`}
                  >
                    <div className="category-heading">
                      <div>
                        <span>{category.description}</span>
                        <h3>{category.name} collection</h3>
                      </div>
                      <p>{category.products.length} {category.products.length === 1 ? 'product' : 'products'}</p>
                    </div>
                    <ul className="product-grid">
                      {category.products.map((p) => (
                        <li className="product-card" key={p.id}>
                          <img src={`img/${p.image}`} alt={p.en} />
                          <div className="product-content">
                            <h4>{p.en}</h4>
                            <div className="stepper">
                              <button onClick={() => change(p.id, -1)} aria-label={`Less ${p.en}`}>−</button>
                              <output>{qty[p.id] || 0} {p.unit}</output>
                              <button onClick={() => change(p.id, 1)} aria-label={`More ${p.en}`}>+</button>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>
                )
              ))}
            </div>

            <div className="order-panel">
              <div className="order-panel-top">
                <div className="order-panel-heading">
                  <span>Delivery details</span>
                  <h3>Your information</h3>
                  <p>Add your contact details so our team can confirm and process the order.</p>
                </div>
                <div className="order-progress" aria-label="Order progress">
                  <span className="active">1</span>
                  <i />
                  <span>2</span>
                </div>
              </div>
              <div className="order">
                <label className="order-field">
                  <span>Full name</span>
                  <input value={name} onChange={(e) => setName(e.target.value)} />
                </label>
                <label className="order-field">
                  <span>Mobile number</span>
                  <input
                    type="tel"
                    inputMode="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                  />
                </label>
                <label className="order-field address-field">
                  <span>Delivery address</span>
                  <textarea
                    rows="3"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </label>
                <div className="order-submit">
                  {chosen.length > 0 ? (
                    <>
                      <p>{chosen.length} {chosen.length === 1 ? 'product' : 'products'} selected</p>
                      <a className="order-submit-button" href={orderLink} target="_blank" rel="noreferrer">
                        Send order on WhatsApp
                        <span>→</span>
                      </a>
                    </>
                  ) : (
                    <p className="order-empty">Choose a product quantity to continue.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how">
          <div className="order-shell">
            <div className="section-heading">
              <span>Simple process</span>
              <h2>How to order</h2>
              <p>Place your order in three easy steps and our team will confirm availability and pricing.</p>
            </div>

            <div className="order-grid">
              <article className="order-card">
                <div className="order-step">01</div>
                <h3>Choose products</h3>
                <p>Select the products you need and set your required quantity.</p>
              </article>

              <article className="order-card">
                <div className="order-step">02</div>
                <h3>Send on WhatsApp</h3>
                <p>Add your details and send the automatically prepared order list.</p>
              </article>

              <article className="order-card">
                <div className="order-step">03</div>
                <h3>We confirm</h3>
                <p>Our team will reply with pricing, availability and delivery information.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="contact-shell">
            <div className="contact-intro">
              <span>Contact RR Agency</span>
              <h2>Let’s talk about your order</h2>
              <p>For retail purchases, wholesale supply or bulk enquiries, our team is ready to help with availability, pricing and delivery.</p>
              <div className="contact-intro-actions">
                <a href={`https://wa.me/${shop.whatsapp}`} target="_blank" rel="noreferrer">
                  WhatsApp us
                </a>
                <a href={`tel:+${shop.whatsapp}`}>Call now</a>
              </div>
            </div>

            <div className="contact-details">
              <div className="contact-detail">
                <div className="contact-detail-label">Phone</div>
                <div className="contact-links">
                  {shop.phones.map((n) => (
                    <a key={n} href={`tel:+91${n.replaceAll(' ', '')}`}>{n}</a>
                  ))}
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-label">Visit us</div>
                <address>{shop.address}</address>
                <a className="directions-link" href={mapLink} target="_blank" rel="noreferrer">
                  Open in Google Maps →
                </a>
              </div>

              <div className="contact-detail contact-detail-business">
                <div>
                  <div className="contact-detail-label">Proprietor</div>
                  <strong>{shop.owner}</strong>
                </div>
                <div>
                  <div className="contact-detail-label">GPay</div>
                  <strong>{shop.gpay}</strong>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <img src="logo-mark.svg" alt="RR Agency logo" />
        <p>{shop.address}</p>
        <p>© {new Date().getFullYear()} {shop.name}</p>
      </footer>
      <a className="float" href={inquiryLink} target="_blank" rel="noreferrer">WhatsApp us</a>
    </>
  )
}
