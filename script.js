
/* KAZ_NFC — основной стиль */
:root {
  --bg-black: #080808;
  --gold: #D6AD60;
  --gold-light: #FFD387;
  --white: #fff;
  --grey: #888;
  --grey-dark: #222;
  --gold-gradient: linear-gradient(92deg,#D6AD60,#FFD387 60%,#D6AD60);
  --header-height: 70px;
}

* { box-sizing: border-box; }
html {
  margin: 0;
  padding: 0;
  scroll-behavior: smooth;
  scroll-padding-top: calc(var(--header-height) + 16px);
}
body {
  margin: 0;
  padding: 0;
  font-family: 'Montserrat', 'Arial', sans-serif;
  background: var(--bg-black);
  color: var(--white);
  -webkit-tap-highlight-color: transparent;
  overflow-x: clip;
}
body.menu-open, body.modal-open { overflow: hidden; }
img { max-width: 100%; }
button, input { font: inherit; }
button, a { -webkit-tap-highlight-color: transparent; }
.container { width: min(1200px, 100%); margin: 0 auto; padding: 0 24px; }

header {
  background: rgba(15,15,15,.94);
  border-bottom: 1px solid rgba(214,173,96,.18);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(12px);
}
.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: var(--header-height);
  gap: 20px;
}
.logo-link { display: inline-flex; align-items: center; flex: 0 0 auto; }
.logo { height: 46px; width: auto; display: block; }
.desktop-menu { display: flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 12px; }
.desktop-menu a {
  color: var(--white);
  text-decoration: none;
  margin: 0 5px;
  font-size: .82rem;
  font-weight: 500;
  transition: color .2s;
  position: relative;
}
.desktop-menu a:hover, .desktop-menu a:focus-visible, .desktop-menu .lang-btn:hover { color: var(--gold); }
.desktop-menu a::after {
  content: "";
  position: absolute;
  left: 0; bottom: -6px;
  width: 0; height: 1px;
  background: var(--gold);
  transition: width .2s ease;
}
.desktop-menu a:hover::after, .desktop-menu a:focus-visible::after { width: 100%; }
.desktop-menu .lang-btn {
  background: none; border: 1px solid rgba(214,173,96,.5);
  border-radius: 20px; color: var(--white);
  font-size: .82rem; padding: 9px 13px; cursor: pointer;
}
.language-controls { display: inline-flex; }

.hamburger {
  display: none; flex-direction: column; justify-content: center;
  width: 42px; height: 42px; gap: 6px;
  border: 1px solid rgba(214,173,96,.35); border-radius: 10px;
  background: rgba(20,20,20,.8); cursor: pointer; padding: 9px;
}
.hamburger span {
  display: block; width: 100%; height: 2px;
  background: var(--gold); border-radius: 2px;
  transition: transform .25s, opacity .2s;
}
.hamburger[aria-expanded="true"] span:nth-child(1) { transform: translateY(8px) rotate(45deg); }
.hamburger[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
.hamburger[aria-expanded="true"] span:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }

.mobile-menu {
  display: flex; visibility: hidden; opacity: 0; pointer-events: none;
  position: fixed; inset: 0; z-index: 999;
  background: rgba(8,8,8,.985);
  flex-direction: column; justify-content: center; align-items: center;
  padding: 80px 24px 30px;
  transition: opacity .25s ease, visibility .25s ease;
  overflow-y: auto;
}
.mobile-menu.active { visibility: visible; opacity: 1; pointer-events: auto; }
.mobile-menu ul { list-style: none; padding: 0; margin: 0; text-align: center; width: 100%; }
.mobile-menu li { margin: 17px 0; }
.mobile-menu a, .lang-switch button {
  color: var(--white); font-size: clamp(1rem, 3.8vw, 1.3rem);
  text-decoration: none; background: none; border: none; cursor: pointer;
}
.mobile-menu a:hover, .mobile-menu a:focus-visible, .lang-switch button:hover { color: var(--gold); }
.mobile-menu .lang-switch { margin-top: 30px; display: flex; justify-content: center; gap: 20px; }

.hero {
  background: var(--bg-black); min-height: min(850px, 92vh);
  display: flex; align-items: center; position: relative; overflow: hidden;
}
.hero::before {
  content: ""; position: absolute; width: 520px; height: 520px;
  right: -170px; top: 8%; border-radius: 50%;
  background: radial-gradient(circle, rgba(214,173,96,.12), transparent 68%);
  pointer-events: none;
}
.hero-container { display: flex; justify-content: space-between; align-items: center; gap: 50px; flex-wrap: wrap; position: relative; }
.hero-text { flex: 1 1 420px; max-width: 570px; z-index: 2; padding: 55px 0; }
.hero-logo { width: 94px; height: auto; margin-bottom: 24px; }
.hero h1 { font-size: clamp(2.1rem, 4.4vw, 3.4rem); font-weight: 800; color: var(--gold); line-height: 1.12; margin: 0 0 18px; letter-spacing: .01em; }
.subtitle { font-size: clamp(1rem, 1.7vw, 1.25rem); line-height: 1.65; color: #ddd; margin: 0 0 32px; }
.btn {
  display: inline-flex; justify-content: center; align-items: center;
  padding: 14px 30px; font-size: 1rem; border: none; border-radius: 37px;
  font-weight: 600; color: var(--white); cursor: pointer;
  background: #232323; box-shadow: 0 3px 20px rgba(214,173,96,.13);
  transition: transform .2s, box-shadow .2s, filter .2s;
  text-decoration: none; text-align: center;
}
.btn:hover { transform: translateY(-2px); box-shadow: 0 7px 25px rgba(214,173,96,.22); }
.btn:active { transform: translateY(0); filter: brightness(.92); }
.gold-gradient { background: var(--gold-gradient); color: var(--bg-black) !important; text-shadow: 0 1px 10px #0002; border: 1px solid var(--gold); }
.hero-visual { flex: 1 1 350px; display: flex; justify-content: center; align-items: center; min-width: 0; }
.nfc-mockup { max-width: 390px; width: min(100%, 390px); box-shadow: 0 10px 50px rgba(214,173,96,.18); border-radius: 24px; border: 2px solid var(--gold); background: rgba(38,28,10,.15); }

section { padding: 78px 0 52px; border-bottom: 1px solid #222; scroll-margin-top: calc(var(--header-height) + 12px); }
h2 { font-size: clamp(1.65rem, 3vw, 2.15rem); margin: 0 0 34px; color: var(--gold); font-weight: 700; letter-spacing: .01em; }
h3, h4 { color: var(--gold-light); }
p { line-height: 1.75; }

.about-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 26px; }
.about-grid > article {
  min-width: 0; background: rgba(30,25,16,.18);
  border: 1px solid var(--gold); border-radius: 15px;
  padding: 30px 22px; box-shadow: 0 5px 22px rgba(214,173,96,.05);
}
.about-grid h2 { font-size: 1.25rem; margin: 0 0 13px; color: var(--gold-light); }
.about-grid p { margin: 0; color: #ddd; }

.solutions .solution-cards { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 20px; }
.solution-card {
  min-width: 0; background: rgba(38,30,20,.2); padding: 28px 13px;
  border-radius: 15px; text-align: center;
  box-shadow: 0 2px 12px rgba(214,173,96,.07);
  border: 1px solid rgba(214,173,96,.24);
  transition: transform .2s, box-shadow .2s, border-color .2s;
}
.solution-card:hover { transform: translateY(-4px); border-color: var(--gold); box-shadow: 0 8px 24px rgba(214,173,96,.14); }
.solution-icon { display: inline-block; width: 36px; height: 36px; border-radius: 50%; margin-bottom: 13px; background: var(--gold-gradient); box-shadow: 0 1px 10px rgba(214,173,96,.12); }
.solution-card h3 { color: var(--gold-light); font-size: 1rem; margin: 0; overflow-wrap: anywhere; }

.steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
.step { background: rgba(30,25,16,.17); border-radius: 15px; padding: 28px 20px 20px; border: 1px solid var(--gold); min-width: 0; }
.step-number { width: 39px; height: 39px; display: flex; align-items: center; justify-content: center; border-radius: 50%; font-size: 1.2rem; background: var(--bg-black); color: var(--gold); font-weight: 700; border: 2px solid var(--gold); margin-bottom: 14px; box-shadow: 0 1px 7px rgba(214,173,96,.16); }
.step p { margin: 0; }

.adv-list { display: flex; gap: 22px; flex-wrap: wrap; justify-content: center; }
.adv-item { padding: 16px 26px; border-radius: 35px; min-width: 180px; font-weight: 500; font-size: 1rem; background: rgba(38,30,20,.2); box-shadow: 0 1px 7px rgba(214,173,96,.06); text-align: center; }
.gold-border { border: 1.2px solid var(--gold); }
.audience-list { display: flex; gap: 18px; flex-wrap: wrap; justify-content: center; }
.aud-item { padding: 15px 30px; border-radius: 30px; min-width: 130px; font-size: 1rem; font-weight: 600; background: var(--gold-gradient); color: #111; border: 1.5px solid var(--gold); text-align: center; box-shadow: 0 1px 7px rgba(214,173,96,.08); }

.demo-cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 25px; }
.demo-card { min-width: 0; background: rgba(38,30,20,.18); border-radius: 18px; padding: 0 0 18px; border: 1px solid var(--gold); box-shadow: 0 5px 20px rgba(214,173,96,.09); text-align: center; overflow: hidden; transition: transform .2s, box-shadow .2s; }
.demo-card:hover { transform: translateY(-4px); box-shadow: 0 9px 25px rgba(214,173,96,.16); }
.demo-card img { display: block; width: 100%; height: 190px; object-fit: cover; background: #17130d; }
.demo-info { padding: 15px 12px 0; }
.demo-info h4 { margin: 0 0 12px; }
.demo-btn { margin-top: 2px; font-size: .95rem; padding: 9px 23px; }

.contacts-list { display: flex; flex-wrap: wrap; gap: 18px; justify-content: center; }
.contacts-btn { min-width: 175px; font-size: 1.05rem; }
.order-btn { border: 1.2px solid var(--gold); }
.whatsapp-btn { background: linear-gradient(90deg,#25d366 30%,#b7f5ce 100%); color: #080808 !important; }
.instagram-btn { background: linear-gradient(90deg,#833ab4 20%,#fd1d1d 80%,#fcb045 100%); color: #fff !important; }

.modal {
  display: flex; visibility: hidden; opacity: 0; pointer-events: none;
  position: fixed; z-index: 1100; inset: 0;
  background: rgba(15,14,13,.97); justify-content: center; align-items: center;
  padding: 20px; transition: opacity .2s, visibility .2s;
}
.modal.active { visibility: visible; opacity: 1; pointer-events: auto; }
.modal-content {
  background: var(--bg-black); border-radius: 20px; padding: 42px 28px 30px;
  border: 1.3px solid var(--gold); max-width: 420px; width: 100%;
  max-height: min(90vh, 700px); overflow-y: auto; position: relative;
  box-shadow: 0 12px 44px rgba(214,173,96,.17); color: var(--white); text-align: center;
}
.modal-content h3 { margin: 0 0 20px; }
.modal-close { position: absolute; top: 10px; right: 17px; color: var(--gold-light); font-size: 2rem; line-height: 1; cursor: pointer; border: 0; background: none; }
#orderForm input {
  width: 100%; margin: 10px auto 14px; padding: 13px 14px;
  border-radius: 10px; border: 1px solid var(--grey);
  background: rgba(38,30,20,.35); color: var(--white); font-size: 1rem; display: block;
}
#orderForm input::placeholder { color: #aaa; }
#orderForm input:focus { outline: 2px solid var(--gold-light); outline-offset: 1px; }
#orderForm button { width: 100%; margin-top: 9px; }
.order-status { min-height: 1.5em; color: var(--gold-light); font-size: .92rem; margin: 14px 0 0; }
.order-status.error { color: #ff9b9b; }

footer { background: rgba(20,20,20,.96); border-top: 1px solid var(--gold); text-align: center; color: #999; font-size: .95rem; padding: 19px 0; }

.fade-in-section { opacity: 0; transform: translateY(34px); transition: opacity .75s ease, transform .75s cubic-bezier(.23,1.03,.9,.82); }
.fade-in-section.visible { opacity: 1; transform: none; }
.gold-gradient-bg { background: var(--gold-gradient); color: #151008; }
.gold-gradient-border { border: 2px solid var(--gold); background: var(--bg-black); color: var(--gold); }

.visually-hidden { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
:focus-visible { outline: 2px solid var(--gold-light); outline-offset: 4px; }
img.image-error { object-fit: contain; padding: 18px; opacity: .75; }

::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: #1a1a1a; }
::-webkit-scrollbar-thumb { background: #b88b43; border-radius: 4px; }

@media (max-width: 1100px) {
  .container { padding-left: 5vw; padding-right: 5vw; }
  .desktop-menu { gap: 7px; }
  .desktop-menu a { font-size: .76rem; margin: 0 2px; }
  .solutions .solution-cards { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 900px) {
  :root { --header-height: 62px; }
  .desktop-menu { display: none; }
  .hamburger { display: flex; }
  .hero { min-height: auto; }
  .hero-container { flex-direction: column-reverse; text-align: center; gap: 12px; }
  .hero-text { padding: 20px 0 60px; }
  .hero-visual { width: 100%; margin-top: 38px; }
  .hero-logo { width: 82px; }
  .about-grid { grid-template-columns: 1fr; gap: 18px; }
  .steps { grid-template-columns: 1fr; }
  .demo-cards { grid-template-columns: minmax(0, 420px); justify-content: center; }
}
@media (max-width: 600px) {
  .container { padding-left: 18px; padding-right: 18px; }
  .header-container { min-height: 58px; }
  .logo { height: 38px; }
  section { padding: 62px 0 40px; }
  .hero h1 { font-size: clamp(1.9rem, 9vw, 2.6rem); }
  .subtitle { font-size: 1rem; }
  .btn { padding: 12px 22px; font-size: .95rem; }
  .solutions .solution-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px; }
  .solution-card { padding: 23px 9px; }
  .adv-list { gap: 12px; }
  .adv-item { width: 100%; }
  .audience-list { gap: 10px; }
  .aud-item { flex: 1 1 40%; min-width: 0; padding: 13px 12px; }
  .contacts-list { flex-direction: column; align-items: stretch; }
  .contacts-btn { width: 100%; }
  .modal-content { padding: 42px 20px 24px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  .fade-in-section { opacity: 1; transform: none; }
}
