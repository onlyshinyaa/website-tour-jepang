/* -------------------------------------------------------------
 * Japan Travel - Tour Jepang Premium Custom Javascript
 * ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    
    /* === 1. HIGHLIGHTS & DATA FOR TOUR DESTINATIONS === */
    const destinationData = {
        kyoto: {
            title: "Kyoto Historical Heritage",
            tag: "Kultural",
            location: "Kyoto, Jepang",
            image: "assets/images/dest-kyoto.png",
            desc: "Kyoto adalah jantung budaya Jepang. Menjadi ibu kota Jepang selama lebih dari seribu tahun, Kyoto menyimpan ribuan kuil Buddha klasik, kuil Shinto, istana kayu megah, dan rumah tradisional Machiya. Di sini, Anda akan diajak menyusuri lorong magis Hutan Bambu Arashiyama yang menenangkan jiwa, berfoto di bawah ribuan gerbang Torii merah menyala di Fushimi Inari Taisha, dan melihat langsung kehidupan para Geisha di distrik Gion.",
            highlights: [
                "Menyusuri Hutan Bambu Arashiyama",
                "Gerbang Fushimi Inari Taisha",
                "Melihat Distrik Bersejarah Gion",
                "Mengunjungi Kuil Emas Kinkaku-ji",
                "Sesi Foto Memakai Kimono Autentik",
                "Menikmati Matcha Asli di Uji"
            ]
        },
        tokyo: {
            title: "Tokyo Modern Metropolis",
            tag: "Futuristik",
            location: "Tokyo, Jepang",
            image: "assets/images/dest-tokyo.png",
            desc: "Tokyo menyajikan kontras yang memukau antara teknologi canggih masa depan dan kuil-kuil tradisional kuno. Sebagai salah satu kota terpadat dan termaju di dunia, Tokyo menawarkan petualangan tiada henti. Dari menyeberang di Shibuya Crossing yang legendaris, menjelajahi surga elektronik dan anime di Akihabara, berbelanja kelas dunia di Ginza, hingga menemukan kedamaian spiritual di Kuil Senso-ji, Asakusa, kuil tertua di Tokyo.",
            highlights: [
                "Penyeberangan Shibuya Crossing",
                "Kuil Sensoji & Jalan Nakamise",
                "Menikmati Pemandangan dari Tokyo Skytree",
                "Jelajah Akihabara Electric Town",
                "Belanja Barang Mewah di Ginza",
                "Kuliner Malam di Omoide Yokocho"
            ]
        },
        osaka: {
            title: "Osaka Castle & Culinary Night",
            tag: "Sejarah & Kuliner",
            location: "Osaka, Jepang",
            image: "assets/images/dest-osaka.png",
            desc: "Osaka terkenal sebagai 'Dapur Bangsa' Jepang dan kota metropolitan yang ramah dan dinamis. Landmark utamanya adalah Istana Osaka (Osaka Castle) yang megah, dikelilingi oleh taman yang dipenuhi pohon sakura indah. Malam harinya, Anda akan diajak menyusuri kanal Dotonbori yang meriah, dengan papan lampu neon raksasa Glico Man, serta berburu jajanan kaki lima autentik seperti Takoyaki dan Okonomiyaki langsung dari tempat asalnya.",
            highlights: [
                "Menjelajahi Kastil Osaka yang Megah",
                "Berburu Foto di Glico Man Dotonbori",
                "Wisata Kuliner Okonomiyaki & Takoyaki",
                "Belanja Murah di Shinsaibashi",
                "Mengunjungi Universal Studios Japan (Opsional)",
                "Pemandangan Kota dari Umeda Sky Building"
            ]
        }
    };

    /* === 2. NAVIGATION INTERACTIONS === */
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    // Sticky Navbar & Active Navigation on Scroll
    window.addEventListener('scroll', () => {
        // Sticky Navbar
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link Highlighting
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile Drawer Navigation Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const closeDrawer = document.getElementById('close-drawer');
    const drawerLinks = document.querySelectorAll('.drawer-link, .drawer-btn');

    mobileToggle.addEventListener('click', () => {
        mobileDrawer.classList.add('open');
    });

    closeDrawer.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
    });

    drawerLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileDrawer.classList.remove('open');
        });
    });

    /* === 3. SAKURA PETALS FALLING EFFECT (HTML5 CANVAS) === */
    const canvas = document.getElementById('sakura-canvas');
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // Resize handler
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const petalCount = 45; // Number of sakura petals falling at a time
    const petals = [];

    // Sakura Petal Object Class
    class SakuraPetal {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * -height - 20; // Start above viewport
            this.size = Math.random() * 8 + 6;      // Size of petal
            this.speedY = Math.random() * 1.5 + 1.0; // Falling speed
            this.speedX = Math.random() * 1.0 - 0.2; // Horizontal drift speed
            this.angle = Math.random() * 360;       // Initial rotation angle
            this.spinSpeed = Math.random() * 2 - 1; // Petal spin rate
            this.swing = Math.random() * 1.5 + 0.5;  // Sway width amplitude
            this.swingSpeed = Math.random() * 0.02 + 0.01; // Sway cycle speed
            this.swingOffset = Math.random() * Math.PI; // Offset for Math.sin
            
            // Soft sakura pink colors with varying opacity
            const opacity = Math.random() * 0.4 + 0.5;
            this.color = `rgba(255, ${Math.floor(Math.random() * 30 + 175)}, ${Math.floor(Math.random() * 30 + 195)}, ${opacity})`;
        }

        update() {
            this.y += this.speedY;
            // Apply wind drift plus a smooth horizontal oscillation (sway)
            this.swingOffset += this.swingSpeed;
            this.x += this.speedX + Math.sin(this.swingOffset) * this.swing;
            
            // Spin rotation
            this.angle += this.spinSpeed;

            // Reset petal if it moves off-screen
            if (this.y > height || this.x > width + 20 || this.x < -20) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle * Math.PI / 180);
            
            ctx.fillStyle = this.color;
            ctx.beginPath();
            
            // Draw a beautiful organic petal shape using cubic bezier curves
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(-this.size / 2, -this.size / 2, -this.size, this.size / 3, 0, this.size);
            ctx.bezierCurveTo(this.size, this.size / 3, this.size / 2, -this.size / 2, 0, 0);
            
            ctx.closePath();
            ctx.fill();
            
            // Add a subtle middle crease line to the petal
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, this.size * 0.85);
            ctx.stroke();

            ctx.restore();
        }
    }

    // Initialize petals array
    for (let i = 0; i < petalCount; i++) {
        petals.push(new SakuraPetal());
        // Stagger their initial heights to distribute them across the screen on load
        petals[i].y = Math.random() * height;
    }

    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        petals.forEach(petal => {
            petal.update();
            petal.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    // Start falling sakura
    animate();

    /* === 4. MODAL DIALOG CONTROLLER === */
    const modal = document.getElementById('info-modal');
    const modalImage = document.getElementById('modal-image');
    const modalTag = document.getElementById('modal-tag');
    const modalTitle = document.getElementById('modal-title');
    const modalLoc = document.getElementById('modal-loc');
    const modalDesc = document.getElementById('modal-desc');
    const modalHighlightsList = document.getElementById('modal-highlights-list');
    const closeModal = document.getElementById('close-modal');
    const detailButtons = document.querySelectorAll('.btn-detail');

    detailButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const destKey = btn.getAttribute('data-dest');
            const data = destinationData[destKey];
            
            if (data) {
                // Populate Modal Data
                modalImage.src = data.image;
                modalImage.alt = data.title;
                modalTag.textContent = data.tag;
                modalTitle.textContent = data.title;
                modalLoc.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${data.location}`;
                modalDesc.textContent = data.desc;
                
                // Clear and Populate Highlights
                modalHighlightsList.innerHTML = '';
                data.highlights.forEach(highlight => {
                    const li = document.createElement('li');
                    li.textContent = highlight;
                    modalHighlightsList.appendChild(li);
                });

                // Open modal
                modal.classList.add('open');
                document.body.style.overflow = 'hidden'; // Stop background scrolling
            }
        });
    });

    // Close Modal Events
    const closeModalFunc = () => {
        modal.classList.remove('open');
        document.body.style.overflow = ''; // Restore scrolling
    };

    closeModal.addEventListener('click', closeModalFunc);
    
    // Close modal if user clicks outside of modal-content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });

    // Close modal with ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModalFunc();
        }
    });

    /* === 5. TOUR SELECTOR & BOOKING FORM LOGIC === */
    const packageSelect = document.getElementById('paket-select');
    const selectPackageButtons = document.querySelectorAll('.select-pkg-btn');
    const modalCtaBtn = document.querySelector('.modal-cta-btn');

    // Click "Pilih Paket" in pricing cards to auto-select option in form
    selectPackageButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const pkgValue = btn.getAttribute('data-package');
            if (pkgValue && packageSelect) {
                packageSelect.value = pkgValue;
            }
        });
    });

    // Click CTA in destination modal to auto-focus and auto-set "Custom Tour"
    modalCtaBtn.addEventListener('click', () => {
        closeModalFunc();
        if (packageSelect) {
            packageSelect.value = "Custom Tour (Rencana Sendiri)";
        }
        
        const destTitle = modalTitle.textContent;
        const msgTextArea = document.getElementById('pesan');
        if (msgTextArea) {
            msgTextArea.value = `Saya tertarik dengan destinasi: ${destTitle}. Tolong rancang rute & jadwal perjalanan untuk destinasi ini.`;
        }
        
        // Focus name input field
        const nameInput = document.getElementById('nama');
        if (nameInput) {
            nameInput.focus();
        }
    });

    // Contact form submission
    const bookingForm = document.getElementById('booking-form');
    const formSuccessAlert = document.getElementById('form-success');

    if (bookingForm && formSuccessAlert) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Gather input values (could be sent to a backend/webhook)
            const formData = {
                nama: document.getElementById('nama').value,
                email: document.getElementById('email').value,
                wa: document.getElementById('wa').value,
                paket: packageSelect.value,
                pesan: document.getElementById('pesan').value
            };
            
            console.log("Booking Inquiry Submitted:", formData);
            
            // Slide in success message overlay inside card
            formSuccessAlert.classList.add('show');
            
            // Reset form input values
            bookingForm.reset();
            
            // Hide the success message after 5 seconds
            setTimeout(() => {
                formSuccessAlert.classList.remove('show');
            }, 6000);
        });
    }
});
