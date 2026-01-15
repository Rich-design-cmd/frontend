// QR Code Scanner for Wirecar Website
import { Html5Qrcode } from "html5-qrcode";
import { carsAPI } from './api.js';

let html5QrCode;
let isScanning = false;

// Initialize QR Scanner
export function initQRScanner() {
    const scanButton = document.getElementById('qr-scan-button');
    const modal = document.getElementById('qr-scanner-modal');
    const closeButton = document.getElementById('close-scanner');
    const resultDiv = document.getElementById('qr-result');

    if (!scanButton || !modal) return;

    // Open scanner modal
    scanButton.addEventListener('click', async () => {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        await startScanning();
    });

    // Close scanner
    closeButton.addEventListener('click', () => {
        stopScanning();
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
        resultDiv.textContent = '';
    });

    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            stopScanning();
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
            resultDiv.textContent = '';
        }
    });
}

// Start QR code scanning
async function startScanning() {
    if (isScanning) return;

    const resultDiv = document.getElementById('qr-result');
    
    try {
        html5QrCode = new Html5Qrcode("qr-reader");
        
        const config = {
            fps: 10,
            qrbox: { width: 250, height: 250 },
            aspectRatio: 1.0
        };

        await html5QrCode.start(
            { facingMode: "environment" },
            config,
            onScanSuccess,
            onScanFailure
        );

        isScanning = true;
        resultDiv.textContent = 'Position the QR code within the frame...';
        resultDiv.className = 'mt-4 text-center text-gray-600';

    } catch (err) {
        console.error('Error starting scanner:', err);
        resultDiv.textContent = 'Error: Unable to access camera. Please ensure you have granted camera permissions.';
        resultDiv.className = 'mt-4 text-center text-red-600';
    }
}

// Stop scanning
async function stopScanning() {
    if (!isScanning || !html5QrCode) return;

    try {
        await html5QrCode.stop();
        html5QrCode.clear();
        isScanning = false;
    } catch (err) {
        console.error('Error stopping scanner:', err);
    }
}

// Handle successful QR scan
async function onScanSuccess(decodedText, decodedResult) {
    const resultDiv = document.getElementById('qr-result');
    
    // Stop scanning immediately
    await stopScanning();

    resultDiv.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching for wirecar...';
    resultDiv.className = 'mt-4 text-center text-blue-600';

    try {
        // Search for car by QR code
        const car = await carsAPI.searchByQR(decodedText);
        
        if (car) {
            resultDiv.innerHTML = `
                <div class="text-green-600">
                    <i class="fas fa-check-circle text-2xl mb-2"></i>
                    <p class="font-bold">Wirecar Found!</p>
                    <p class="text-sm">${car.title}</p>
                </div>
            `;
            
            // Redirect to car detail page after 1 second
            setTimeout(() => {
                window.location.href = `car-detail.html?id=${car.id}`;
            }, 1000);
        } else {
            resultDiv.innerHTML = `
                <div class="text-yellow-600">
                    <i class="fas fa-exclamation-triangle text-2xl mb-2"></i>
                    <p class="font-bold">No Matching Wirecar</p>
                    <p class="text-sm">QR Code: ${decodedText}</p>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error searching for car:', error);
        resultDiv.innerHTML = `
            <div class="text-red-600">
                <i class="fas fa-times-circle text-2xl mb-2"></i>
                <p class="font-bold">Search Failed</p>
                <p class="text-sm">Please try again</p>
            </div>
        `;
    }
}

// Handle scan failure (optional, can be used for logging)
function onScanFailure(error) {
    // This is called continuously while scanning, so we don't log every failure
    // Only log unexpected errors
    if (error && !error.includes('NotFoundException')) {
        console.warn('QR Scan error:', error);
    }
}

// Export for use in other modules
export { startScanning, stopScanning };