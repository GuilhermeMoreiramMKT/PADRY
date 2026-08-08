import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDownRight,
  ArrowRight,
  ChevronDown,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from 'lucide-react'
import './styles.css'

const products = [
  {
    id: 1,
    name: 'Camiseta Essencial',
    category: 'Essenciais',
    price: 189,
    image: '/assets/editorial-padry.png',
    position: '50% 44%',
    badge: 'LANÇAMENTO',
  },
  {
    id: 2,
    name: 'Overshirt Movimento',
    category: 'Camadas',
    price: 349,
    image: '/assets/hero-padry.png',
    position: '73% 46%',
    badge: 'EM BREVE',
  },
  {
    id: 3,
    name: 'Calça Performance',
    category: 'Performance',
    price: 389,
    image: '/assets/editorial-padry.png',
    position: '49% 84%',
    badge: 'EM BREVE',
  },
]

const money = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)

function Brand({ compact = false }) {
  return (
    <a href="#inicio" className={`brand ${compact ? 'brand--compact' : ''}`} aria-label="PADRY, início">
      {compact ? 'Pᵞ' : 'PADRY'}
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(products[0])
  const [size, setSize] = useState('M')
  const [cart, setCart] = useState([])
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.14 }
    )
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen || searchOpen || cartOpen)
    return () => document.body.classList.remove('no-scroll')
  }, [menuOpen, searchOpen, cartOpen])

  const filteredProducts = useMemo(
    () => products.filter((product) => product.name.toLowerCase().includes(search.toLowerCase())),
    [search]
  )

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)

  const addToCart = () => {
    setCart((current) => {
      const existing = current.find((item) => item.id === selected.id && item.size === size)
      if (existing) {
        return current.map((item) =>
          item.id === selected.id && item.size === size ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...current, { ...selected, size, quantity: 1 }]
    })
    setCartOpen(true)
  }

  const changeQuantity = (id, itemSize, amount) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id && item.size === itemSize
            ? { ...item, quantity: Math.max(0, item.quantity + amount) }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const submitLead = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setNotice(`${data.get('email')} entrou para a lista.`)
    event.currentTarget.reset()
  }

  return (
    <main>
      <header className="site-header">
        <Brand />
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#colecao">Coleção</a>
          <a href="#tecnologia">Tecnologia</a>
          <a href="#manifesto">Manifesto</a>
          <a href="#editorial">Editorial</a>
        </nav>
        <div className="header-actions">
          <button aria-label="Buscar" onClick={() => setSearchOpen(true)}><Search size={19} /></button>
          <button aria-label="Minha conta"><UserRound size={19} /></button>
          <button className="cart-trigger" aria-label="Abrir sacola" onClick={() => setCartOpen(true)}>
            <ShoppingBag size={19} />
            <span>{cart.reduce((total, item) => total + item.quantity, 0)}</span>
          </button>
          <button className="menu-trigger" aria-label="Abrir menu" onClick={() => setMenuOpen(true)}><Menu size={21} /></button>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-media" aria-hidden="true" />
        <div className="hero-noise" aria-hidden="true" />
        <div className="hero-copy">
          <span className="eyebrow">ROUPA TÉCNICA MASCULINA</span>
          <h1>Feita para<br />o que importa.</h1>
          <p>Conforto que acompanha uma rotina em movimento. Presença para atravessar o dia com propósito.</p>
          <a href="#colecao" className="text-link">EXPLORAR COLEÇÃO <ArrowRight size={17} /></a>
        </div>
        <div className="hero-mark" aria-hidden="true">Pᵞ</div>
        <a className="scroll-cue" href="#manifesto" aria-label="Continuar para o manifesto">
          <span>DESCUBRA</span><ArrowDownRight size={22} />
        </a>
      </section>

      <section className="manifesto" id="manifesto">
        <div className="manifesto-line" aria-hidden="true" />
        <p className="section-index" data-reveal>01 / PROPÓSITO</p>
        <div className="manifesto-grid">
          <h2 data-reveal>O dia exige.<br /><em>Você responde.</em></h2>
          <div data-reveal>
            <p>Não fazemos roupa para um único momento. Criamos peças que acompanham decisões, deslocamentos e mudanças de ritmo sem pedir que você pare.</p>
            <a href="#editorial" className="underlined">Conheça a PADRY</a>
          </div>
        </div>
        <div className="values" data-reveal aria-label="Princípios da marca">
          <span>VERSATILIDADE</span><i /><span>CONFORTO</span><i /><span>RESILIÊNCIA</span><i /><span>DISCIPLINA</span>
        </div>
      </section>

      <section className="collection" id="colecao">
        <div className="collection-intro" data-reveal>
          <p className="section-index">02 / COLEÇÃO INICIAL</p>
          <h2>Essenciais.<br />Sem excessos.</h2>
          <p>Uma primeira leitura da coleção PADRY. Produtos e valores são provisórios até a definição do portfólio oficial.</p>
        </div>
        <div className="product-stage">
          <div className="product-media" data-reveal>
            <img src={selected.image} style={{ objectPosition: selected.position }} alt={`Imagem conceitual de ${selected.name}`} />
            <span>IMAGEM CONCEITUAL</span>
          </div>
          <div className="product-config" data-reveal>
            <span className="product-badge">{selected.badge}</span>
            <p className="product-category">{selected.category}</p>
            <h3>{selected.name}</h3>
            <p className="price">{money(selected.price)} <small>ou 6x sem juros</small></p>
            <div className="size-head"><span>Tamanho</span><button>Guia de medidas</button></div>
            <div className="sizes">
              {['P', 'M', 'G', 'GG'].map((option) => (
                <button key={option} className={size === option ? 'active' : ''} onClick={() => setSize(option)}>{option}</button>
              ))}
            </div>
            <button className="primary-button" onClick={addToCart}>ADICIONAR À SACOLA <ArrowRight size={18} /></button>
            <div className="product-benefits">
              <p><span>01</span> Toque leve e estrutura firme</p>
              <p><span>02</span> Pensada para diferentes ritmos</p>
              <p><span>03</span> Secagem rápida e cuidado simples</p>
            </div>
          </div>
        </div>
        <div className="product-tabs" aria-label="Selecionar produto">
          {products.map((product, index) => (
            <button key={product.id} className={selected.id === product.id ? 'active' : ''} onClick={() => setSelected(product)}>
              <span>0{index + 1}</span>{product.name}
            </button>
          ))}
        </div>
      </section>

      <section className="technology" id="tecnologia">
        <div className="fabric-panel" data-reveal>
          <img src="/assets/tecido-padry.png" alt="Detalhe conceitual de tecido técnico preto com gotas de água" />
          <span className="fabric-label label-one">RESPIRABILIDADE <i /></span>
          <span className="fabric-label label-two">SECAGEM RÁPIDA <i /></span>
          <span className="fabric-label label-three">MOVIMENTO <i /></span>
        </div>
        <div className="tech-copy" data-reveal>
          <p className="section-index">03 / TECNOLOGIA</p>
          <h2>O desempenho está<br /><em>nos detalhes.</em></h2>
          <p>A tecnologia precisa trabalhar silenciosamente. Menos preocupação com a peça. Mais atenção ao que precisa ser feito.</p>
          <button className="outline-button">CONHECER A TECNOLOGIA <ArrowRight size={18} /></button>
        </div>
      </section>

      <section className="editorial" id="editorial">
        <div className="editorial-copy" data-reveal>
          <p className="section-index">04 / EDITORIAL</p>
          <p className="quote">“Não é sobre parecer pronto. É sobre estar pronto.”</p>
          <h2>Da primeira decisão<br />ao último compromisso.</h2>
          <a href="#lista" className="text-link dark-link">LER O MANIFESTO <ArrowRight size={17} /></a>
        </div>
        <div className="editorial-image" data-reveal>
          <img src="/assets/editorial-padry.png" alt="Homem em roupa preta sentado em ambiente urbano contemporâneo" />
        </div>
      </section>

      <section className="lead-section" id="lista">
        <Brand compact />
        <div data-reveal>
          <p className="section-index">ACESSO ANTECIPADO</p>
          <h2>Entre antes.<br /><em>Vista primeiro.</em></h2>
          <p>Receba novidades sobre a coleção inicial e seja avisado quando a PADRY estiver pronta para o seu dia.</p>
          <form onSubmit={submitLead}>
            <label className="sr-only" htmlFor="lead-email">Seu melhor e-mail</label>
            <input id="lead-email" name="email" type="email" required placeholder="SEU MELHOR E-MAIL" />
            <button aria-label="Entrar na lista"><ArrowRight /></button>
          </form>
          {notice && <p className="form-notice" role="status">{notice}</p>}
        </div>
      </section>

      <footer>
        <Brand />
        <div><a href="#colecao">Coleção</a><a href="#tecnologia">Tecnologia</a><a href="#manifesto">Sobre</a></div>
        <div><a href="#lista">Fale com a equipe</a><a href="#lista">Ajuda e suporte</a><a href="#lista">Dúvidas frequentes</a></div>
        <p>© 2026 PADRY.<br />Protótipo conceitual.</p>
      </footer>

      <div className={`overlay ${menuOpen || searchOpen || cartOpen ? 'active' : ''}`} onClick={() => { setMenuOpen(false); setSearchOpen(false); setCartOpen(false) }} />

      <aside className={`drawer menu-drawer ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <button className="drawer-close" onClick={() => setMenuOpen(false)} aria-label="Fechar menu"><X /></button>
        <p className="drawer-label">NAVEGAÇÃO</p>
        {['Coleção', 'Tecnologia', 'Manifesto', 'Editorial'].map((item, index) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{item}</a>
        ))}
      </aside>

      <aside className={`drawer search-drawer ${searchOpen ? 'open' : ''}`} aria-hidden={!searchOpen}>
        <button className="drawer-close" onClick={() => setSearchOpen(false)} aria-label="Fechar busca"><X /></button>
        <p className="drawer-label">BUSCAR NA PADRY</p>
        <div className="search-field"><Search /><input autoFocus={searchOpen} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="O que você procura?" /></div>
        <div className="search-results">
          {filteredProducts.map((product) => (
            <button key={product.id} onClick={() => { setSelected(product); setSearchOpen(false); document.querySelector('#colecao').scrollIntoView() }}>
              <img src={product.image} style={{ objectPosition: product.position }} alt="" />
              <span>{product.name}<small>{money(product.price)}</small></span>
              <ArrowRight size={18} />
            </button>
          ))}
          {!filteredProducts.length && <p>Nenhuma peça encontrada.</p>}
        </div>
      </aside>

      <aside className={`drawer cart-drawer ${cartOpen ? 'open' : ''}`} aria-hidden={!cartOpen}>
        <button className="drawer-close" onClick={() => setCartOpen(false)} aria-label="Fechar sacola"><X /></button>
        <p className="drawer-label">SUA SACOLA / {cart.reduce((total, item) => total + item.quantity, 0)}</p>
        <div className="cart-items">
          {!cart.length && <div className="empty-cart"><ShoppingBag /><h3>Sua sacola está vazia.</h3><button onClick={() => { setCartOpen(false); document.querySelector('#colecao').scrollIntoView() }}>Explorar coleção</button></div>}
          {cart.map((item) => (
            <article key={`${item.id}-${item.size}`} className="cart-item">
              <img src={item.image} style={{ objectPosition: item.position }} alt="" />
              <div><h3>{item.name}</h3><p>Tamanho {item.size}</p><strong>{money(item.price)}</strong>
                <div className="quantity"><button onClick={() => changeQuantity(item.id, item.size, -1)}><Minus size={14} /></button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, item.size, 1)}><Plus size={14} /></button></div>
              </div>
            </article>
          ))}
        </div>
        {!!cart.length && <div className="cart-total"><div><span>SUBTOTAL</span><strong>{money(subtotal)}</strong></div><p>Frete e descontos calculados no checkout.</p><button>CONTINUAR PARA O CHECKOUT <ArrowRight size={18} /></button></div>}
      </aside>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
