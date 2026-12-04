// ============================================
// INTERNSHIP BOARD - API INTEGRATION
// ============================================

const API_URL = "http://localhost:3000/api/internships";

let currentPage = 1;
const limit = 6;  // ✅ SIX ITEMS PER PAGE = 2 PAGES FOR 12 ITEMS

let currentInternships = [];
let selectedInternship = null;

// ============================================
// DOM ELEMENTS
// ============================================

const searchInput = document.getElementById("search-input");
const domainFilter = document.getElementById("domain-filter");
const modeFilter = document.getElementById("mode-filter");
const clearFilters = document.getElementById("clear-filters");

const loadingState = document.getElementById("loading-state");
const emptyState = document.getElementById("empty-state");
const errorState = document.getElementById("error-state");
const retryButton = document.getElementById("retry-button");

const internshipsList = document.getElementById("internships-list");
const pagination = document.getElementById("pagination");
const prevPage = document.getElementById("prev-page");
const pageInfo = document.getElementById("page-info");
const nextPage = document.getElementById("next-page");

const detailModal = document.getElementById("detail-modal");
const closeModal = document.getElementById("close-modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const applyBtn = document.getElementById("apply-btn");
const closeModalBtn = document.getElementById("close-modal-btn");

// ============================================
// INITIAL LOAD
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    loadInternships();
});

// ============================================
// LOAD INTERNSHIPS FROM API
// ============================================

async function loadInternships() {
    showLoading();

    try {
        const params = new URLSearchParams();
        params.append("page", currentPage);
        params.append("limit", limit);

        const search = searchInput ? searchInput.value.trim() : "";
        const domain = domainFilter ? domainFilter.value : "";
        const mode = modeFilter ? modeFilter.value : "";

        if (search) params.append("search", search);
        if (domain) params.append("domain", domain);
        if (mode) params.append("mode", mode);

        console.log(`📡 Fetching: ${API_URL}?${params.toString()}`);

        const response = await fetch(`${API_URL}?${params.toString()}`);

        if (!response.ok) {
            throw new Error(`Server returned ${response.status}`);
        }

        const result = await response.json();

        if (result.status !== "success") {
            throw new Error(result.message || "Failed to load internships");
        }

        console.log('✅ Data loaded:', result.data.length, 'internships');

        currentInternships = result.data || [];
        renderInternships(currentInternships);
        updatePagination(result.pagination);
        hideLoading();

    } catch (error) {
        console.error("❌ Error loading internships:", error);
        showError();
    }
}

// ============================================
// RENDER INTERNSHIP CARDS
// ============================================

function renderInternships(internships) {
    if (!internshipsList) return;

    internshipsList.innerHTML = "";

    if (!internships || internships.length === 0) {
        showEmpty();
        return;
    }

    hideEmpty();

    internships.forEach((internship) => {
        const card = createInternshipCard(internship);
        internshipsList.appendChild(card);
    });
}

// ============================================
// CREATE CARD - WITH YOUR BEAUTIFUL STYLING
// ============================================

function createInternshipCard(internship) {
    const card = document.createElement("article");
    card.className = "internship-card";

    card.innerHTML = `
        <div class="card-header">
            <h3 class="card-title">${escapeHTML(internship.title || "Untitled")}</h3>
        </div>

        <p class="card-company">
            <strong>${escapeHTML(internship.company || "Company")}</strong>
        </p>

        <div class="card-tags">
            <span class="tag domain">${escapeHTML(internship.domain || "General")}</span>
            <span class="tag mode">${escapeHTML(internship.mode || "Not specified")}</span>
        </div>

        ${internship.description ? `
            <p class="card-description">
                ${escapeHTML(internship.description.substring(0, 100))}...
            </p>
        ` : ''}

        <div class="card-meta">
            ${internship.location ? `
                <span class="meta-item">
                    📍 ${escapeHTML(internship.location)}
                </span>
            ` : ''}
            ${internship.stipend ? `
                <span class="meta-item">
                    💰 ${escapeHTML(internship.stipend)}
                </span>
            ` : ''}
            ${internship.openings ? `
                <span class="meta-item">
                    👥 ${internship.openings} opening${internship.openings > 1 ? 's' : ''}
                </span>
            ` : ''}
        </div>

        <div class="card-action">
            <button class="btn-primary view-details-btn" data-id="${escapeHTML(String(internship.id || ''))}">
                View Details
            </button>
        </div>
    `;

    card.querySelector(".view-details-btn").addEventListener("click", () => {
        openDetailsModal(internship);
    });

    return card;
}

// ============================================
// MODAL - YOUR BEAUTIFUL STYLING
// ============================================

function openDetailsModal(internship) {
    selectedInternship = internship;

    if (!detailModal || !modalTitle || !modalBody) return;

    modalTitle.textContent = internship.title || "Internship Details";

    modalBody.innerHTML = `
        <div class="modal-internship-details">
            <h3>${escapeHTML(internship.title || "Internship Details")}</h3>
            <p><strong>Company:</strong> ${escapeHTML(internship.company || "Not specified")}</p>
            <p><strong>Domain:</strong> ${escapeHTML(internship.domain || "Not specified")}</p>
            <p><strong>Location:</strong> ${escapeHTML(internship.location || "Not specified")}</p>
            <p><strong>Mode:</strong> ${escapeHTML(internship.mode || "Not specified")}</p>
            <p><strong>Stipend:</strong> ${escapeHTML(internship.stipend || "Not specified")}</p>
            <p><strong>Duration:</strong> ${escapeHTML(internship.duration || "Not specified")}</p>
            <p><strong>Description:</strong></p>
            <p>${escapeHTML(internship.description || "No description available.")}</p>
            ${internship.skills ? `<p><strong>Skills:</strong> ${escapeHTML(internship.skills)}</p>` : ''}
        </div>
    `;

    detailModal.showModal();
}

function closeDetailsModal() {
    if (detailModal) {
        detailModal.close();
    }
    selectedInternship = null;
}

if (closeModal) closeModal.addEventListener("click", closeDetailsModal);
if (closeModalBtn) closeModalBtn.addEventListener("click", closeDetailsModal);

window.addEventListener("click", (event) => {
    if (event.target === detailModal) closeDetailsModal();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && detailModal && detailModal.open) {
        closeDetailsModal();
    }
});

// ============================================
// SEARCH
// ============================================

if (searchInput) {
    searchInput.addEventListener("input", () => {
        currentPage = 1;
        loadInternships();
    });
}

// ============================================
// FILTERS
// ============================================

if (domainFilter) {
    domainFilter.addEventListener("change", () => {
        currentPage = 1;
        loadInternships();
    });
}

if (modeFilter) {
    modeFilter.addEventListener("change", () => {
        currentPage = 1;
        loadInternships();
    });
}

if (clearFilters) {
    clearFilters.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        if (domainFilter) domainFilter.value = "";
        if (modeFilter) modeFilter.value = "";
        currentPage = 1;
        loadInternships();
    });
}

// ============================================
// PAGINATION - 6 PER PAGE = 2 PAGES
// ============================================

function updatePagination(paginationData) {
    if (!paginationData) return;

    const totalPages = paginationData.pages || 1;
    const page = paginationData.page || currentPage;

    if (pageInfo) pageInfo.textContent = `Page ${page} of ${totalPages}`;
    if (prevPage) prevPage.disabled = page <= 1;
    if (nextPage) nextPage.disabled = page >= totalPages;

    if (pagination) {
        pagination.hidden = totalPages <= 1;
    }
}

if (prevPage) {
    prevPage.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            loadInternships();
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    });
}

if (nextPage) {
    nextPage.addEventListener("click", () => {
        currentPage++;
        loadInternships();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ============================================
// STATES
// ============================================

function showLoading() {
    if (loadingState) loadingState.hidden = false;
    if (errorState) errorState.hidden = true;
    if (emptyState) emptyState.hidden = true;
    if (internshipsList) internshipsList.hidden = true;
}

function hideLoading() {
    if (loadingState) loadingState.hidden = true;
}

function showError() {
    hideLoading();
    if (errorState) errorState.hidden = false;
    if (internshipsList) internshipsList.innerHTML = "";
    if (pagination) pagination.hidden = true;
}

function showEmpty() {
    hideLoading();
    if (emptyState) emptyState.hidden = false;
    if (internshipsList) internshipsList.innerHTML = "";
}

function hideEmpty() {
    if (emptyState) emptyState.hidden = true;
}

if (retryButton) {
    retryButton.addEventListener("click", loadInternships);
}

// ============================================
// HELPER FUNCTIONS
// ============================================

function escapeHTML(value) {
    const div = document.createElement("div");
    div.textContent = value == null ? "" : String(value);
    return div.innerHTML;
}