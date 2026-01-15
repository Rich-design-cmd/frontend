// Cars Page JavaScript
import { carsAPI } from './api.js';
import { initQRScanner } from './qr-scanner.js';

let allCars = [];
let filteredCars = [];

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    loadCars();
    initQRScanner();
    setupFilters();
    setupSearch();
});

// Load all cars
async function loadCars() {
    try {
        allCars = await carsAPI.getAll();
        filteredCars = [...allCars];
        
        // Populate filter dropdowns
        populateFilters();
        
        // Display cars
        displayCars();
        
    } catch (error) {
        console.error('Error loading cars:', error);
        document.getElementById('cars-gallery').innerHTML = `
            <div class="text-center py-12 col-span-full">
                <i class="fas fa-exclamation-circle text-4xl text-red-600 mb-4"></i>
                <p class="text-gray-600">Failed to load wirecars. Please refresh the page.</p>
            </div>
        `;
    }
}

// Populate filter dropdowns
function populateFilters() {
    // Get unique countries and cities
    const countries = [...new Set(allCars.map(car => car.country))].sort();
    const cities = [...new Set(allCars.map(car => car.city))].sort();

    // Populate country dropdown
    const countrySelect = document.getElementById('country-filter');
    countries.forEach(country => {
        const option = document.createElement('option');
        option.value = country;
        option.textContent = country;
        countrySelect.appendChild(option);
    });

    // Populate city dropdown
    const citySelect = document.getElementById('city-filter');
    cities.forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        option.textContent = city;
        citySelect.appendChild(option);
    });
}

// Setup filter event listeners
function setupFilters() {
    const countryFilter = document.getElementById('country-filter');
    const cityFilter = document.getElementById('city-filter');

    countryFilter.addEventListener('change', applyFilters);
    cityFilter.addEventListener('change', applyFilters);
}

// Setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    let searchTimeout;

    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(applyFilters, 300);
    });
}

// Apply all filters
function applyFilters() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const selectedCountry = document.getElementById('country-filter').value;
    const selectedCity = document.getElementById('city-filter').value;

    filteredCars = allCars.filter(car => {
        // Search filter
        const matchesSearch = !searchTerm || 
            car.title.toLowerCase().includes(searchTerm) ||
            car.makers.toLowerCase().includes(searchTerm) ||
            (car.description && car.description.toLowerCase().includes(searchTerm));

        // Country filter
        const matchesCountry = !selectedCountry || car.country === selectedCountry;

        // City filter
        const matchesCity = !selectedCity || car.city === selectedCity;

        return matchesSearch && matchesCountry && matchesCity;
    });

    displayCars();
}

// Display cars in gallery
function displayCars() {
    const gallery = document.getElementById('cars-gallery');
    const countDiv = document.getElementById('cars-count');

    // Update count
    countDiv.textContent = `Showing ${filteredCars.length} of ${allCars.length} wirecars`;

    if (filteredCars.length === 0) {
        gallery.innerHTML = `
            <div class="text-center py-12 col-span-full">
                <i class="fas fa-search text-6xl text-gray-300 mb-4"></i>
                <p class="text-gray-600">No wirecars found matching your criteria.</p>
                <button onclick="clearFilters()" class="mt-4 text-blue-600 hover:text-blue-800 font-medium">
                    Clear Filters
                </button>
            </div>
        `;
        return;
    }

    gallery.innerHTML = filteredCars.map(car => createCarCard(car)).join('');
}

// Create car card HTML
function createCarCard(car) {
    return `
        <a href="car-detail.html?id=${car.id}" class="block bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
            <div class="h-64 bg-gray-200 flex items-center justify-center overflow-hidden">
                ${car.images && car.images.length > 0 
                    ? `<img src="${car.images[0]}" alt="${car.title}" class="w-full h-full object-cover hover:scale-105 transition duration-300">`
                    : '<i class="fas fa-car text-6xl text-gray-400"></i>'
                }
            </div>
            <div class="p-6">
                <h3 class="text-2xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition">${car.title}</h3>
                <div class="space-y-2 text-sm text-gray-600 mb-4">
                    <div class="flex items-center">
                        <i class="fas fa-map-marker-alt w-5"></i>
                        <span>${car.city}, ${car.country}</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fas fa-calendar w-5"></i>
                        <span>Built in ${car.year_built}</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fas fa-user w-5"></i>
                        <span>${car.makers}</span>
                    </div>
                </div>
                ${car.description ? `
                    <p class="text-gray-600 text-sm line-clamp-2 mb-4">${car.description}</p>
                ` : ''}
                <div class="flex items-center justify-between">
                    <span class="text-blue-600 hover:text-blue-800 font-medium">
                        View Details <i class="fas fa-arrow-right ml-1"></i>
                    </span>
                    ${car.qr_code ? '<i class="fas fa-qrcode text-gray-400"></i>' : ''}
                </div>
            </div>
        </a>
    `;
}

// Clear all filters
window.clearFilters = function() {
    document.getElementById('search-input').value = '';
    document.getElementById('country-filter').value = '';
    document.getElementById('city-filter').value = '';
    applyFilters();
};