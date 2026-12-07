
import { NavLink, Routes, Route } from "react-router-dom";
import "./App.css";

const navigation = [
  { title: "Home", path: "/" },
  { title: "Каталог", path: "/catalog" },
  { title: "Сервисы", path: "/services" },
  { title: "Цены", path: "/prices" },
  { title: "FAQ", path: "/faq" },
  { title: "Контакты", path: "/contacts" },
];

function Header() {
  return (
    <header className="header">
      <NavLink to="/" className="logo">
        NOVA
      </NavLink>

      <nav className="navigation">
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
          >
            {item.title}
          </NavLink>
        ))}
      </nav>

      <a className="contact-button" href="mailto:hello@nova.ru">
        Связаться
      </a>
    </header>
  );
}

function Home() {
  return (
    <>
      <main className="hero">
        <section className="hero-content">
          <div className="eyebrow">ЦИФРОВАЯ СРЕДА</div>

          <h1>
            Откройте свой
            <br />
            следующий маршрут
          </h1>

          <p className="hero-description">
            Исследуйте возможности, находите вдохновение и
            <br className="desktop-break" />
            выбирайте то, что подходит именно вам.
          </p>

          <a href="#features" className="primary-button">
            Узнать больше
          </a>
        </section>

        <section className="visual-card">
          <div className="circle circle-green"></div>
          <div className="circle circle-blue"></div>

          <div className="visual-caption">
            ФОРМА • ЦВЕТ • СМЫСЛ
          </div>
        </section>
      </main>

      <section className="features" id="features">
        <div className="feature-card">
          <span>01</span>
          <strong>Идея</strong>
        </div>

        <div className="feature-card">
          <span>02</span>
          <strong>Подход</strong>
        </div>

        <div className="feature-card">
          <span>03</span>
          <strong>Результат</strong>
        </div>
      </section>
    </>
  );
}

const pageTitles: Record<string, string> = {
  "/catalog": "Каталог",
  "/services": "Сервисы",
  "/prices": "Цены",
  "/faq": "FAQ",
  "/contacts": "Контакты",
};

function PlaceholderPage({ title }: { title: string }) {
  return (
    <main className="placeholder-page">
      <div className="eyebrow">ЦИФРОВАЯ СРЕДА</div>
      <h1>{title}</h1>
      <p>Раздел находится в разработке.</p>
      <NavLink to="/" className="primary-button">
        На главную
      </NavLink>
    </main>
  );
}

function App() {
  return (
    <div className="app">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        {Object.entries(pageTitles).map(([path, title]) => (
          <Route
            key={path}
            path={path}
            element={<PlaceholderPage title={title} />}
          />
        ))}
      </Routes>

      <footer className="footer">
        ВАРИАНТ 06 / 30
      </footer>
    </div>
  );
}

export default App;
