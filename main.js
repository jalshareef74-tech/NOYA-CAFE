/* =========================
   MENU DATA
========================= */

const menuData = {
    Drinks: {
        label: 'DRINKS',

        groups: [
            {
                title: 'Hot',

                products: [
                    ['Espresso', 80],
                    ['Double Espresso', 100],
                    ['Tea', 100],
                    ['Americano', 200, 250],
                    ['Cappuccino', 150],
                    ['Nescafe', 150],
                    ['Latte', 250, 300],
                    ['Spanish Latte', 300, 350],
                    ['Flavored Latte', 300, 350],
                    ['Hot Chocolate', 350, 400],
                    ['Mocha', 350, 400],
                    ['White Mocha', 350, 400],
                    ['Caramel Macchiato', 350, 400],
                    ['Matcha', 400, 450]
                ]
            },

            {
                title: 'Cold Coffee',

                products: [
                    ['Iced Americano', 250, 300],
                    ['Latte', 300, 350],
                    ['Flavored Latte', 350, 400],
                    ['Mocha', 400, 450],
                    ['White Mocha', 400, 450],
                    ['Caramel', 400, 450],
                    ['Salted Caramel', 400, 450],
                    ['Vanille', 400, 450],
                    ['Toffee Nut', 400, 450],
                    ['Pistachio', 450, 500],
                    ['Matcha', 500, 550],
                    ['Flavored Matcha', 550, 600],
                    ['Secret Sip', 550, 600]
                ]
            },

            {
                title: 'Shakes',

                products: [
                    ['Strawberry', 350, 400],
                    ['Mango', 350, 400],
                    ['Strawberry-Mango', 400, 450],
                    ['Chocolate', 350, 400],
                    ['Oreo', 350, 400],
                    ['Lotus', 350, 400],
                    ['Pistachio', 400, 450]
                ]
            },

            {
                title: 'Fresh & Fruity',

                products: [
                    ['Strawberry', 300, 350],
                    ['Mango', 300, 350],
                    ['Strawberry-Mango', 400, 450],
                    ['Minted Lemonade', 300, 350],
                    ['Flevy Energy', null, 300],
                    ['Mojito', null, 300],
                    ['Ice Tea Peach', 300, 350],
                    ['Ice Tea Mango', 300, 350]
                ]
            }
        ]
    },

    Bites: {
        label: 'BITES',

        groups: [
            {
                title: 'Crepes',

                products: [
                    ['Classic', 400],
                    ['Fettuccini', 400],
                    ['Fruity', 500],
                    ['Dark Chocolate', 400],
                    ['White Chocolate', 450],
                    ['Lotus', 450],
                    ['Oreo', 450],
                    ['Kinder', 450],
                    ['Pistachio', 500],
                    ['Dubai', 600],
                    ['White + Lotus', 500],
                    ['Secret Bite', 600],
                    ['Plain your Crepe', null]
                ]
            },

            {
                title: 'Cups',

                products: [
                    ['Brownies cup', 350, null, 'Brownies, Chocolate, White Chocolate, whipped Cream'],
                    ['Dubai Cup', 450, null, 'Strawberry, Chocolate, Pistachio kataifi'],
                    ['Secret Cup', 400, null, 'Layers of delicious mystery'],
                    ['cup 2ini', 900, null, 'Choose your drink + pick your sweet']
                ]
            },

            {
                title: 'Pancakes',

                products: [
                    ['16pcs Mini Pancakes', 400],
                    ['28pcs Mini Pancakes', 600],
                    ['16pc Mixed Mini', 450],
                    ['28pcs Mixed Mini Pancakes', 650]
                ]
            },

            {
                title: 'Shisha',

                products: [
                    ['Teffahten', 500],
                    ['Hamod & Naanaa', 500],
                    ['Enab', 500]
                ]
            }
        ]
    }
};


/* =========================
   SELECTORS
========================= */

const $ = selector => document.querySelector(selector);

const menuTabs = $('#menuTabs');
const productGrid = $('#productGrid');

let activeCategory = 'Drinks';


/* =========================
   MENU TABS
========================= */

function renderTabs() {
    menuTabs.innerHTML = Object.keys(menuData).map(category => `
        <button
            type="button"
            class="menu-tab ${category === activeCategory ? 'active' : ''}"
            data-category="${category}"
            role="tab"
            aria-selected="${category === activeCategory}"
            tabindex="${category === activeCategory ? '0' : '-1'}">
            ${category}
        </button>
    `).join('');
}


/* =========================
   PRICE FORMAT
========================= */

function money(value) {
    return Number(value).toLocaleString('en-US');
}


/* =========================
   RENDER MENU
========================= */

function renderMenu() {
    renderTabs();

    const section = menuData[activeCategory];

    $('#menuCategoryLabel').textContent = section.label;

    productGrid.innerHTML = section.groups.map(group => `
        <div class="menu-group">

            <div class="group-title">${group.title}</div>

            ${group.products.map(product => {

                const [name, medium, large, note] = product;

                const hasSizes = large !== undefined;

                const prices = [];

                if (medium !== null && medium !== undefined) {
                    prices.push(`
                        <span class="price-option">
                            <small>${hasSizes ? 'M' : ''}</small>
                            <strong>${money(medium)}</strong>
                        </span>
                    `);
                }

                if (large !== null && large !== undefined) {
                    prices.push(`
                        <span class="price-option">
                            <small>L</small>
                            <strong>${money(large)}</strong>
                        </span>
                    `);
                }

                return `
                    <article class="product-card">

                        <div class="product-info">
                            <div class="product-name">${name}</div>

                            ${note ? `
                                <div class="product-note">${note}</div>
                            ` : ''}
                        </div>

                        <div class="product-prices">
                            ${prices.join('')}

                            ${prices.length === 0 ? `
                                <span class="product-note">Ask us</span>
                            ` : ''}
                        </div>

                    </article>
                `;

            }).join('')}

        </div>
    `).join('');

    observeProducts();
}


/* =========================
   CHANGE CATEGORY
========================= */

menuTabs.addEventListener('click', event => {

    const button = event.target.closest('[data-category]');

    if (!button) return;

    activeCategory = button.dataset.category;

    renderMenu();

});


/* =========================
   PRODUCT HOVER EFFECT
========================= */

productGrid.addEventListener('pointermove', event => {

    if (window.matchMedia('(pointer: coarse)').matches) return;

    const card = event.target.closest('.product-card');

    if (!card) return;

    const rect = card.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    card.style.transform = `
        perspective(700px)
        rotateX(${-y * 2.5}deg)
        rotateY(${x * 2.5}deg)
    `;

});


productGrid.addEventListener('pointerout', event => {

    const card = event.target.closest('.product-card');

    if (!card) return;

    if (!card.contains(event.relatedTarget)) {
        card.style.transform = '';
    }

});


/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = $('#menuToggle');
const mainNav = $('#mainNav');

menuToggle.addEventListener('click', () => {

    const isOpen = mainNav.classList.toggle('open');

    menuToggle.classList.toggle('active', isOpen);

    menuToggle.setAttribute('aria-expanded', String(isOpen));

    menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation' : 'Open navigation'
    );

});


mainNav.addEventListener('click', event => {

    if (event.target.closest('a')) {

        mainNav.classList.remove('open');

        menuToggle.classList.remove('active');

        menuToggle.setAttribute('aria-expanded', 'false');

        menuToggle.setAttribute('aria-label', 'Open navigation');

    }

});


/* =========================
   SCROLL ANIMATIONS
========================= */

if ('IntersectionObserver' in window) {

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('visible');

                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });


    function observeProducts() {

        document.querySelectorAll('.product-card').forEach(element => {

            if (element.classList.contains('reveal')) return;

            element.classList.add('reveal');

            revealObserver.observe(element);

        });

    }


    document.querySelectorAll(`
        .intro-grid,
        .section-heading,
        .games-note,
        .feature-copy,
        .review-card,
        .contact-inner
    `).forEach(element => {

        element.classList.add('reveal');

        revealObserver.observe(element);

    });

} else {

    function observeProducts() {}

}
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            e.preventDefault();

            const start = window.scrollY;
            const end = target.getBoundingClientRect().top + window.scrollY;
            const distance = end - start;
            const duration = 1200;
            let startTime = null;

            function animateScroll(currentTime) {
                if (!startTime) startTime = currentTime;

                const progress = Math.min((currentTime - startTime) / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 4);

                window.scrollTo(0, start + distance * ease);

                if (progress < 1) {
                    requestAnimationFrame(animateScroll);
                }
            }

            requestAnimationFrame(animateScroll);
        }
    });
});


/* =========================
   FOOTER YEAR
========================= */

$('#year').textContent = new Date().getFullYear();


/* =========================
   INITIALIZE
========================= */

renderMenu();
