# Kronos - Relojería de Precisión

## Descripción

Proyecto web desarrollado con **HTML5, CSS3 y JavaScript puro** (con FontAwesome únicamente para los iconos) para la marca ficticia de relojería de alta precisión **Kronos**.

La página cuenta con un diseño *mobile-first* adaptable a tres tamaños de dispositivo (móvil, tablet y escritorio) utilizando **Flexbox y Media Queries**, e incluye:

- Cabecera responsive con menú hamburguesa funcional en dispositivos móviles.
- Banner principal animado con vídeo de fondo.
- Galería responsive con 10 modelos distintos de guardatiempos.
- Sección de especificaciones técnicas con tabla HTML y bloque informativo (`<aside>`).
- Sección de mantenimiento y taller con listas ordenadas y no ordenadas.
- Sistema **CRUD completo** (Crear, Leer, Actualizar y Eliminar) para gestionar el inventario de relojes con validación de formulario en JavaScript y persistencia en formato **JSON** mediante `localStorage`.
- Pie de página responsive.

## Agradecimientos

- A **Tiburcio Cruz**, profesor del módulo, por las guías de clase y el seguimiento del proyecto.
- A **PLD Space** y al diseño de referencia en **Dribbble** por la inspiración visual del estilo minimalista oscuro y dorado.
- A **Unsplash** y **FontAwesome** por los recursos gráficos e iconos empleados.

## Autor

**Gonzalo Santana**  
Estudiante de 1.º de Desarrollo de Aplicaciones Web (DAW) - Curso 2026/2027.




<!DOCTYPE html>
<html lang="es">

<head>
    <!-- Basic meta tags -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kronos - Relojería de Precisión</title>
    <!-- FontAwesome icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <!-- Main CSS file -->
    <link rel="stylesheet" href="css/main-styles.css">
</head>

<body>

    <!-- Responsive Header with Hamburger Menu -->
    <header id="top-header" class="main-header">
        <div class="header-top">
            <div class="logo-box">
                <img src="img/brand-logo.jpg" alt="Logo de Kronos Relojería" class="logo-img">
                <span class="brand-name">KRONOS</span>
            </div>
            <button id="menu-toggle" class="menu-toggle" type="button" aria-label="Abrir menú de navegación">
                <i id="menu-icon" class="fa-solid fa-bars"></i>
            </button>
        </div>
        <nav id="main-nav" class="navbar">
            <ul class="nav-list">
                <li><a href="#hero-banner" class="nav-link"><i class="fa-solid fa-shuttle-space"></i> Inicio</a></li>
                <li><a href="#gallery-section" class="nav-link"><i class="fa-regular fa-clock"></i> Colección</a></li>
                <li><a href="#specs-section" class="nav-link"><i class="fa-solid fa-sliders"></i> Calibres</a></li>
                <li><a href="#care-section" class="nav-link"><i class="fa-solid fa-shield"></i> Taller</a></li>
                <li><a href="#crud-section" class="nav-link"><i class="fa-solid fa-list-check"></i> Inventario</a></li>
            </ul>
        </nav>
    </header>

    <!-- Main Container -->
    <main id="main-container">

        <!-- ===================================================== -->
        <!-- EXAMEN - EJERCICIO 1 (Justo debajo del header)        -->
        <!-- ===================================================== -->

        <!-- Examen Tipo 01 - Ejercicio 1: Círculo de colores -->
        <section id="exam-t1-ej1" class="exam-section">
            <h2 class="exam-title">Ejercicio 1 (Tipo 01)</h2>
            <div id="exam-t1-circle" class="exam-circle"></div>
            <p class="exam-text">Haz clic para cambiar el color de la caja:</p>
            <div class="exam-btn-group">
                <button type="button" id="exam-btn-verde" class="exam-btn">Verde</button>
                <button type="button" id="exam-btn-azul" class="exam-btn">Azul</button>
                <button type="button" id="exam-btn-rojo" class="exam-btn">Rojo</button>
            </div>
        </section>

        <!-- Examen Tipo 02 - Ejercicio 1: Caja y sección blanco/verde -->
        <section id="exam-t2-ej1" class="exam-section">
            <h2 class="exam-title">Ejercicio 1 (Tipo 02)</h2>
            <div id="exam-t2-box" class="exam-box"></div>
            <p class="exam-text">Haz clic para cambiar el color de la caja y de la sección:</p>
            <div class="exam-btn-group">
                <button type="button" id="exam-btn-cambiar" class="exam-btn">Cambiar</button>
            </div>
        </section>

        <!-- Section 1: Animated Hero Banner -->
        <section id="hero-banner" class="hero-section">
            <video class="hero-video" autoplay muted loop playsinline>
                <source src="img/hero-banner.mp4" type="video/mp4">
            </video>
            <article class="hero-content">
                <h1 class="hero-title">INGENIERÍA DEL TIEMPO</h1>
                <p class="hero-text">Precisión mecánica inspirada en la tecnología aeroespacial.</p>
                <a href="#gallery-section" class="gold-button">EXPLORAR MODELOS</a>
            </article>
        </section>

        <!-- Mandatory Gallery: 10 Different Images -->
        <section id="gallery-section" class="page-section">
            <h2 class="section-title">COLECCIÓN DE 10 GUARDATIEMPOS</h2>
            <div class="gallery-container">
                <article class="watch-card">
                    <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" alt="Reloj Kronos One" class="watch-img">
                    <h3 class="watch-name">Kronos One</h3>
                </article>
                <article class="watch-card">
                    <img src="https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400" alt="Reloj Kronos Classic" class="watch-img">
                    <h3 class="watch-name">Kronos Classic</h3>
                </article>
                <article class="watch-card">
                    <img src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=400" alt="Reloj Kronos Aero" class="watch-img">
                    <h3 class="watch-name">Kronos Aero</h3>
                </article>
                <article class="watch-card">
                    <img src="https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400" alt="Reloj Kronos Dark" class="watch-img">
                    <h3 class="watch-name">Kronos Dark</h3>
                </article>
                <article class="watch-card">
                    <img src="https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=400" alt="Reloj Kronos Gold" class="watch-img">
                    <h3 class="watch-name">Kronos Gold</h3>
                </article>
                <article class="watch-card">
                    <img src="https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400" alt="Reloj Kronos Gear" class="watch-img">
                    <h3 class="watch-name">Kronos Gear</h3>
                </article>
                <article class="watch-card">
                    <img src="https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=400" alt="Reloj Kronos Tiburcio" class="watch-img">
                    <h3 class="watch-name">Kronos Tiburcio</h3>
                </article>
                <article class="watch-card">
                    <img src="https://images.unsplash.com/photo-1526045431048-f857369baa09?w=400" alt="Reloj Kronos Pocket" class="watch-img">
                    <h3 class="watch-name">Kronos Pocket</h3>
                </article>
                <article class="watch-card">
                    <img src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=400" alt="Reloj Kronos Silver" class="watch-img">
                    <h3 class="watch-name">Kronos Silver</h3>
                </article>
                <article class="watch-card">
                    <img src="https://images.unsplash.com/photo-1622434641406-a158123450f9?w=400" alt="Reloj Kronos Sport" class="watch-img">
                    <h3 class="watch-name">Kronos Sport</h3>
                </article>
            </div>
        </section>

        <!-- Section 2: Technical Specs with HTML Table -->
        <section id="specs-section" class="page-section">
            <h2 class="section-title">ESPECIFICACIONES TÉCNICAS</h2>
            <div class="specs-container">
                <article class="table-box">
                    <h3 class="box-subtitle"><i class="fa-solid fa-gears"></i> Tabla de Calibres</h3>
                    <div class="table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Modelo</th>
                                    <th>Movimiento</th>
                                    <th>Reserva</th>
                                    <th>Sumergible</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Calibre K-01</td>
                                    <td>Automático</td>
                                    <td>48 horas</td>
                                    <td>100 metros</td>
                                </tr>
                                <tr>
                                    <td>Calibre K-02</td>
                                    <td>Manual</td>
                                    <td>72 horas</td>
                                    <td>50 metros</td>
                                </tr>
                                <tr>
                                    <td>Calibre K-03</td>
                                    <td>Tourbillon</td>
                                    <td>96 horas</td>
                                    <td>300 metros</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </article>
                <aside class="info-aside">
                    <h3 class="box-subtitle"><i class="fa-solid fa-award"></i> Certificación</h3>
                    <p>Todos nuestros relojes superan pruebas de presión y gravedad en cámara de vacío.</p>
                </aside>
            </div>
        </section>

        <!-- Section 3: Workshop & Lists -->
        <section id="care-section" class="page-section banner-section">
            <video class="section-bg" autoplay muted loop playsinline>
                <source src="img/workshop-banner.mp4" type="video/mp4">
            </video>
            <h2 class="section-title">MANTENIMIENTO Y TALLER</h2>
            <div class="care-container">
                <article class="list-box">
                    <h3 class="box-subtitle"><i class="fa-solid fa-check"></i> Proceso de Revisión</h3>
                    <ol class="simple-list">
                        <li>Desmontaje completo del mecanismo.</li>
                        <li>Limpieza por ultrasonidos.</li>
                        <li>Engrase y control de precisión.</li>
                    </ol>
                </article>
                <article class="list-box">
                    <h3 class="box-subtitle"><i class="fa-solid fa-wrench"></i> Materiales Empleados</h3>
                    <ul class="simple-list">
                        <li>Titanio de grado aeroespacial.</li>
                        <li>Cristal de zafiro antirreflejos.</li>
                        <li>Oro cepillado de 18 quilates.</li>
                    </ul>
                </article>
            </div>
        </section>

        <!-- Section 4: Watch Inventory CRUD with JSON Storage & Validation -->
        <section id="crud-section" class="page-section">
            <h2 class="section-title">GESTIÓN DE INVENTARIO KRONOS</h2>
            <div class="crud-wrapper">
                <!-- Form for Create & Update -->
                <article class="form-box">
                    <h3 id="form-title" class="box-subtitle"><i class="fa-solid fa-plus"></i> Añadir Reloj al Catálogo</h3>
                    <form id="watch-form" class="watch-form" novalidate>
                        <div class="form-group">
                            <label for="watch-model" class="form-label">Nombre del modelo</label>
                            <input type="text" id="watch-model" name="watch-model" class="form-input" placeholder="Ej. Kronos Eclipse">
                            <span id="model-error" class="error-message"></span>
                        </div>

                        <div class="form-group">
                            <label for="watch-movement" class="form-label">Tipo de movimiento</label>
                            <select id="watch-movement" name="watch-movement" class="form-input">
                                <option value="">Selecciona un movimiento</option>
                                <option value="Automático">Automático</option>
                                <option value="Manual">Manual</option>
                                <option value="Tourbillon">Tourbillon</option>
                                <option value="Cuarzo de precisión">Cuarzo de precisión</option>
                            </select>
                            <span id="movement-error" class="error-message"></span>
                        </div>

                        <div class="form-group">
                            <label for="watch-price" class="form-label">Precio (€)</label>
                            <input type="number" id="watch-price" name="watch-price" class="form-input" placeholder="Ej. 3500">
                            <span id="price-error" class="error-message"></span>
                        </div>

                        <div class="form-group">
                            <label for="watch-depth" class="form-label">Resistencia al agua (metros)</label>
                            <input type="number" id="watch-depth" name="watch-depth" class="form-input" placeholder="Ej. 100">
                            <span id="depth-error" class="error-message"></span>
                        </div>

                        <div class="form-actions">
                            <button id="submit-button" type="submit" class="gold-button form-button">Añadir reloj</button>
                            <button id="cancel-button" type="button" class="secondary-button hidden">Cancelar edición</button>
                        </div>
                    </form>
                </article>

                <!-- Dynamic List for Read, Update & Delete -->
                <div class="inventory-box">
                    <h3 class="box-subtitle"><i class="fa-solid fa-boxes-stacked"></i> Relojes Registrados</h3>
                    <div id="watch-list" class="crud-list"></div>
                </div>
            </div>
        </section>

        <!-- ===================================================== -->
        <!-- EXAMEN - EJERCICIO 2 (Justo antes del footer)         -->
        <!-- ===================================================== -->

        <!-- Examen Tipo 01 - Ejercicio 2: Frases célebres y likes -->
        <section id="exam-t1-ej2" class="exam-section">
            <h2 class="exam-title">Ejercicio 2 (Tipo 01)</h2>
            <p class="exam-text">(Los botones + y - añaden/quitan likes)</p>
            <div id="exam-phrases-list" class="exam-list"></div>
        </section>

        <!-- Examen Tipo 02 - Ejercicio 2: Equipos de fútbol y puntos -->
        <section id="exam-t2-ej2" class="exam-section">
            <h2 class="exam-title">Ejercicio 2 (Tipo 02)</h2>
            <form id="exam-team-form" class="exam-form" novalidate>
                <div class="exam-form-group">
                    <label for="exam-team-input">Equipo:</label>
                    <input type="text" id="exam-team-input" name="team" class="exam-input">
                </div>
                <div class="exam-form-group">
                    <label for="exam-points-input">Puntos:</label>
                    <input type="number" id="exam-points-input" name="points" class="exam-input">
                </div>
                <button type="submit" class="exam-btn">Añadir Equipo</button>
            </form>
            <div id="exam-teams-list" class="exam-list"></div>
        </section>

    </main>

    <!-- Responsive Footer -->
    <footer id="bottom-footer" class="main-footer">
        <div class="footer-box">
            <p><i class="fa-regular fa-copyright"></i> 2026 Kronos Relojería - Las Palmas</p>
        </div>
        <div class="footer-box">
            <p>
                Inspiración: PLD Space y
                <a href="https://dribbble.com/shots/23865614-Luxury-Watch-E-Commerce-Website-Design" class="footer-link" target="_blank" rel="noopener noreferrer">
                    Diseño concreto de Dribbble
                </a>
            </p>
        </div>
        <div class="footer-box">
            <a href="https://instagram.com" class="social-icon" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Kronos">
                <i class="fa-brands fa-instagram"></i>
            </a>
            <a href="https://youtube.com" class="social-icon" target="_blank" rel="noopener noreferrer" aria-label="YouTube de Kronos">
                <i class="fa-brands fa-youtube"></i>
            </a>
        </div>
    </footer>

    <!-- Main JavaScript file -->
    <script src="js/main-script.js"></script>
</body>

</html>
-------------------------------------
/* Basic Reset */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #141414;
    color: #f0f0f0;
}

a {
    text-decoration: none;
    color: #f0f0f0;
}

/* =====================================================
1. HEADER & HAMBURGER MENU (Mobile First -> Tablet -> Desktop)
   ===================================================== */
.main-header {
    background-color: #0d0d0d;
    border-bottom: 1px solid #d4af37;
    padding: 15px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;
}

.header-top {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo-box {
    display: flex;
    align-items: center;
    gap: 12px;
}

.logo-img {
    width: 45px;
    height: 45px;
    border-radius: 50%;
    object-fit: cover;
}

.brand-name {
    font-size: 20px;
    font-weight: bold;
    color: #d4af37;
    letter-spacing: 3px;
}

.menu-toggle {
    background-color: transparent;
    border: 1px solid #d4af37;
    color: #d4af37;
    font-size: 20px;
    padding: 8px 12px;
    cursor: pointer;
    transition: 0.3s;
}

.menu-toggle:hover {
    background-color: #d4af37;
    color: #141414;
}

.navbar {
    display: none;
    width: 100%;
}

.navbar.nav-open {
    display: block;
}

.nav-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding-top: 10px;
}

.nav-link {
    transition: 0.3s;
}

.nav-link:hover {
    color: #d4af37;
}

/* =====================================================
2. ANIMATED BANNER - HERO (Section 1)
   ===================================================== */
.hero-section {
    position: relative;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 20px;
    overflow: hidden;
}

.hero-video {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.35;
    z-index: -1;
}

.hero-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    animation: fade-up 1.5s ease-out;
}

@keyframes fade-up {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.hero-title {
    font-size: 32px;
    letter-spacing: 4px;
    color: #d4af37;
}

.gold-button {
    background-color: transparent;
    border: 1px solid #d4af37;
    color: #d4af37;
    padding: 12px 25px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

.gold-button:hover {
    background-color: #d4af37;
    color: #141414;
}

/* =====================================================
3. COMMON SECTIONS & 10-IMAGE GALLERY
   ===================================================== */
.page-section {
    min-height: 100vh;
    padding: 60px 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-top: 1px solid #262626;
}

.banner-section {
    position: relative;
    overflow: hidden;
}

.section-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.25;
    z-index: 0;
}

.banner-section .section-title,
.banner-section .care-container {
    position: relative;
    z-index: 1;
}

.section-title {
    color: #d4af37;
    letter-spacing: 2px;
    margin-bottom: 40px;
    text-align: center;
}

.gallery-container {
    display: flex;
    flex-direction: column;
    gap: 20px;
    width: 100%;
    max-width: 1100px;
}

.watch-card {
    background-color: #1f1f1f;
    border: 1px solid #333333;
    padding: 15px;
    text-align: center;
    transition: 0.3s;
}

.watch-card:hover {
    border-color: #d4af37;
    transform: scale(1.04);
}

.watch-img {
    width: 100%;
    height: 200px;
    object-fit: cover;
}

.watch-name {
    margin-top: 12px;
    font-size: 16px;
    color: #d4af37;
}

/* =====================================================
4. SPECS TABLE & CARE LISTS (Sections 2 and 3)
   ===================================================== */
.specs-container,
.care-container {
    display: flex;
    flex-direction: column;
    gap: 25px;
    width: 100%;
    max-width: 900px;
}

.table-box,
.info-aside,
.list-box {
    background-color: #1f1f1f;
    border: 1px solid #333333;
    padding: 25px;
    flex: 1;
}

.table-wrapper {
    width: 100%;
    overflow-x: auto;
}

.box-subtitle {
    color: #d4af37;
    margin-bottom: 15px;
}

.data-table {
    width: 100%;
    border-collapse: collapse;
}

.data-table th,
.data-table td {
    border: 1px solid #444444;
    padding: 10px;
    text-align: left;
}

.data-table th {
    background-color: #d4af37;
    color: #141414;
}

.simple-list {
    padding-left: 20px;
    line-height: 2;
}

/* =====================================================
5. CRUD SECTION (Section 4)
   ===================================================== */
.crud-wrapper {
    display: flex;
    flex-direction: column;
    gap: 30px;
    width: 100%;
    max-width: 1100px;
}

.form-box,
.inventory-box {
    background-color: #1f1f1f;
    border: 1px solid #333333;
    padding: 25px;
}

.watch-form {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.form-label {
    font-size: 14px;
    color: #d4af37;
    font-weight: bold;
}

.form-input {
    background-color: #141414;
    border: 1px solid #444444;
    color: #f0f0f0;
    padding: 10px;
    font-size: 14px;
}

.form-input:focus {
    outline: none;
    border-color: #d4af37;
}

.input-error {
    border-color: #e74c3c;
}

.error-message {
    color: #e74c3c;
    font-size: 12px;
    min-height: 16px;
}

.form-actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 5px;
}

.form-button {
    width: 100%;
}

.secondary-button {
    background-color: transparent;
    border: 1px solid #888888;
    color: #f0f0f0;
    padding: 12px 25px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

.secondary-button:hover {
    background-color: #333333;
}

.hidden {
    display: none;
}

.crud-list {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.crud-card {
    background-color: #141414;
    border: 1px solid #333333;
    padding: 18px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 12px;
}

.crud-card:hover {
    border-color: #d4af37;
}

.crud-card-title {
    color: #d4af37;
    font-size: 18px;
}

.crud-card-detail {
    font-size: 14px;
    color: #dddddd;
}

.crud-card-actions {
    display: flex;
    gap: 10px;
    margin-top: 8px;
}

.action-button {
    flex: 1;
    padding: 8px 12px;
    border: 1px solid #d4af37;
    background-color: transparent;
    color: #d4af37;
    cursor: pointer;
    font-weight: bold;
    transition: 0.3s;
}

.action-button:hover {
    background-color: #d4af37;
    color: #141414;
}

.delete-button {
    border-color: #e74c3c;
    color: #e74c3c;
}

.delete-button:hover {
    background-color: #e74c3c;
    color: #f0f0f0;
}

.empty-message {
    color: #aaaaaa;
    text-align: center;
    padding: 20px;
}

/* =====================================================
6. FOOTER
   ===================================================== */
.main-footer {
    background-color: #0d0d0d;
    border-top: 1px solid #d4af37;
    padding: 30px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;
    text-align: center;
}

.footer-link {
    color: #d4af37;
    text-decoration: underline;
}

.social-icon {
    font-size: 20px;
    margin: 0 10px;
    color: #d4af37;
}

/* =====================================================
7. MEDIA QUERIES (Tablet: 768px | Desktop: 1024px)
   ===================================================== */

/* Device Size 2: TABLET */
@media (min-width: 768px) {
    .header-top {
        justify-content: center;
    }

    .menu-toggle {
        display: none;
    }

    .navbar {
        display: block;
    }

    .nav-list {
        flex-direction: row;
        justify-content: center;
        gap: 25px;
        padding-top: 0;
    }

    .gallery-container {
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
    }

    .watch-card {
        width: 47%;
    }

    .care-container {
        flex-direction: row;
    }

    .form-actions {
        flex-direction: row;
    }

    .crud-list {
        flex-direction: row;
        flex-wrap: wrap;
    }

    .crud-card {
        width: 48%;
    }

    .main-footer {
        flex-direction: row;
        justify-content: space-around;
        flex-wrap: wrap;
    }
}

/* Device Size 3: DESKTOP */
@media (min-width: 1024px) {
    .main-header {
        flex-direction: row;
        justify-content: space-between;
        padding: 15px 50px;
    }

    .header-top {
        width: auto;
    }

    .navbar {
        width: auto;
    }

    .hero-title {
        font-size: 48px;
    }

    .watch-card {
        width: 18%;
    }

    .specs-container,
    .care-container {
        flex-direction: row;
        max-width: 1100px;
        gap: 35px;
    }

    .crud-wrapper {
        flex-direction: row;
        align-items: flex-start;
    }

    .form-box {
        flex: 1;
    }

    .inventory-box {
        flex: 2;
    }

    .crud-card {
        width: 48%;
    }

    .main-footer {
        justify-content: space-between;
        padding: 30px 50px;
    }
}

/* =====================================================
8. EXAM EXERCISES (UT2 - Entrega 2)
   ===================================================== */
.exam-section {
    background-color: #ffffff;
    color: #000000;
    font-family: "Times New Roman", Times, serif;
    padding: 40px 20px;
    text-align: center;
    border-bottom: 2px solid #cccccc;
}

.exam-title {
    font-size: 2rem;
    margin-bottom: 15px;
}

.exam-text {
    font-weight: bold;
    margin-bottom: 15px;
}

.exam-btn-group {
    display: flex;
    justify-content: center;
    gap: 10px;
    flex-wrap: wrap;
}

.exam-btn {
    padding: 6px 16px;
    font-size: 0.95rem;
    cursor: pointer;
    background-color: #efefef;
    color: #000000;
    border: 1px solid #767676;
    border-radius: 3px;
}

.exam-btn:hover {
    background-color: #e0e0e0;
}

/* Tipo 01 - Ejercicio 1: Círculo */
.exam-circle {
    width: 110px;
    height: 110px;
    border-radius: 50%;
    background-color: green;
    border: 1px solid #333333;
    margin: 20px auto;
}

/* Tipo 02 - Ejercicio 1: Caja con border-radius: 10px */
.exam-box {
    width: 110px;
    height: 110px;
    border-radius: 10px;
    background-color: green;
    margin: 25px auto;
}

/* Tipo 01 y Tipo 02 - Ejercicio 2: Tarjetas y formulario */
.exam-list {
    margin-top: 20px;
}

.exam-card {
    background-color: #00ffff;
    color: #000000;
    border: 1px solid #222222;
    border-radius: 10px;
    padding: 15px;
    margin: 15px auto;
    max-width: 650px;
}

.exam-card p {
    margin-bottom: 8px;
}

.exam-like-btn {
    width: 45px;
    padding: 3px 0;
    margin: 0 4px;
    cursor: pointer;
    background-color: #efefef;
    color: #000000;
    border: 1px solid #767676;
    border-radius: 3px;
}

.exam-form {
    margin: 20px auto;
    max-width: 320px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}

.exam-form-group {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
}

.exam-input {
    flex: 1;
    padding: 5px;
    border: 1px solid #767676;
}
-------------------------------------------ç
/* =====================================================
   CONSTANTS (UPPER_SNAKE_CASE)
   ===================================================== */
const STORAGE_KEY = "kronos_watch_inventory";

const DEFAULT_WATCHES = [
    {
        id: 1,
        model: "Kronos One",
        movement: "Automático",
        price: 2850,
        depth: 100
    },
    {
        id: 2,
        model: "Kronos Aero",
        movement: "Tourbillon",
        price: 7400,
        depth: 300
    },
    {
        id: 3,
        model: "Kronos Classic",
        movement: "Manual",
        price: 1950,
        depth: 50
    }
];

/* DOM Elements */
const MENU_TOGGLE = document.getElementById("menu-toggle");
const MENU_ICON = document.getElementById("menu-icon");
const MAIN_NAV = document.getElementById("main-nav");
const NAV_LINKS = document.querySelectorAll(".nav-link");

const WATCH_FORM = document.getElementById("watch-form");
const FORM_TITLE = document.getElementById("form-title");
const MODEL_INPUT = document.getElementById("watch-model");
const MOVEMENT_INPUT = document.getElementById("watch-movement");
const PRICE_INPUT = document.getElementById("watch-price");
const DEPTH_INPUT = document.getElementById("watch-depth");

const MODEL_ERROR = document.getElementById("model-error");
const MOVEMENT_ERROR = document.getElementById("movement-error");
const PRICE_ERROR = document.getElementById("price-error");
const DEPTH_ERROR = document.getElementById("depth-error");

const SUBMIT_BUTTON = document.getElementById("submit-button");
const CANCEL_BUTTON = document.getElementById("cancel-button");
const WATCH_LIST_CONTAINER = document.getElementById("watch-list");

/* =====================================================
   STATE VARIABLES (camelCase)
   ===================================================== */
let watchList = loadWatchesFromStorage();
let editingWatchId = null;

/* =====================================================
   1. RESPONSIVE HAMBURGER MENU
   ===================================================== */
function toggleMobileMenu() {
    MAIN_NAV.classList.toggle("nav-open");

    if (MAIN_NAV.classList.contains("nav-open")) {
        MENU_ICON.classList.remove("fa-bars");
        MENU_ICON.classList.add("fa-xmark");
    } else {
        MENU_ICON.classList.remove("fa-xmark");
        MENU_ICON.classList.add("fa-bars");
    }
}

function closeMobileMenu() {
    MAIN_NAV.classList.remove("nav-open");
    MENU_ICON.classList.remove("fa-xmark");
    MENU_ICON.classList.add("fa-bars");
}

/* =====================================================
   2. JSON STORAGE HELPERS (localStorage)
   ===================================================== */
function loadWatchesFromStorage() {
    let savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
        return JSON.parse(savedData);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_WATCHES));
    return DEFAULT_WATCHES;
}

function saveWatchesToStorage() {
    let jsonData = JSON.stringify(watchList);
    localStorage.setItem(STORAGE_KEY, jsonData);
}

/* =====================================================
   3. FORM VALIDATION
   ===================================================== */
function clearValidationErrors() {
    MODEL_ERROR.textContent = "";
    MOVEMENT_ERROR.textContent = "";
    PRICE_ERROR.textContent = "";
    DEPTH_ERROR.textContent = "";

    MODEL_INPUT.classList.remove("input-error");
    MOVEMENT_INPUT.classList.remove("input-error");
    PRICE_INPUT.classList.remove("input-error");
    DEPTH_INPUT.classList.remove("input-error");
}

function validateWatchForm() {
    clearValidationErrors();

    let isValid = true;
    let modelValue = MODEL_INPUT.value.trim();
    let movementValue = MOVEMENT_INPUT.value.trim();
    let priceValue = Number(PRICE_INPUT.value);
    let depthValue = Number(DEPTH_INPUT.value);

    if (modelValue.length < 3) {
        MODEL_ERROR.textContent = "El modelo debe tener al menos 3 caracteres.";
        MODEL_INPUT.classList.add("input-error");
        isValid = false;
    }

    if (movementValue === "") {
        MOVEMENT_ERROR.textContent = "Debes seleccionar un tipo de movimiento.";
        MOVEMENT_INPUT.classList.add("input-error");
        isValid = false;
    }

    if (PRICE_INPUT.value.trim() === "" || isNaN(priceValue) || priceValue <= 0) {
        PRICE_ERROR.textContent = "Introduce un precio válido mayor que 0.";
        PRICE_INPUT.classList.add("input-error");
        isValid = false;
    }

    if (DEPTH_INPUT.value.trim() === "" || isNaN(depthValue) || depthValue < 0) {
        DEPTH_ERROR.textContent = "Introduce una resistencia válida en metros (0 o más).";
        DEPTH_INPUT.classList.add("input-error");
        isValid = false;
    }

    return isValid;
}

/* =====================================================
   4. CRUD OPERATIONS (Read, Create, Update, Delete)
   ===================================================== */

/* READ: Render watches into the DOM */
function renderWatches() {
    WATCH_LIST_CONTAINER.innerHTML = "";

    if (watchList.length === 0) {
        let emptyText = document.createElement("p");
        emptyText.className = "empty-message";
        emptyText.textContent = "No hay relojes registrados en el inventario.";
        WATCH_LIST_CONTAINER.appendChild(emptyText);
        return;
    }

    for (let i = 0; i < watchList.length; i++) {
        let currentWatch = watchList[i];
        let card = document.createElement("article");
        card.className = "crud-card";

        card.innerHTML = `
            <div>
                <h4 class="crud-card-title">${currentWatch.model}</h4>
                <p class="crud-card-detail"><strong>Movimiento:</strong> ${currentWatch.movement}</p>
                <p class="crud-card-detail"><strong>Precio:</strong> ${currentWatch.price} €</p>
                <p class="crud-card-detail"><strong>Sumergible:</strong> ${currentWatch.depth} metros</p>
            </div>
            <div class="crud-card-actions">
                <button type="button" class="action-button edit-button" data-id="${currentWatch.id}">
                    <i class="fa-solid fa-pen"></i> Editar
                </button>
                <button type="button" class="action-button delete-button" data-id="${currentWatch.id}">
                    <i class="fa-solid fa-trash"></i> Eliminar
                </button>
            </div>
        `;

        WATCH_LIST_CONTAINER.appendChild(card);
    }

    attachCardEvents();
}

/* Attach click events to Edit and Delete buttons */
function attachCardEvents() {
    let editButtons = document.querySelectorAll(".edit-button");
    let deleteButtons = document.querySelectorAll(".delete-button");

    for (let i = 0; i < editButtons.length; i++) {
        editButtons[i].addEventListener("click", function () {
            let watchId = Number(this.getAttribute("data-id"));
            startEditWatch(watchId);
        });
    }

    for (let i = 0; i < deleteButtons.length; i++) {
        deleteButtons[i].addEventListener("click", function () {
            let watchId = Number(this.getAttribute("data-id"));
            deleteWatch(watchId);
        });
    }
}

/* CREATE & UPDATE: Handle form submission */
function handleFormSubmit(event) {
    event.preventDefault();

    if (!validateWatchForm()) {
        return;
    }

    let modelValue = MODEL_INPUT.value.trim();
    let movementValue = MOVEMENT_INPUT.value.trim();
    let priceValue = Number(PRICE_INPUT.value);
    let depthValue = Number(DEPTH_INPUT.value);

    if (editingWatchId === null) {
        /* CREATE */
        let newWatch = {
            id: Date.now(),
            model: modelValue,
            movement: movementValue,
            price: priceValue,
            depth: depthValue
        };
        watchList.push(newWatch);
    } else {
        /* UPDATE */
        for (let i = 0; i < watchList.length; i++) {
            if (watchList[i].id === editingWatchId) {
                watchList[i].model = modelValue;
                watchList[i].movement = movementValue;
                watchList[i].price = priceValue;
                watchList[i].depth = depthValue;
                break;
            }
        }
    }

    saveWatchesToStorage();
    resetFormState();
    renderWatches();
}

/* UPDATE helper: Load selected watch into form */
function startEditWatch(watchId) {
    let selectedWatch = null;

    for (let i = 0; i < watchList.length; i++) {
        if (watchList[i].id === watchId) {
            selectedWatch = watchList[i];
            break;
        }
    }

    if (!selectedWatch) {
        return;
    }

    editingWatchId = selectedWatch.id;
    MODEL_INPUT.value = selectedWatch.model;
    MOVEMENT_INPUT.value = selectedWatch.movement;
    PRICE_INPUT.value = selectedWatch.price;
    DEPTH_INPUT.value = selectedWatch.depth;

    FORM_TITLE.innerHTML = '<i class="fa-solid fa-pen"></i> Modificar Reloj';
    SUBMIT_BUTTON.textContent = "Guardar cambios";
    CANCEL_BUTTON.classList.remove("hidden");
    clearValidationErrors();
}

/* DELETE: Remove watch by id */
function deleteWatch(watchId) {
    let updatedList = [];

    for (let i = 0; i < watchList.length; i++) {
        if (watchList[i].id !== watchId) {
            updatedList.push(watchList[i]);
        }
    }

    watchList = updatedList;

    if (editingWatchId === watchId) {
        resetFormState();
    }

    saveWatchesToStorage();
    renderWatches();
}

function resetFormState() {
    editingWatchId = null;
    WATCH_FORM.reset();
    clearValidationErrors();
    FORM_TITLE.innerHTML = '<i class="fa-solid fa-plus"></i> Añadir Reloj al Catálogo';
    SUBMIT_BUTTON.textContent = "Añadir reloj";
    CANCEL_BUTTON.classList.add("hidden");
}

/* =====================================================
   5. INITIALIZATION & EVENT LISTENERS (KRONOS)
   ===================================================== */
MENU_TOGGLE.addEventListener("click", toggleMobileMenu);

for (let i = 0; i < NAV_LINKS.length; i++) {
    NAV_LINKS[i].addEventListener("click", closeMobileMenu);
}

WATCH_FORM.addEventListener("submit", handleFormSubmit);
CANCEL_BUTTON.addEventListener("click", resetFormState);

renderWatches();

/* =====================================================
   6. EXAM EXERCISES (UT2 - Entrega 2)
   ===================================================== */

/* --- EXAMEN TIPO 01 - EJERCICIO 1: Círculo de colores --- */
const EXAM_CIRCLE = document.getElementById("exam-t1-circle");
const EXAM_BTN_VERDE = document.getElementById("exam-btn-verde");
const EXAM_BTN_AZUL = document.getElementById("exam-btn-azul");
const EXAM_BTN_ROJO = document.getElementById("exam-btn-rojo");

EXAM_BTN_VERDE.addEventListener("click", function () {
    EXAM_CIRCLE.style.backgroundColor = "green";
    console.log("Se pulsó el botón Verde");
});

EXAM_BTN_AZUL.addEventListener("click", function () {
    EXAM_CIRCLE.style.backgroundColor = "blue";
    console.log("Se pulsó el botón Azul");
});

EXAM_BTN_ROJO.addEventListener("click", function () {
    EXAM_CIRCLE.style.backgroundColor = "red";
    console.log("Se pulsó el botón Rojo");
});

/* --- EXAMEN TIPO 02 - EJERCICIO 1: Alternar blanco y verde --- */
const EXAM_T2_SECTION = document.getElementById("exam-t2-ej1");
const EXAM_T2_BOX = document.getElementById("exam-t2-box");
const EXAM_BTN_CAMBIAR = document.getElementById("exam-btn-cambiar");
let isExamBgGreen = false;

EXAM_BTN_CAMBIAR.addEventListener("click", function () {
    if (!isExamBgGreen) {
        EXAM_T2_SECTION.style.backgroundColor = "green";
        EXAM_T2_BOX.style.backgroundColor = "white";
        console.log("Se pulsó el botón para cambiar el color del fondo a green");
        isExamBgGreen = true;
    } else {
        EXAM_T2_SECTION.style.backgroundColor = "white";
        EXAM_T2_BOX.style.backgroundColor = "green";
        console.log("Se pulsó el botón para cambiar el color del fondo a white");
        isExamBgGreen = false;
    }
});

/* --- EXAMEN TIPO 01 - EJERCICIO 2: Frases célebres y likes --- */
const EXAM_PHRASES = [
    { phrase: "Más vale pájaro en mano que ciento volando", likes: 1 },
    { phrase: "Más vale prevenir que curar", likes: 2 },
    { phrase: "Es más sabio el diablo por viejo que por sabio", likes: 3 }
];

const EXAM_PHRASES_CONTAINER = document.getElementById("exam-phrases-list");

function renderExamPhrases() {
    EXAM_PHRASES_CONTAINER.innerHTML = "";

    for (let i = 0; i < EXAM_PHRASES.length; i++) {
        let item = EXAM_PHRASES[i];
        let card = document.createElement("div");
        card.className = "exam-card";

        let phraseText = document.createElement("p");
        phraseText.textContent = item.phrase;

        let likesText = document.createElement("p");
        likesText.textContent = "(" + item.likes + " likes)";

        let btnPlus = document.createElement("button");
        btnPlus.type = "button";
        btnPlus.className = "exam-like-btn";
        btnPlus.textContent = "+";
        btnPlus.addEventListener("click", function () {
            console.log("Se pulsó el botón + de la frase " + i);
            EXAM_PHRASES[i].likes++;
            renderExamPhrases();
        });

        let btnMinus = document.createElement("button");
        btnMinus.type = "button";
        btnMinus.className = "exam-like-btn";
        btnMinus.textContent = "-";
        btnMinus.addEventListener("click", function () {
            console.log("Se pulsó el botón - de la frase " + i);
            if (EXAM_PHRASES[i].likes > 0) {
                EXAM_PHRASES[i].likes--;
            }
            renderExamPhrases();
        });

        card.appendChild(phraseText);
        card.appendChild(likesText);
        card.appendChild(btnPlus);
        card.appendChild(btnMinus);
        EXAM_PHRASES_CONTAINER.appendChild(card);
    }
}

renderExamPhrases();

/* --- EXAMEN TIPO 02 - EJERCICIO 2: Equipos de fútbol y puntos --- */
const EXAM_TEAMS = [
    { team: "UD Las Palmas", points: 30 },
    { team: "Real Madrid", points: 25 },
    { team: "Barcelona", points: 20 }
];

const EXAM_TEAMS_CONTAINER = document.getElementById("exam-teams-list");
const EXAM_TEAM_FORM = document.getElementById("exam-team-form");
const EXAM_TEAM_INPUT = document.getElementById("exam-team-input");
const EXAM_POINTS_INPUT = document.getElementById("exam-points-input");

function renderExamTeams() {
    EXAM_TEAMS_CONTAINER.innerHTML = "";

    for (let i = 0; i < EXAM_TEAMS.length; i++) {
        let item = EXAM_TEAMS[i];
        let card = document.createElement("div");
        card.className = "exam-card";

        let nameText = document.createElement("p");
        nameText.textContent = item.team;

        let pointsText = document.createElement("p");
        pointsText.textContent = "(" + item.points + " puntos)";

        card.appendChild(nameText);
        card.appendChild(pointsText);
        EXAM_TEAMS_CONTAINER.appendChild(card);
    }
}

EXAM_TEAM_FORM.addEventListener("submit", function (event) {
    event.preventDefault();

    let teamName = EXAM_TEAM_INPUT.value.trim();
    let teamPoints = EXAM_POINTS_INPUT.value.trim();

    if (teamName === "" || teamPoints === "") {
        console.log("Faltan datos");
        return;
    }

    EXAM_TEAMS.push({
        team: teamName,
        points: Number(teamPoints)
    });

    console.log("Se ha añadido el equipo: " + teamName + " (" + teamPoints + " puntos)");
    renderExamTeams();
    EXAM_TEAM_FORM.reset();
});

renderExamTeams();
