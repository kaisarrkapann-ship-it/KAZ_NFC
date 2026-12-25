const KAZ_NFC_CONFIG = {
  whatsappNumber: 'УКАЖИТЕ_НОМЕР',
  instagramUrl: 'https://instagram.com/yourprofile'
};

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const modal = document.getElementById('modalOrder');
  const modalClose = document.getElementById('modalClose');
  const orderForm = document.getElementById('orderForm');
  const orderStatus = document.getElementById('orderStatus');

  // Мобильное меню
  function closeMenu() {
    if (!mobileMenu || !hamburgerBtn) return;
    mobileMenu.classList.remove('active');
    mobileMenu.setAttribute('aria-hidden', 'true');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    hamburgerBtn.setAttribute('aria-label', 'Открыть меню');
    body.classList.remove('menu-open');
  }

  function toggleMenu() {
    if (!mobileMenu || !hamburgerBtn) return;
    const isOpen = mobileMenu.classList.toggle('active');
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    hamburgerBtn.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    body.classList.toggle('menu-open', isOpen);
  }

  hamburgerBtn?.addEventListener('click', toggleMenu);
  mobileMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Анимация появления секций
  const animatedSections = document.querySelectorAll('.fade-in-section');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    animatedSections.forEach(section => observer.observe(section));
  } else {
    animatedSections.forEach(section => section.classList.add('visible'));
  }

  // Плавная прокрутка
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const href = link.getAttribute('href');
      if (!href || href === '#') {
        event.preventDefault();
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        closeMenu();
      }
    });
  });

  // Модальное окно
  function openModal() {
    if (!modal) return;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    body.classList.add('modal-open');
    document.getElementById('orderName')?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    body.classList.remove('modal-open');
  }

  document.querySelectorAll('a[href="#orderNfc"]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      openModal();
    });
  });

  modalClose?.addEventListener('click', closeModal);

  modal?.addEventListener('click', event => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeMenu();
      closeModal();
    }
  });

  // Переводы
  const translations = {
    ru: {
      navAbout: 'О KAZ_NFC',
      navSolutions: 'Наши решения',
      navHow: 'Как это работает',
      navAdvantages: 'Преимущества',
      navAudience: 'Для кого',
      navDemo: 'Демонстрация',
      navContacts: 'Контакты',
      heroTitle: 'Ваш бизнес. На одно касание ближе',
      heroSubtitle: 'Современные цифровые NFC и QR решения для вашего заведения',
      heroButton: 'Посмотреть возможности',
      aboutTitle1: 'Что такое NFC?',
      aboutText1: 'NFC — это технология беспроводной передачи данных между устройствами на коротких расстояниях. Просто поднесите телефон к табличке — и мгновенно получите нужную информацию.',
      aboutTitle2: 'Как работает технология?',
      aboutText2: 'В NFC-табличку встроен чип. Гость прикладывает смартфон или сканирует QR-код — открывается цифровая страница вашего заведения без приложения и лишних действий.',
      aboutTitle3: 'Почему это удобно для бизнеса?',
      aboutText3: 'Технологии KAZ_NFC дают быстрый и стильный способ показать меню, контакты, соцсети, собрать отзывы — всё одним касанием для клиента.',
      solutionsTitle: 'Наши решения',
      solutionNfc: 'NFC-таблички',
      solutionQr: 'QR-коды',
      solutionMenu: 'Меню',
      solutionReviews: 'Отзывы',
      solutionContacts: 'Контакты',
      howTitle: 'Как это работает',
      step1: 'Клиент подносит телефон к NFC-табличке или сканирует QR-код',
      step2: 'На экране открывается цифровая страница',
      step3: 'Посетитель выбирает интересующий раздел (меню, соцсети, Wi-Fi, отзывы)',
      advantagesTitle: 'Преимущества',
      adv1: 'Удобство для посетителей',
      adv2: 'Современный имидж',
      adv3: 'Быстрый доступ к информации',
      adv4: 'Без скачивания приложений',
      adv5: 'Информация всегда актуальна',
      audienceTitle: 'Для кого?',
      audCafe: 'Кафе',
      audRestaurant: 'Рестораны',
      audCanteen: 'Столовые',
      audBarber: 'Барбершопы',
      audBeauty: 'Салоны красоты',
      audShop: 'Магазины',
      demoTitle: 'Демонстрация',
      demoMenu: 'Цифровое меню',
      demoReviews: 'Отзывы клиентов',
      openDemo: 'Открыть',
      contactsTitle: 'Связаться с нами',
      orderButton: 'Заказать NFC-табличку',
      modalTitle: 'Заявка на NFC-табличку',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Ваше имя',
      phoneLabel: 'Телефон для связи',
      phonePlaceholder: 'Телефон для связи',
      businessLabel: 'Название заведения',
      businessPlaceholder: 'Название заведения',
      sendRequest: 'Перейти в WhatsApp',
      rights: 'Все права защищены.'
    },
    kk: {
      navAbout: 'KAZ_NFC туралы',
      navSolutions: 'Шешімдеріміз',
      navHow: 'Қалай жұмыс істейді',
      navAdvantages: 'Артықшылықтар',
      navAudience: 'Кімдерге арналған',
      navDemo: 'Демонстрация',
      navContacts: 'Байланыс',
      heroTitle: 'Сіздің бизнесіңіз. Бір жанасым жақын',
      heroSubtitle: 'Сіздің мекемеңізге арналған заманауи NFC және QR шешімдері',
      heroButton: 'Мүмкіндіктерді көру',
      aboutTitle1: 'NFC дегеніміз не?',
      aboutText1: 'NFC — құрылғылар арасында қысқа қашықтықта деректерді сымсыз жеткізу технологиясы. Телефонды тақтайшаға жақындатсаңыз, қажетті ақпарат бірден ашылады.',
      aboutTitle2: 'Технология қалай жұмыс істейді?',
      aboutText2: 'NFC тақтайшасының ішінде арнайы чип бар. Қонақ смартфонын жақындатады немесе QR-кодты сканерлейді — мекеменің цифрлық парақшасы ашылады.',
      aboutTitle3: 'Бизнеске қандай пайдасы бар?',
      aboutText3: 'KAZ_NFC мәзірді, байланыс деректерін және әлеуметтік желілерді көрсетуге, пікір жинауға көмектеседі.',
      solutionsTitle: 'Шешімдеріміз',
      solutionNfc: 'NFC тақтайшалары',
      solutionQr: 'QR-кодтар',
      solutionMenu: 'Мәзір',
      solutionReviews: 'Пікірлер',
      solutionContacts: 'Байланыс',
      howTitle: 'Қалай жұмыс істейді',
      step1: 'Клиент телефонды NFC тақтайшасына жақындатады немесе QR-кодты сканерлейді',
      step2: 'Экранда цифрлық парақша ашылады',
      step3: 'Келуші қажетті бөлімді таңдайды (мәзір, әлеуметтік желілер, Wi-Fi, пікірлер)',
      advantagesTitle: 'Артықшылықтар',
      adv1: 'Келушілерге ыңғайлы',
      adv2: 'Заманауи имидж',
      adv3: 'Ақпаратқа жылдам қол жеткізу',
      adv4: 'Қосымша жүктеудің қажеті жоқ',
      adv5: 'Ақпарат әрдайым өзекті',
      audienceTitle: 'Кімдерге арналған?',
      audCafe: 'Кафелер',
      audRestaurant: 'Мейрамханалар',
      audCanteen: 'Асханалар',
      audBarber: 'Барбершоптар',
      audBeauty: 'Сұлулық салондары',
      audShop: 'Дүкендер',
      demoTitle: 'Демонстрация',
      demoMenu: 'Цифрлық мәзір',
      demoReviews: 'Клиенттердің пікірлері',
      openDemo: 'Ашу',
      contactsTitle: 'Бізбен байланысыңыз',
      orderButton: 'NFC тақтайшасына тапсырыс беру',
      modalTitle: 'NFC тақтайшасына өтінім',
      nameLabel: 'Атыңыз',
      namePlaceholder: 'Атыңыз',
      phoneLabel: 'Байланыс телефоны',
      phonePlaceholder: 'Байланыс телефоны',
      businessLabel: 'Мекеме атауы',
      businessPlaceholder: 'Мекеме атауы',
      sendRequest: 'WhatsApp-қа өту',
      rights: 'Барлық құқықтар қорғалған.'
    }
  };

  let currentLanguage = localStorage.getItem('kazNfcLanguage') || 'ru';

  function setLanguage(language) {
    if (!translations[language]) return;
    currentLanguage = language;
    document.documentElement.lang = language;

    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.dataset.i18n;
      if (translations[language][key]) {
        element.textContent = translations[language][key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
      const key = element.dataset.i18nPlaceholder;
      if (translations[language][key]) {
        element.placeholder = translations[language][key];
      }
    });

    const switcher = document.getElementById('langSwitcher');
    if (switcher) switcher.textContent = language === 'ru' ? 'Қазақша' : 'Русский';

    const ruButton = document.getElementById('langRu');
    const kkButton = document.getElementById('langKz');
    if (ruButton) ruButton.setAttribute('aria-pressed', String(language === 'ru'));
    if (kkButton) kkButton.setAttribute('aria-pressed', String(language === 'kk'));

    localStorage.setItem('kazNfcLanguage', language);
  }

  document.getElementById('langSwitcher')?.addEventListener('click', () => {
    setLanguage(currentLanguage === 'ru' ? 'kk' : 'ru');
  });
  document.getElementById('langRu')?.addEventListener('click', () => setLanguage('ru'));
  document.getElementById('langKz')?.addEventListener('click', () => setLanguage('kk'));
  setLanguage(currentLanguage);

  // Ссылки на социальные сети
  const whatsappContact = document.getElementById('whatsappContact');
  const instagramContact = document.getElementById('instagramContact');

  function getWhatsAppUrl() {
    const number = KAZ_NFC_CONFIG.whatsappNumber.replace(/\D/g, '');
    return /^\d{10,15}$/.test(number) ? `https://wa.me/${number}` : null;
  }

  whatsappContact?.addEventListener('click', event => {
    const url = getWhatsAppUrl();
    if (!url) {
      event.preventDefault();
      alert('Сначала укажите номер WhatsApp в настройках сайта.');
    } else {
      whatsappContact.href = url;
    }
  });

  instagramContact?.addEventListener('click', event => {
    const url = KAZ_NFC_CONFIG.instagramUrl;
    if (!url || url.includes('yourprofile')) {
      event.preventDefault();
      alert('Сначала укажите ссылку Instagram в настройках сайта.');
    } else {
      instagramContact.href = url;
    }
  });

  // Форма заказа
  orderForm?.addEventListener('submit', event => {
    event.preventDefault();

    const number = getWhatsAppUrl();
    if (!number) {
      orderStatus.textContent = 'Сначала укажите номер WhatsApp в настройках сайта.';
      orderStatus.classList.add('error');
      return;
    }

    const formData = new FormData(orderForm);
    const name = String(formData.get('name') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const business = String(formData.get('business') || '').trim();

    if (!name || !phone || !business) {
      orderStatus.textContent = 'Заполните все поля формы.';
      orderStatus.classList.add('error');
      return;
    }

    const message = [
      'Здравствуйте! Хочу заказать NFC-табличку.',
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      `Заведение: ${business}`
    ].join('\n');

    const url = `${number}?text=${encodeURIComponent(message)}`;
    const opened = window.open(url, '_blank', 'noopener,noreferrer');

    if (opened) {
      orderStatus.classList.remove('error');
      orderStatus.textContent = 'WhatsApp открыт. Нажмите «Отправить» в WhatsApp, чтобы отправить заявку.';
    } else {
      orderStatus.classList.add('error');
      orderStatus.textContent = 'Не удалось открыть WhatsApp. Проверьте настройки браузера.';
    }
  });

  // Текущий год
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Ошибки изображений
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => {
      img.classList.add('image-error');
      if (img.dataset.fallbackAlt) img.alt = img.dataset.fallbackAlt;
    });
  });

  console.log('KAZ_NFC: сайт загружен.');
});
