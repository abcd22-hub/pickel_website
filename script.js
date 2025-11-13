// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const defaultProductImage = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="%234a7c59"/><text x="50" y="55" text-anchor="middle" font-size="40" fill="white" font-family="Arial">🥒</text></svg>`;
    // Hero Carousel functionality
    const carousel = document.querySelector('.carousel-slides');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    let autoSlideInterval;
    
    function showSlide(n) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[n].classList.add('active');
        dots[n].classList.add('active');
        currentSlide = n;
    }
    
    function nextSlide() {
        showSlide((currentSlide + 1) % slideCount);
    }
    
    function prevSlide() {
        showSlide((currentSlide - 1 + slideCount) % slideCount);
    }
    
    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }
    
    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }
    
    if (slides.length > 0) {
        showSlide(0);
        startAutoSlide();
        
        if (prevBtn) prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });
        
        if (nextBtn) nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });
        
        dots.forEach(dot => {
            dot.addEventListener('click', function() {
                const slideIndex = parseInt(this.getAttribute('data-slide'));
                showSlide(slideIndex);
                resetAutoSlide();
            });
        });
    }
    
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuToggle && nav) {
        mobileMenuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('.newsletter-input').value;
            
            if (email) {
                // Simulate form submission
                const button = this.querySelector('.btn');
                const originalText = button.textContent;
                button.textContent = 'Subscribing...';
                button.disabled = true;
                
                setTimeout(() => {
                    button.textContent = 'Subscribed!';
                    button.style.background = '#4a7c59';
                    this.querySelector('.newsletter-input').value = '';
                    
                    setTimeout(() => {
                        button.textContent = originalText;
                        button.disabled = false;
                        button.style.background = '';
                    }, 2000);
                }, 1000);
            }
        });
    }
    
    // Shopping cart storage + helpers
    const cartIcon = document.querySelector('.cart-icon');
    const cartCount = document.querySelector('.cart-count');
    const productCatalog = {
        'classic-dill': { name: 'Classic Dill Pickles', prices: { '200g': 450, '500g': 650, '1kg': 900 } },
        'spicy-mango': { name: 'Spicy Mango Pickle', prices: { '200g': 500, '500g': 750, '1kg': 1100 } },
        'garlic-herb': { name: 'Garlic & Herb Mix', prices: { '200g': 550, '500g': 820, '1kg': 1150 } },
        'classic-dill-shop': { name: 'Classic Dill Pickles', prices: { '200g': 450, '500g': 650, '1kg': 900 } },
        'spicy-jalapeno-shop': { name: 'Spicy Jalapeño Pickles', prices: { '200g': 500, '500g': 760, '1kg': 1100 } },
        'sweet-sour-shop': { name: 'Sweet & Sour Pickles', prices: { '200g': 400, '500g': 620, '1kg': 900 } },
        'garlic-dill-shop': { name: 'Garlic Dill Pickles', prices: { '200g': 450, '500g': 690, '1kg': 980 } },
        'bread-butter-shop': { name: 'Bread & Butter Pickles', prices: { '200g': 350, '500g': 540, '1kg': 820 } },
        'variety-pack-shop': { name: 'Pickle Variety Pack', prices: { '500g': 1200, '1kg': 1500 } },
        'wish-mango': { name: 'Mango Pickle', prices: { '200g': 480, '500g': 720, '1kg': 1100 } },
        'wish-lemon': { name: 'Lemon Zest', prices: { '200g': 420, '500g': 650, '1kg': 950 } },
        'cart-classic': { name: 'Classic Dill Pickles', prices: { '200g': 450, '500g': 650, '1kg': 900 } },
        'cart-jalapeno': { name: 'Spicy Jalapeño Pickles', prices: { '200g': 500, '500g': 760, '1kg': 1100 } }
    };
    function getStoredCart() {
        try { return JSON.parse(localStorage.getItem('fp_cart') || '{}'); } catch { return {}; }
    }
    function setStoredCart(cart) {
        localStorage.setItem('fp_cart', JSON.stringify(cart));
    }
    function changeCartQuantity(productId, delta) {
        if (!productId || !delta) return;
        const cart = getStoredCart();
        const current = cart[productId]?.qty || 0;
        const next = Math.max(0, current + delta);
        if (next === 0) {
            delete cart[productId];
        } else {
            const meta = productCatalog[productId] || { name: productId, prices: { '200g': 150 } };
            const defaultSize = Object.keys(meta.prices)[0];
            const defaultPrice = meta.prices[defaultSize];
            cart[productId] = { qty: next, name: meta.name, size: defaultSize, price: defaultPrice };
        }
        setStoredCart(cart);
        refreshGlobalCartCount();
        return next;
    }
    
    // New function to add item with specific size and quantity
    function addToCartWithSize(productId, size, quantity, price) {
        if (!productId || !size || !quantity || !price) return false;
        const cart = getStoredCart();
        const meta = productCatalog[productId] || { name: productId, prices: {} }; // Ensure meta exists for name
        
        // If the product is not in the catalog, add it with the provided price for the selected size
        if (!meta.prices[size]) {
            meta.prices[size] = price;
            productCatalog[productId] = meta; // Update productCatalog
        }
        
        // Use the provided price directly
        const itemPrice = price;
        
        // Create unique key for this product + size combination
        const cartKey = `${productId}__${size}`;
        if (cart[cartKey]) {
            cart[cartKey].qty += parseInt(quantity);
        } else {
            cart[cartKey] = { name: meta.name, size: size, price: price, qty: parseInt(quantity) };
        }
        
        setStoredCart(cart);
        refreshGlobalCartCount();
        return true;
    }
    
    // Update quantity for specific cart item
    function updateCartItemQuantity(cartKey, newQuantity) {
        if (!cartKey || newQuantity < 0) return false;
        const cart = getStoredCart();
        
        if (newQuantity === 0) {
            delete cart[cartKey];
        } else if (cart[cartKey]) {
            cart[cartKey].qty = newQuantity;
        } else {
            return false;
        }
        
        setStoredCart(cart);
        refreshGlobalCartCount();
        return true;
    }
    function getGlobalCartCount() {
        const cart = getStoredCart();
        return Object.values(cart).reduce((sum, item) => sum + (item.qty || 0), 0);
    }
    function refreshGlobalCartCount() {
        if (cartCount) {
            cartCount.textContent = getGlobalCartCount();
        }
    }
    refreshGlobalCartCount();
    
    // Legacy add-to-cart buttons (if any)
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('[data-product]');
            const productId = card ? card.dataset.product : null;
            changeCartQuantity(productId || 'classic-dill', 1);
            cartIcon.style.transform = 'scale(1.2)';
            setTimeout(() => { cartIcon.style.transform = 'scale(1)'; }, 200);
        });
    });
    
    // Search functionality
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const searchTerm = this.value.trim();
                if (searchTerm) {
                    // Simulate search
                    console.log('Searching for:', searchTerm);
                    // You can implement actual search functionality here
                }
            }
        });
    }
    
    // Product card hover effects
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Quick View modal (shop page)
    const quickViewModal = document.getElementById('quickView');
    if (quickViewModal) {
        const backdrop = quickViewModal.querySelector('.quick-view-backdrop');
        const closeBtn = quickViewModal.querySelector('.quick-view-close');

        function openQuickView(fromCard) {
            // Populate with card data (basic demo)
            if (fromCard) {
                const name = fromCard.querySelector('h3')?.textContent || 'Product Name';
                const price = fromCard.querySelector('.current-price')?.textContent || '$9.99';
                quickViewModal.querySelector('.quick-view-info h3').textContent = name;
                quickViewModal.querySelector('.quick-view-info .current-price').textContent = price;
            }
            quickViewModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeQuickView() {
            quickViewModal.classList.remove('active');
            document.body.style.overflow = '';
        }

        // Attach to product images/titles for demo
        document.querySelectorAll('.shop-card .product-image, .shop-card h3').forEach(el => {
            el.style.cursor = 'zoom-in';
            el.addEventListener('click', () => openQuickView(el.closest('.shop-card')));
        });

        backdrop.addEventListener('click', closeQuickView);
        closeBtn.addEventListener('click', closeQuickView);
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeQuickView(); });
    }
    
    // Feature card animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Profile page interactions
    const profileNavItems = document.querySelectorAll('.profile-nav .nav-item');
    const profileSections = document.querySelectorAll('.profile-section');
    const toast = document.getElementById('toast');

    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    }

    if (profileNavItems.length) {
        profileNavItems.forEach(item => {
            item.addEventListener('click', () => {
                if (item.id === 'logoutBtn') {
                    if (confirm('Are you sure you want to log out?')) {
                        showToast('Logged out');
                    }
                    return;
                }
                profileNavItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                const target = item.getAttribute('data-target');
                profileSections.forEach(sec => sec.classList.remove('active'));
                const active = document.querySelector(target);
                if (active) active.classList.add('active');
            });
        });
    }

    const balanceSection = document.querySelector('#balance');
    const referSection = document.querySelector('#refer');
    const balanceAmountEl = document.getElementById('balanceAmount');
    const copyReferralBtn = document.getElementById('copyReferral');
    const referralCodeEl = document.getElementById('referralCode');
    const topUpBalanceBtn = document.getElementById('topUpBalance');

    if (balanceSection && balanceAmountEl && !balanceAmountEl.textContent.includes('₹')) {
        const storedBalance = localStorage.getItem('fp_wallet_balance');
        if (storedBalance) {
            balanceAmountEl.textContent = `₹${Number(storedBalance).toLocaleString('en-IN')}`;
        }
    }

    if (copyReferralBtn && referralCodeEl) {
        copyReferralBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(referralCodeEl.textContent.trim()).then(() => {
                showToast('Referral code copied!');
            }).catch(() => {
                showToast('Unable to copy referral code');
            });
        });
    }

    // ===== TOP UP MODAL FUNCTIONALITY =====
    const topUpModal = document.getElementById('topUpModal');
    const transactionsModal = document.getElementById('transactionsModal');
    const presetBtns = document.querySelectorAll('.preset-btn');
    const customAmountInput = document.getElementById('customAmount');
    const confirmTopUpBtn = document.getElementById('confirmTopUp');
    let selectedAmount = null;

    if (topUpBalanceBtn && topUpModal) {
        topUpBalanceBtn.addEventListener('click', () => {
            topUpModal.classList.add('show');
            document.body.style.overflow = 'hidden';
            selectedAmount = null;
            presetBtns.forEach(btn => btn.classList.remove('active'));
            customAmountInput.value = '';
        });
    }

    // Handle modal close buttons
    function closeAllModals() {
        if (topUpModal) topUpModal.classList.remove('show');
        if (transactionsModal) transactionsModal.classList.remove('show');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeAllModals);
    });

    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
        backdrop.addEventListener('click', closeAllModals);
    });

    // Close modals with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAllModals();
    });

    // Handle preset amount selection
    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            presetBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedAmount = parseInt(btn.dataset.amount);
            customAmountInput.value = '';
        });
    });

    // Handle custom amount input
    if (customAmountInput) {
        customAmountInput.addEventListener('input', () => {
            presetBtns.forEach(b => b.classList.remove('active'));
            selectedAmount = null;
        });
    }

    // Handle confirm top-up
    if (confirmTopUpBtn) {
        confirmTopUpBtn.addEventListener('click', () => {
            let amount = selectedAmount;
            if (!amount && customAmountInput && customAmountInput.value) {
                amount = parseInt(customAmountInput.value);
            }
            if (amount && amount > 0) {
                const currentBalance = parseInt(balanceAmountEl.textContent.replace('₹', '').replace(/,/g, '')) || 0;
                const newBalance = currentBalance + amount;
                balanceAmountEl.textContent = `₹${newBalance.toLocaleString('en-IN')}`;
                localStorage.setItem('fp_wallet_balance', newBalance);
                closeAllModals();
                showToast(`₹${amount} added to wallet!`);
            } else {
                showToast('Please select or enter a valid amount');
            }
        });
    }

    // ===== HELP & SUPPORT CHAT FUNCTIONALITY =====
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const chatMessages = document.getElementById('chatMessages');

    if (chatSendBtn && chatInput && chatMessages) {
        function sendMessage() {
            const message = chatInput.value.trim();
            if (!message) return;

            // Add user message
            const userMsg = document.createElement('div');
            userMsg.className = 'chat-message user-message';
            userMsg.innerHTML = `
                <div class="message-bubble">
                    <p>${message}</p>
                    <span class="message-time">${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}</span>
                </div>
            `;
            chatMessages.appendChild(userMsg);
            chatInput.value = '';

            // Simulate admin reply after delay
            setTimeout(() => {
                const adminMsg = document.createElement('div');
                adminMsg.className = 'chat-message admin-message';
                const replies = [
                    'Thank you for reaching out! How can we help? 😊',
                    'We appreciate your message. Our team will respond shortly!',
                    'Got it! Let me help you with that.',
                    'Thanks for contacting us. We\'re here to assist!'
                ];
                const randomReply = replies[Math.floor(Math.random() * replies.length)];
                adminMsg.innerHTML = `
                    <div class="message-bubble">
                        <p>${randomReply}</p>
                        <span class="message-time">${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}</span>
                    </div>
                `;
                chatMessages.appendChild(adminMsg);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 800);

            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        chatSendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }

    const chatContainerWrapper = document.querySelector('#help .support-chat-window');
    const supportChatBtn = document.getElementById('supportChatBtn');
    const supportCallBtn = document.getElementById('supportCallBtn');
    const supportEmailBtn = document.getElementById('supportEmailBtn');
    const supportCallInfo = document.getElementById('supportCallInfo');
    const supportEmailInfo = document.getElementById('supportEmailInfo');
    const chatCloseBtn = document.querySelector('.chat-close-btn'); // Get the chat close button

    function hideSupportInfo(exceptCard) {
        [supportCallInfo, supportEmailInfo].forEach(card => {
            if (!card) return;
            if (card === exceptCard) return;
            if (!card.hasAttribute('hidden')) {
                card.setAttribute('hidden', '');
            }
        });
    }

    if (supportChatBtn && chatContainerWrapper) {
        supportChatBtn.addEventListener('click', () => {
            hideSupportInfo();
            if (chatContainerWrapper.hasAttribute('hidden')) {
                chatContainerWrapper.removeAttribute('hidden');
            }
            chatContainerWrapper.classList.add('active');
            chatContainerWrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
            const chatInputField = document.getElementById('chatInput');
            if (chatInputField) {
                setTimeout(() => chatInputField.focus(), 250);
            }
        });
    }

    // Handle chat window close button
    if (chatCloseBtn && chatContainerWrapper) {
        chatCloseBtn.addEventListener('click', () => {
            chatContainerWrapper.classList.remove('active');
            chatContainerWrapper.setAttribute('hidden', '');
        });
    }

    if (supportCallBtn && supportCallInfo) {
        supportCallBtn.addEventListener('click', () => {
            const shouldShow = supportCallInfo.hasAttribute('hidden');
            hideSupportInfo(supportCallInfo);
            if (shouldShow) {
                supportCallInfo.removeAttribute('hidden');
            } else {
                supportCallInfo.setAttribute('hidden', '');
            }
        });
    }

    if (supportEmailBtn && supportEmailInfo) {
        supportEmailBtn.addEventListener('click', () => {
            const shouldShow = supportEmailInfo.hasAttribute('hidden');
            hideSupportInfo(supportEmailInfo);
            if (shouldShow) {
                supportEmailInfo.removeAttribute('hidden');
            } else {
                supportEmailInfo.setAttribute('hidden', '');
            }
        });
    }

    const settingsForm = document.querySelector('.settings-form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Profile updated successfully!');
        });
    }

    // Edit Profile button scrolls to Settings
    const editBtn = document.querySelector('.edit-profile-btn');
    if (editBtn) {
        editBtn.addEventListener('click', () => {
            const settingsTab = document.querySelector('.profile-nav .nav-item[data-target="#settings"]');
            const settingsSection = document.querySelector('#settings');
            if (settingsTab) {
                settingsTab.click();
            }
            if (settingsSection) {
                settingsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }

    // Order details modal
    const orderModal = document.getElementById('orderModal');
    if (orderModal) {
        const orderBackdrop = orderModal.querySelector('.quick-view-backdrop');
        const orderClose = orderModal.querySelector('.quick-view-close');
        const idEl = document.getElementById('orderId');
        const dateEl = document.getElementById('orderDate');
        const qtyEl = document.getElementById('orderQty');
        const totalEl = document.getElementById('orderTotal');
        const statusEl = document.getElementById('orderStatus');
        const openers = document.querySelectorAll('.view-order');

        function openOrderModal(data) {
            if (data) {
                idEl.textContent = data.id;
                dateEl.textContent = data.date;
                qtyEl.textContent = data.qty;
                totalEl.textContent = data.total;
                statusEl.textContent = data.status;
                statusEl.className = `badge ${data.statusClass}`;
            }
            orderModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        function closeOrderModal() {
            orderModal.classList.remove('active');
            document.body.style.overflow = '';
        }
        openers.forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.orderId;
                const sample = id === '1002' ? { id: '1002', date: '28 Sep 2025', qty: '1', total: '$9.99', status: 'Processing', statusClass: 'processing' } : { id: '1001', date: '02 Oct 2025', qty: '2', total: '$17.98', status: 'Delivered', statusClass: 'delivered' };
                openOrderModal(sample);
            });
        });
        orderBackdrop.addEventListener('click', closeOrderModal);
        orderClose.addEventListener('click', closeOrderModal);
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeOrderModal(); });
    }
    
    // Observe product cards
    const productCardsToObserve = document.querySelectorAll('.product-card');
    productCardsToObserve.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
    
    // FAQ functionality
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', function() {
            // Close other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current FAQ item
            item.classList.toggle('active');
        });
    });
    
    // Contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Simulate form submission
            const submitBtn = this.querySelector('.btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = 'Message Sent!';
                submitBtn.style.background = '#4a7c59';
                this.reset();
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                }, 2000);
            }, 1500);
        });
    }
    
    // Shop filters functionality
    const filterSelects = document.querySelectorAll('.filter-select');
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            // Simulate filtering
            console.log('Filter changed:', this.value);
            // You can implement actual filtering logic here
        });
    });
    
    // View toggle functionality
    const viewButtons = document.querySelectorAll('.view-btn');
    const shopGrid = document.querySelector('.shop-grid');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            viewButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Toggle grid/list view
            const view = this.dataset.view;
            if (view === 'list') {
                shopGrid.style.gridTemplateColumns = '1fr';
                shopGrid.classList.add('list-view');
            } else {
                shopGrid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
                shopGrid.classList.remove('list-view');
            }
        });
    });
    
    // Category cards functionality
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            // Redirect to shop page with category filter
            window.location.href = `shop.html?category=${category}`;
        });
    });
    
    // Home page product cards - navigate to product details
    const homeProductCards = document.querySelectorAll('.featured-card');
    homeProductCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't navigate if clicking on cart controls
            if (e.target.closest('.cart-controls')) return;
            
            const title = this.querySelector('h3')?.textContent || 'Product';
            const description = this.querySelector('p')?.textContent || '';
            const price = this.querySelector('.current-price')?.textContent || '$0.00';
            const image = this.querySelector('.fas')?.className || 'fas fa-jar';
            
            const product = {
                id: title.toLowerCase().replace(/\s+/g, '-'),
                title: title,
                description: description,
                price: price,
                image: `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="%234a7c59"/><text x="50" y="55" text-anchor="middle" font-size="40" fill="white" font-family="Arial">🥒</text></svg>`
            };
            
            localStorage.setItem('selectedProduct', JSON.stringify(product));
            window.location.href = 'product-details.html';
        });
    });
    
    // Enhanced newsletter form for homepage
    const newsletterOfferForm = document.querySelector('.newsletter-offer .newsletter-form');
    if (newsletterOfferForm) {
        newsletterOfferForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('.newsletter-input').value;
            
            if (email) {
                const button = this.querySelector('.btn');
                const originalText = button.textContent;
                button.textContent = 'Getting Your Discount...';
                button.disabled = true;
                
                setTimeout(() => {
                    button.textContent = 'Discount Applied!';
                    button.style.background = '#4a7c59';
                    this.querySelector('.newsletter-input').value = '';
                    
                    // Show success message
                    const note = document.querySelector('.newsletter-note');
                    if (note) {
                        note.textContent = '🎉 Welcome to the Pickle Club! Check your email for your 10% discount code.';
                        note.style.color = '#f4d03f';
                    }
                    
                    setTimeout(() => {
                        button.textContent = originalText;
                        button.disabled = false;
                        button.style.background = '';
                        if (note) {
                            note.textContent = 'Join 10,000+ pickle lovers who get exclusive deals and new product updates!';
                            note.style.color = '';
                        }
                    }, 3000);
                }, 1500);
            }
        });
    }
    
    // Social media links functionality
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.closest('.social-card').classList.contains('instagram') ? 'Instagram' :
                           this.closest('.social-card').classList.contains('facebook') ? 'Facebook' : 'YouTube';
            
            // Simulate social media redirect
            console.log(`Redirecting to ${platform}...`);
            // In a real implementation, you would redirect to actual social media pages
        });
    });
    
    // Enhanced cart controls functionality
    const plusButtons = document.querySelectorAll('.plus-btn');
    const minusButtons = document.querySelectorAll('.minus-btn');
    const quantities = document.querySelectorAll('.quantity');
    
    plusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.dataset.product;
            const quantityElement = document.querySelector(`.quantity[data-product="${productId}"]`);
            const nextQty = changeCartQuantity(productId, 1);
            if (quantityElement) quantityElement.textContent = nextQty;
            
            // Add animation
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
    
    minusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.dataset.product;
            const quantityElement = document.querySelector(`.quantity[data-product="${productId}"]`);
            const current = parseInt(quantityElement?.textContent) || 0;
            if (current > 0) {
                const nextQty = changeCartQuantity(productId, -1);
                if (quantityElement) quantityElement.textContent = nextQty;
                
                // Add animation
                this.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            }
        });
    });
    
    function updateCartCount(change) { refreshGlobalCartCount(); }

    // Initialize quantity badges from storage
    document.querySelectorAll('.quantity[data-product]').forEach(q => {
        const id = q.getAttribute('data-product');
        const stored = getStoredCart()[id]?.qty || 0;
        q.textContent = stored;
    });

    // Cart page logic
    const cartContainer = document.querySelector('.cart-page');
    if (cartContainer) {
        const itemsRoot = document.getElementById('cartItems');
        const subtotalEl = document.getElementById('sumSubtotal');
        const totalEl = document.getElementById('sumTotal');
        const emptyState = document.getElementById('emptyCart');
        const promoInput = document.getElementById('promoInput');
        const promoNote = document.getElementById('promoNote');
        const walletSection = document.getElementById('walletBalanceSection');
        const useWalletCheckbox = document.getElementById('useWallet');
        const walletAmountEl = document.getElementById('walletAmount');
        const walletNote = document.getElementById('walletNote');
        const checkoutBtn = cartContainer.querySelector('.checkout-btn');
        let promoDiscount = 0; // in dollars

        const currencySymbol = '₹';
        function formatCurrency(amount) {
            return `${currencySymbol}${Math.round(amount)}`;
        }

        const storedWallet = parseFloat(localStorage.getItem('fp_wallet_balance'));
        let walletBalance = Number.isFinite(storedWallet) && storedWallet >= 0 ? storedWallet : 500;

        if (walletAmountEl) {
            walletAmountEl.textContent = formatCurrency(walletBalance);
        }
        if (walletNote && walletBalance <= 0) {
            walletNote.textContent = 'No available balance';
        }
        if (walletSection) {
            walletSection.classList.toggle('no-funds', walletBalance <= 0);
        }
        if (useWalletCheckbox) {
            useWalletCheckbox.disabled = walletBalance <= 0;
            if (walletBalance <= 0) {
                useWalletCheckbox.checked = false;
            }
            useWalletCheckbox.addEventListener('change', () => recalcTotals());
        }
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                showToast('Redirecting to checkout...');
                setTimeout(() => {
                    window.location.href = 'success.html';
                }, 600);
            });
        }

        function renderCartFromStorage() {
            const cart = getStoredCart();
            itemsRoot.innerHTML = '';
            Object.entries(cart).forEach(([cartKey, item]) => {
                const row = document.createElement('div');
                row.className = 'cart-item';
                row.dataset.price = item.price;
                row.dataset.cartkey = cartKey;
                const itemTotal = item.price * item.qty;
                row.innerHTML = `
                    <div class="item-media"><i class="fas fa-jar"></i></div>
                    <div class="item-info">
                        <h3>${item.name}</h3>
                        <p class="desc">Size: ${item.size || 'Default'}</p>
                    </div>
                    <div class="item-price">${formatCurrency(item.price)}</div>
                    <div class="item-qty">
                        <button class="cart-btn minus-btn" data-cartkey="${cartKey}"><i class="fas fa-minus"></i></button>
                        <span class="quantity" data-cartkey="${cartKey}">${item.qty}</span>
                        <button class="cart-btn plus-btn" data-cartkey="${cartKey}"><i class="fas fa-plus"></i></button>
                    </div>
                    <div class="item-subtotal">${formatCurrency(itemTotal)}</div>
                    <button class="remove-item" aria-label="Remove"><i class="fas fa-trash"></i></button>`;
                itemsRoot.appendChild(row);
            });
            bindCartRowEvents();
            recalcTotals();
        }

        function bindCartRowEvents() {
            cartContainer.querySelectorAll('.plus-btn, .minus-btn').forEach(btn => {
                btn.onclick = null;
                btn.addEventListener('click', () => {
                    const cartKey = btn.dataset.cartkey;
                    const cart = getStoredCart();
                    const item = cart[cartKey];
                    if (!item) return;
                    
                    const delta = btn.classList.contains('plus-btn') ? 1 : -1;
                    const newQty = Math.max(1, item.qty + delta);
                    
                    updateCartItemQuantity(cartKey, newQty);
                    const qEl = cartContainer.querySelector(`.quantity[data-cartkey="${cartKey}"]`);
                    if (qEl) qEl.textContent = newQty;
                    recalcTotals();
                });
            });
            cartContainer.querySelectorAll('.remove-item').forEach(btn => {
                btn.onclick = null;
                btn.addEventListener('click', () => {
                    const row = btn.closest('.cart-item');
                    const cartKey = row.dataset.cartkey;
                    const cart = getStoredCart();
                    delete cart[cartKey];
                    setStoredCart(cart);
                    row.style.opacity = '0';
                    row.style.transform = 'translateY(10px)';
                    setTimeout(() => { row.remove(); refreshGlobalCartCount(); recalcTotals(); showToast('Item removed'); }, 200);
                });
            });
        }

        function recalcTotals() {
            let subtotal = 0;
            cartContainer.querySelectorAll('.cart-item').forEach(row => {
                const price = parseFloat(row.dataset.price || '0');
                const qty = parseInt(row.querySelector('.quantity').textContent) || 0;
                const rowSub = Math.max(0, price * qty);
                row.querySelector('.item-subtotal').textContent = formatCurrency(rowSub);
                subtotal += rowSub;
            });
            subtotal = Math.max(0, subtotal - promoDiscount);
            const walletApplied = useWalletCheckbox && useWalletCheckbox.checked && walletBalance > 0;
            const walletDeduction = walletApplied ? Math.min(walletBalance, subtotal) : 0;
            const total = Math.max(0, subtotal - walletDeduction);

            subtotalEl.textContent = formatCurrency(subtotal);
            totalEl.textContent = formatCurrency(total);

            if (walletNote && walletBalance > 0) {
                walletNote.textContent = walletApplied
                    ? `Wallet applied: ${formatCurrency(walletDeduction)} deducted`
                    : `You can apply up to ${formatCurrency(Math.min(walletBalance, subtotal))}.`;
            }

            const hasItems = cartContainer.querySelectorAll('.cart-item').length > 0;
            emptyState.hidden = hasItems;
        }

        renderCartFromStorage();

        // Available promo codes database
        const promoCodes = {
            'FRESH10': { type: 'percentage', value: 10, label: 'FRESH10 - 10% off' },
            'WELCOME50': { type: 'flat', value: 50, label: 'WELCOME50 - ₹50 off' },
            'PICKLE20': { type: 'percentage', value: 20, label: 'PICKLE20 - 20% off' }
        };
        let appliedPromoCode = null;
        
        const promoDropdown = document.getElementById('availablePromos');
        const promoDiscountNote = document.getElementById('promoDiscountNote');
        
        if (promoDropdown) {
            promoDropdown.addEventListener('change', () => {
                const code = promoDropdown.value;
                if (code) {
                    promoInput.value = code;
                }
            });
        }
        
        const applyPromoBtn = cartContainer.querySelector('.apply-promo');
        if (applyPromoBtn) {
            applyPromoBtn.addEventListener('click', () => {
                const code = (promoInput.value || '').trim().toUpperCase();
                if (!code) { 
                    promoNote.textContent = 'Please enter or select a promo code.'; 
                    promoDiscount = 0;
                    appliedPromoCode = null;
                    return;
                }
                
                const promo = promoCodes[code];
                if (!promo) {
                    promoNote.textContent = 'Invalid promo code.';
                    promoDiscount = 0;
                    appliedPromoCode = null;
                } else {
                    appliedPromoCode = code;
                    // Calculate discount based on current subtotal
                    let subtotal = 0;
                    cartContainer.querySelectorAll('.cart-item').forEach(row => {
                        const price = parseFloat(row.dataset.price || '0');
                        const qty = parseInt(row.querySelector('.quantity').textContent) || 0;
                        subtotal += price * qty;
                    });
                    
                    if (promo.type === 'percentage') {
                        promoDiscount = (subtotal * promo.value) / 100;
                    } else {
                        promoDiscount = promo.value;
                    }
                    
                    promoNote.textContent = `✓ Applied: ${promo.label}`;
                    if (promoDiscountNote) {
                        promoDiscountNote.textContent = `Discount: ${formatCurrency(promoDiscount)}`;
                    }
                }
                promoInput.value = '';
                promoDropdown.value = '';
                recalcTotals();
            });
        }

        // initial calc
        recalcTotals();
    }

    // Basic auth simulation using localStorage
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value.trim();
            const name = email.split('@')[0] || 'User';
            localStorage.setItem('fp_user', JSON.stringify({ name, email }));
            showToast('Signed in');
            setTimeout(() => window.location.href = 'profile.html', 600);
        });
    }

    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('signupName').value.trim();
            const email = document.getElementById('signupEmail').value.trim();
            const referralCode = document.getElementById('signupReferral')?.value.trim() || '';

            const userData = { name, email };
            if (referralCode) {
                userData.referralCode = referralCode;
            }

            localStorage.setItem('fp_user', JSON.stringify(userData));
            showToast('Account created');
            setTimeout(() => window.location.href = 'profile.html', 600);
        });
    }
    
    // ===== PRODUCT DETAILS PAGE LOGIC =====
    const addToCartBtn = document.getElementById('addToCartBtn');
    const sizeButtons = document.querySelectorAll('.size-btn');
    const quantitySelector = document.getElementById('quantity-selector');
    const confirmationMsg = document.getElementById('addToCartConfirmation');
    const priceDisplay = document.getElementById('product-detail-price'); // Get price display element

    let selectedSize = '200g';
    let selectedPrice = 150; // Default price, ensure it's a number
    let selectedQuantity = 1;

    // Helper function to get product ID
    function getProductIdFromPage() {
        const selectedProduct = JSON.parse(localStorage.getItem('selectedProduct'));
        return selectedProduct?.id || selectedProduct?.title.toLowerCase().replace(/\s+/g, '-') || 'default-product';
    }

    // Function to update the Add to Cart button state
    function updateAddToCartButtonState() {
        const cart = getStoredCart();
        const productKey = getProductCartKey();
        const isInCart = cart[productKey] && cart[productKey].qty > 0;

        if (isInCart) {
            addToCartBtn.textContent = 'Added to cart! ✓';
            addToCartBtn.classList.add('added');
        } else {
            addToCartBtn.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
            addToCartBtn.classList.remove('added');
        }
    }

    function getProductCartKey() {
        const productId = getProductIdFromPage();
        return `${productId}__${selectedSize}`;
    }

    // Initialize on page load
    const selectedProductFromLS = JSON.parse(localStorage.getItem('selectedProduct'));
    if (!selectedProductFromLS) {
        // If no product is selected, the product-details.html script should have redirected.
        // Prevent further execution of product details logic in script.js.
        console.warn("No selected product found in localStorage. Skipping product details page logic in script.js.");
        return;
    }

    if (addToCartBtn && confirmationMsg) {
        // Hide confirmation message initially
        confirmationMsg.hidden = true;

        // Set initial selected size and price based on active button
        const initialActiveSizeBtn = document.querySelector('.size-btn.active');
        if (initialActiveSizeBtn) {
            selectedSize = initialActiveSizeBtn.dataset.size;
            selectedPrice = parseInt(initialActiveSizeBtn.dataset.price); // Parse as integer
            if (priceDisplay) {
                priceDisplay.textContent = `₹${selectedPrice}`;
            }
        }

        // Dynamically populate productCatalog for the current product
        const currentProductId = getProductIdFromPage();
        const currentProductName = document.getElementById('product-detail-title')?.textContent || 'Pickle Product';
        if (!productCatalog[currentProductId]) {
            productCatalog[currentProductId] = { name: currentProductName, prices: {} };
        }
        sizeButtons.forEach(btn => {
            productCatalog[currentProductId].prices[btn.dataset.size] = parseInt(btn.dataset.price);
        });


        // Handle size selection
        sizeButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                sizeButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                selectedSize = this.dataset.size;
                selectedPrice = parseInt(this.dataset.price); // Update selected price, parse as integer
                
                if (priceDisplay) {
                    priceDisplay.textContent = `₹${selectedPrice}`;
                }
                updateAddToCartButtonState(); // Update button state on size change
            });
        });
        
        // Handle quantity selection
        if (quantitySelector) {
            quantitySelector.addEventListener('change', function() {
                selectedQuantity = parseInt(this.value) || 1;
            });
        }
        
        // Handle Add to Cart button click
        addToCartBtn.addEventListener('click', function() {
            const productId = getProductIdFromPage();
            const productName = document.getElementById('product-detail-title')?.textContent || 'Pickle Product';
            
            const success = addToCartWithSize(productId, selectedSize, selectedQuantity, selectedPrice);
            
            if (success) {
                // Update button state immediately
                addToCartBtn.textContent = 'Added to cart! ✓';
                addToCartBtn.classList.add('added');
                
                // Show confirmation message
                confirmationMsg.hidden = false;
                
                // Animate cart icon
                if (cartIcon) {
                    cartIcon.style.transform = 'scale(1.3)';
                    setTimeout(() => { cartIcon.style.transform = 'scale(1)'; }, 300);
                }
                
                showToast(`✓ Added to cart! ${selectedQuantity}x ${productName} (${selectedSize})`);

                // Revert button and hide confirmation after a delay
                setTimeout(() => {
                    updateAddToCartButtonState(); // Revert to default or "added" state based on cart
                }, 2000);
            } else {
                showToast('Failed to add item to cart');
            }
        });

        // Initial check for button state on page load
        updateAddToCartButtonState();
    }
});

// Wishlist Management Functions
window.wishlistManager = {
    getWishlist: function() {
        try {
            return JSON.parse(localStorage.getItem('fp_wishlist') || '[]');
        } catch {
            return [];
        }
    },
    
    setWishlist: function(wishlist) {
        localStorage.setItem('fp_wishlist', JSON.stringify(wishlist));
    },
    
    addToWishlist: function(product) {
        const wishlist = this.getWishlist();
        const productId = product.id || product.title.toLowerCase().replace(/\s+/g, '-');
        
        // Check if already in wishlist
        const exists = wishlist.find(item => (item.id || item.title.toLowerCase().replace(/\s+/g, '-')) === productId);
        if (!exists) {
            wishlist.push(product);
            this.setWishlist(wishlist);
            return true;
        }
        return false;
    },
    
    removeFromWishlist: function(productId) {
        let wishlist = this.getWishlist();
        wishlist = wishlist.filter(item => {
            const id = item.id || item.title.toLowerCase().replace(/\s+/g, '-');
            return id !== productId;
        });
        this.setWishlist(wishlist);
    },
    
    isInWishlist: function(productId) {
        const wishlist = this.getWishlist();
        return wishlist.some(item => {
            const id = item.id || item.title.toLowerCase().replace(/\s+/g, '-');
            return id === productId;
        });
    },
    
    toggleWishlist: function(product) {
        const productId = product.id || product.title.toLowerCase().replace(/\s+/g, '-');
        if (this.isInWishlist(productId)) {
            this.removeFromWishlist(productId);
            return false;
        } else {
            this.addToWishlist(product);
            return true;
        }
    }
};

// Add CSS for mobile menu
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav.active {
            display: block;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            box-shadow: 0 5px 20px rgba(0,0,0,0.1);
            padding: 1rem;
        }
        
        .nav.active .nav-list {
            flex-direction: column;
            gap: 0.5rem;
        }
        
        .nav.active .nav-link {
            display: block;
            padding: 1rem;
            border-radius: 10px;
        }
        
        .mobile-menu-toggle.active i:before {
            content: "\\f00d";
        }
        
        .header.scrolled {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
        }
    }
`;
document.head.appendChild(style);
