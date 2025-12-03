// ========================================
// NAVIGATION SYSTEM
// ========================================

const navButtons = document.querySelectorAll('.nav-btn, [data-page]');
const pages = document.querySelectorAll('.page');

// Add click event to all navigation buttons
navButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetPage = button.getAttribute('data-page');
        if (targetPage) {
            switchPage(targetPage);
        }
    });
});

// Function to switch between pages
function switchPage(pageName) {
    // Hide all pages
    pages.forEach(page => page.classList.remove('active'));
    
    // Show target page
    const targetPage = document.getElementById(`${pageName}-page`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Update nav buttons active state
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-page') === pageName) {
            btn.classList.add('active');
        }
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Load data if navigating to feed page
    if (pageName === 'feed') {
        loadFeedData();
    }
}

// ========================================
// POPUP SYSTEM FOR ANALYTICS
// ========================================

const popupData = {
    tbs: {
        title: '🌴 TBS (Tandan Buah Segar)',
        content: `
            <p><strong>Tandan Buah Segar (TBS)</strong> adalah buah kelapa sawit yang baru dipanen dari pohon dan belum mengalami proses pengolahan. TBS merupakan raw material utama dalam produksi minyak kelapa sawit (CPO).</p>
            <p><strong>Karakteristik TBS yang berkualitas:</strong></p>
            <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
                <li>Tingkat kematangan optimal (fraksi 2-3)</li>
                <li>Buah berwarna merah-orange cerah</li>
                <li>Tidak ada kerusakan fisik atau busuk</li>
                <li>Dipanen pada waktu yang tepat</li>
            </ul>
            <p style="margin-top: 1rem;"><strong>Pentingnya kualitas TBS:</strong> Kualitas TBS sangat menentukan Oil Extraction Rate (OER). TBS yang berkualitas baik dengan tingkat kematangan optimal dapat menghasilkan OER hingga 22-26%, sedangkan TBS yang kurang matang atau terlalu matang hanya menghasilkan OER 18-20%.</p>
        `
    },
    oer: {
        title: '📊 OER (Oil Extraction Rate)',
        content: `
            <p><strong>Oil Extraction Rate (OER)</strong> adalah persentase minyak yang berhasil diekstraksi dari Tandan Buah Segar (TBS). OER merupakan indikator utama efisiensi proses produksi minyak kelapa sawit.</p>
            <p><strong>Rumus OER:</strong></p>
            <p style="background: #f3f4f6; padding: 1rem; border-radius: 0.5rem; margin: 1rem 0;">
                OER = (Berat CPO yang dihasilkan / Berat TBS) × 100%
            </p>
            <p><strong>Standar OER industri:</strong></p>
            <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
                <li><strong>Excellent:</strong> OER > 23%</li>
                <li><strong>Good:</strong> OER 21-23%</li>
                <li><strong>Average:</strong> OER 19-21%</li>
                <li><strong>Poor:</strong> OER < 19%</li>
            </ul>
            <p style="margin-top: 1rem;"><strong>Faktor yang mempengaruhi OER:</strong> Kualitas TBS, waktu processing setelah panen, efisiensi mesin sterilisasi dan pressing, serta skill operator.</p>
        `
    },
    ffa: {
        title: '🧪 FFA (Free Fatty Acid)',
        content: `
            <p><strong>Free Fatty Acid (FFA)</strong> adalah asam lemak bebas yang terbentuk akibat degradasi minyak dalam buah kelapa sawit. FFA merupakan indikator kualitas CPO dan kesegaran TBS.</p>
            <p><strong>Proses pembentukan FFA:</strong></p>
            <p>FFA terbentuk melalui proses hidrolisis (pemecahan) trigliserida dalam minyak kelapa sawit. Proses ini dipercepat oleh enzim lipase yang aktif setelah buah dipetik, terutama jika TBS tidak segera diproses.</p>
            <p style="margin-top: 1rem;"><strong>Standar FFA industri:</strong></p>
            <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
                <li><strong>Grade A:</strong> FFA < 3.5% (Premium quality)</li>
                <li><strong>Grade B:</strong> FFA 3.5-5.0% (Standard quality)</li>
                <li><strong>Grade C:</strong> FFA > 5.0% (Low quality, pricing penalty)</li>
            </ul>
            <p style="margin-top: 1rem;"><strong>Impact FFA tinggi:</strong> Setiap kenaikan 1% FFA dapat menurunkan harga jual CPO sebesar 3-5%. FFA > 5% juga berdampak negatif pada OER karena mengurangi kualitas minyak yang dapat diekstraksi.</p>
            <p style="margin-top: 1rem; background: #fef3c7; padding: 0.75rem; border-radius: 0.5rem; border-left: 4px solid #f59e0b;">
                <strong>⏰ Golden Rule:</strong> Proses TBS dalam waktu < 24 jam setelah panen untuk menjaga FFA tetap rendah (< 3.5%)
            </p>
        `
    }
};

function showPopup(type) {
    const popup = document.getElementById('infoPopup');
    const popupBody = document.getElementById('popupBody');
    
    if (popupData[type]) {
        popupBody.innerHTML = `
            <h2>${popupData[type].title}</h2>
            ${popupData[type].content}
        `;
        popup.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
}

function closePopup() {
    const popup = document.getElementById('infoPopup');
    popup.classList.remove('active');
    document.body.style.overflow = 'auto'; // Re-enable scrolling
}

// Close popup with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closePopup();
    }
});

// ========================================
// DATA MANAGEMENT
// ========================================

let dataStore = [];

// Load data from memory on page loads
function loadDataFromStorage() {
    // Data is now stored in memory instead of localStorage
    // to comply with Claude.ai artifact restrictions
    if (dataStore.length === 0) {
        // You can initialize with sample data here if needed
        dataStore = [];
    }
}

// Save data to memory
function saveDataToStorage() {
    // Data is stored in the dataStore variable
    // No localStorage usage
    console.log('Data saved to memory:', dataStore.length, 'entries');
}

// ========================================
// INPUT FORM HANDLER
// ========================================

const saveBtn = document.getElementById('saveBtn');

if (saveBtn) {
    saveBtn.addEventListener('click', handleSaveData);
}

function handleSaveData() {
    // Get form values
    const tanggal = document.getElementById('tanggal').value;
    const totalTBS = document.getElementById('totalTBS').value;
    const oer = document.getElementById('oer').value;
    const ffa = document.getElementById('ffa').value;
    const provinsi = document.getElementById('provinsi').value;

    // Validation
    if (!tanggal || !totalTBS || !oer || !ffa || !provinsi) {
        alert('❌ Mohon lengkapi semua field!');
        return;
    }

    // Validate numbers
    if (parseFloat(totalTBS) <= 0 || parseFloat(oer) <= 0 || parseFloat(ffa) <= 0) {
        alert('❌ Nilai TBS, OER, dan FFA harus lebih dari 0!');
        return;
    }

    // Create new data entry
    const newData = {
        id: Date.now(),
        tanggal: tanggal,
        totalTBS: parseFloat(totalTBS),
        oer: parseFloat(oer),
        ffa: parseFloat(ffa),
        provinsi: provinsi
    };

    // Add to dataStore
    dataStore.push(newData);
    
    // Save to memory
    saveDataToStorage();

    // Clear form
    document.getElementById('tanggal').value = '';
    document.getElementById('totalTBS').value = '';
    document.getElementById('oer').value = '';
    document.getElementById('ffa').value = '';
    document.getElementById('provinsi').value = '';

    alert('✅ Data berhasil disimpan!');
}

// ========================================
// LIVE FEED PAGE
// ========================================

function loadFeedData() {
    const tableBody = document.getElementById('dataTableBody');
    const chartContainer = document.getElementById('chartContainer');

    if (!tableBody) return;

    // Clear table
    tableBody.innerHTML = '';

    // Check if there's data
    if (dataStore.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-state">
                    Belum ada data. Silakan input data terlebih dahulu.
                </td>
            </tr>
        `;
        if (chartContainer) chartContainer.style.display = 'none';
        return;
    }

    // Show chart container
    if (chartContainer) chartContainer.style.display = 'block';

    // Sort data by date (newest first)
    const sortedData = [...dataStore].sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));

    // Populate table with data
    sortedData.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${formatDate(item.tanggal)}</td>
            <td>${item.totalTBS.toFixed(2)}</td>
            <td>${item.oer.toFixed(2)}</td>
            <td>${item.ffa.toFixed(2)}</td>
            <td>${item.provinsi}</td>
            <td>
                <button class="delete-btn" onclick="deleteData(${item.id})">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 6h18"/>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                    </svg>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    // Generate combined chart
    generateCombinedChart();
}

// Format date to Indonesian format
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('id-ID', options);
}

// Delete data function
function deleteData(id) {
    if (confirm('⚠️ Yakin ingin menghapus data ini?')) {
        dataStore = dataStore.filter(item => item.id !== id);
        saveDataToStorage();
        loadFeedData();
        alert('✅ Data berhasil dihapus!');
    }
}

// ========================================
// COMBINED CHART GENERATION (TBS + OER)
// ========================================

let combinedChart = null;

function generateCombinedChart() {
    const weeklyData = getWeeklyData();

    if (weeklyData.length === 0) return;

    const labels = weeklyData.map(d => d.week);
    const tbsData = weeklyData.map(d => d.totalTBS);
    const oerData = weeklyData.map(d => d.avgOER);

    const canvas = document.getElementById('combinedChart');
    if (!canvas) return;

    // Destroy existing chart if exists
    if (combinedChart) {
        combinedChart.destroy();
    }

    const ctx = canvas.getContext('2d');
    
    combinedChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Total TBS (ton)',
                    data: tbsData,
                    backgroundColor: 'rgba(255, 126, 179, 0.1)',
                    borderColor: 'rgba(255, 126, 179, 1)',
                    borderWidth: 3,
                    fill: false,
                    tension: 0.4,
                    pointBackgroundColor: 'rgba(255, 126, 179, 1)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    yAxisID: 'y'
                },
                {
                    label: 'Avg OER (%)',
                    data: oerData,
                    backgroundColor: 'rgba(157, 240, 194, 0.1)',
                    borderColor: 'rgba(157, 240, 194, 1)',
                    borderWidth: 3,
                    fill: false,
                    tension: 0.4,
                    pointBackgroundColor: 'rgba(157, 240, 194, 1)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        font: {
                            size: 13,
                            weight: 'bold',
                            family: 'Inter'
                        },
                        color: '#4a5568',
                        padding: 20,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 15,
                    titleFont: {
                        size: 14,
                        family: 'Inter'
                    },
                    bodyFont: {
                        size: 13,
                        family: 'Inter'
                    },
                    cornerRadius: 8,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            if (context.parsed.y !== null) {
                                if (context.datasetIndex === 0) {
                                    label += context.parsed.y.toFixed(2) + ' ton';
                                } else {
                                    label += context.parsed.y.toFixed(2) + '%';
                                }
                            }
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 126, 179, 0.1)',
                        drawBorder: false
                    },
                    ticks: {
                        font: {
                            size: 11,
                            family: 'Inter'
                        },
                        color: 'rgba(255, 126, 179, 1)',
                        callback: function(value) {
                            return value.toFixed(0) + ' ton';
                        }
                    },
                    title: {
                        display: true,
                        text: 'Total TBS (ton)',
                        color: 'rgba(255, 126, 179, 1)',
                        font: {
                            size: 12,
                            weight: 'bold',
                            family: 'Inter'
                        }
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    beginAtZero: true,
                    grid: {
                        drawOnChartArea: false,
                    },
                    ticks: {
                        font: {
                            size: 11,
                            family: 'Inter'
                        },
                        color: 'rgba(157, 240, 194, 1)',
                        callback: function(value) {
                            return value.toFixed(1) + '%';
                        }
                    },
                    title: {
                        display: true,
                        text: 'Avg OER (%)',
                        color: 'rgba(157, 240, 194, 1)',
                        font: {
                            size: 12,
                            weight: 'bold',
                            family: 'Inter'
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 11,
                            family: 'Inter'
                        },
                        color: '#6b7280'
                    }
                }
            }
        }
    });
}

// Get weekly aggregated data
function getWeeklyData() {
    if (dataStore.length === 0) return [];

    const grouped = {};
    
    dataStore.forEach(item => {
        const date = new Date(item.tanggal);
        const week = date.toLocaleDateString('id-ID', { month: 'short', day: 'numeric' });
        
        if (!grouped[week]) {
            grouped[week] = {
                totalTBS: 0,
                totalOER: 0,
                count: 0
            };
        }
        
        grouped[week].totalTBS += item.totalTBS;
        grouped[week].totalOER += item.oer;
        grouped[week].count += 1;
    });

    // Convert to array and calculate averages
    return Object.keys(grouped).map(week => ({
        week: week,
        totalTBS: grouped[week].totalTBS,
        avgOER: grouped[week].totalOER / grouped[week].count
    }));
}

// ========================================
// INITIALIZATION
// ========================================

// Load data on page load
document.addEventListener('DOMContentLoaded', () => {
    loadDataFromStorage();
    
    // Check for hash in URL and navigate to that page
    const currentHash = window.location.hash.slice(1);
    if (currentHash && document.getElementById(`${currentHash}-page`)) {
        switchPage(currentHash);
    }
});

// Console info for debugging
console.log('🌴 Palm Oil Analytics System Ready!');
console.log('💾 Current data count:', dataStore.length);