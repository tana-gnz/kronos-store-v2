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
   5. INITIALIZATION & EVENT LISTENERS
   ===================================================== */
MENU_TOGGLE.addEventListener("click", toggleMobileMenu);

for (let i = 0; i < NAV_LINKS.length; i++) {
    NAV_LINKS[i].addEventListener("click", closeMobileMenu);
}

WATCH_FORM.addEventListener("submit", handleFormSubmit);
CANCEL_BUTTON.addEventListener("click", resetFormState);

renderWatches();
