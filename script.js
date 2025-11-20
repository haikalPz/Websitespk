// Data storage
let students = [];
let weights = {};
let sawResults = null;
let topsisResults = null;
let comparisonChart = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadStudentsFromStorage();
    loadWeightsFromStorage();
    renderStudentTable();
    displayCurrentWeights();
    
    // Form submission
    document.getElementById('studentForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addStudent();
    });
});

// Tab switching
function switchTab(tabName) {
    document.getElementById(tabName + '-tab').click();
}

// Storage functions
function loadStudentsFromStorage() {
    const storedStudents = localStorage.getItem('students');
    if (storedStudents) {
        students = JSON.parse(storedStudents);
    } else {
        // Load sample data if no data exists
        loadSampleData();
    }
}

function saveStudentsToStorage() {
    localStorage.setItem('students', JSON.stringify(students));
}

function loadWeightsFromStorage() {
    const storedWeights = localStorage.getItem('weights');
    if (storedWeights) {
        weights = JSON.parse(storedWeights);
    } else {
        // Default weights
        weights = {
            agama: 1,
            pancasila: 1,
            bIndonesia: 1,
            matematika: 1,
            ipas: 1,
            pjok: 1,
            seniBudaya: 1,
            bInggris: 1,
            budiPekerti: 1
        };
        saveWeightsToStorage();
    }
    
    // Update form inputs
    document.getElementById('weightAgama').value = weights.agama;
    document.getElementById('weightPancasila').value = weights.pancasila;
    document.getElementById('weightBIndonesia').value = weights.bIndonesia;
    document.getElementById('weightMatematika').value = weights.matematika;
    document.getElementById('weightIPAS').value = weights.ipas;
    document.getElementById('weightPJOK').value = weights.pjok;
    document.getElementById('weightSeniBudaya').value = weights.seniBudaya;
    document.getElementById('weightBInggris').value = weights.bInggris;
    document.getElementById('weightBudiPekerti').value = weights.budiPekerti;
}

function saveWeightsToStorage() {
    localStorage.setItem('weights', JSON.stringify(weights));
}

// Weight management functions
function displayCurrentWeights() {
    const container = document.getElementById('currentWeightsDisplay');
    const criteriaNames = {
        agama: 'Agama',
        pancasila: 'Pancasila',
        bIndonesia: 'Bahasa Indonesia',
        matematika: 'Matematika',
        ipas: 'IPAS',
        pjok: 'PJOK',
        seniBudaya: 'Seni Budaya Rupa',
        bInggris: 'Bahasa Inggris',
        budiPekerti: 'Budi Pekerti'
    };
    
    container.innerHTML = '';
    Object.keys(weights).forEach(key => {
        const item = document.createElement('div');
        item.className = 'weight-item';
        item.innerHTML = `
            <span class="weight-label">${criteriaNames[key]}</span>
            <span class="weight-value">${weights[key].toFixed(2)}</span>
        `;
        container.appendChild(item);
    });
}

function saveWeights() {
    // Get values from form
    const newWeights = {
        agama: parseFloat(document.getElementById('weightAgama').value),
        pancasila: parseFloat(document.getElementById('weightPancasila').value),
        bIndonesia: parseFloat(document.getElementById('weightBIndonesia').value),
        matematika: parseFloat(document.getElementById('weightMatematika').value),
        ipas: parseFloat(document.getElementById('weightIPAS').value),
        pjok: parseFloat(document.getElementById('weightPJOK').value),
        seniBudaya: parseFloat(document.getElementById('weightSeniBudaya').value),
        bInggris: parseFloat(document.getElementById('weightBInggris').value),
        budiPekerti: parseFloat(document.getElementById('weightBudiPekerti').value)
    };
    
    // Validate weights
    if (Object.values(newWeights).some(w => w <= 0)) {
        showToast('Semua bobot harus lebih besar dari 0!', 'warning');
        return;
    }
    
    // Save weights
    weights = newWeights;
    saveWeightsToStorage();
    displayCurrentWeights();
    
    // Show success message
    showToast('Bobot berhasil disimpan!', 'success');
}

function resetWeights() {
    weights = {
        agama: 1,
        pancasila: 1,
        bIndonesia: 1,
        matematika: 1,
        ipas: 1,
        pjok: 1,
        seniBudaya: 1,
        bInggris: 1,
        budiPekerti: 1
    };
    
    // Update form inputs
    document.getElementById('weightAgama').value = weights.agama;
    document.getElementById('weightPancasila').value = weights.pancasila;
    document.getElementById('weightBIndonesia').value = weights.bIndonesia;
    document.getElementById('weightMatematika').value = weights.matematika;
    document.getElementById('weightIPAS').value = weights.ipas;
    document.getElementById('weightPJOK').value = weights.pjok;
    document.getElementById('weightSeniBudaya').value = weights.seniBudaya;
    document.getElementById('weightBInggris').value = weights.bInggris;
    document.getElementById('weightBudiPekerti').value = weights.budiPekerti;
    
    saveWeightsToStorage();
    displayCurrentWeights();
    
    showToast('Bobot direset ke nilai default!', 'success');
}

function applyPreset(type) {
    let presetWeights = {};
    
    switch(type) {
        case 'academic':
            presetWeights = {
                agama: 0.8,
                pancasila: 0.8,
                bIndonesia: 1.2,
                matematika: 1.5,
                ipas: 1.3,
                pjok: 0.6,
                seniBudaya: 0.6,
                bInggris: 1.0,
                budiPekerti: 1.2
            };
            break;
        case 'balanced':
            presetWeights = {
                agama: 1,
                pancasila: 1,
                bIndonesia: 1,
                matematika: 1,
                ipas: 1,
                pjok: 1,
                seniBudaya: 1,
                bInggris: 1,
                budiPekerti: 1
            };
            break;
        case 'character':
            presetWeights = {
                agama: 1.5,
                pancasila: 1.5,
                bIndonesia: 1.0,
                matematika: 0.8,
                ipas: 0.8,
                pjok: 0.8,
                seniBudaya: 0.8,
                bInggris: 0.8,
                budiPekerti: 2.0
            };
            break;
    }
    
    // Update form inputs
    document.getElementById('weightAgama').value = presetWeights.agama;
    document.getElementById('weightPancasila').value = presetWeights.pancasila;
    document.getElementById('weightBIndonesia').value = presetWeights.bIndonesia;
    document.getElementById('weightMatematika').value = presetWeights.matematika;
    document.getElementById('weightIPAS').value = presetWeights.ipas;
    document.getElementById('weightPJOK').value = presetWeights.pjok;
    document.getElementById('weightSeniBudaya').value = presetWeights.seniBudaya;
    document.getElementById('weightBInggris').value = presetWeights.bInggris;
    document.getElementById('weightBudiPekerti').value = presetWeights.budiPekerti;
    
    showToast(`Preset ${type === 'academic' ? 'Akademik' : type === 'balanced' ? 'Seimbang' : 'Karakter'} diterapkan!`, 'success');
}

// Student data functions
function addStudent() {
    const student = {
        id: Date.now(),
        name: document.getElementById('studentName').value,
        values: {
            agama: parseFloat(document.getElementById('nilaiAgama').value),
            pancasila: parseFloat(document.getElementById('nilaiPancasila').value),
            bIndonesia: parseFloat(document.getElementById('nilaiBIndonesia').value),
            matematika: parseFloat(document.getElementById('nilaiMatematika').value),
            ipas: parseFloat(document.getElementById('nilaiIPAS').value),
            pjok: parseFloat(document.getElementById('nilaiPJOK').value),
            seniBudaya: parseFloat(document.getElementById('nilaiSeniBudaya').value),
            bInggris: parseFloat(document.getElementById('nilaiBInggris').value),
            budiPekerti: parseFloat(document.getElementById('nilaiBudiPekerti').value)
        }
    };
    
    students.push(student);
    saveStudentsToStorage();
    renderStudentTable();
    resetForm();
    
    // Show success message
    showToast('Data siswa berhasil ditambahkan!', 'success');
}

function editStudent(id) {
    const student = students.find(s => s.id === id);
    if (!student) return;
    
    document.getElementById('editId').value = student.id;
    document.getElementById('editStudentName').value = student.name;
    document.getElementById('editNilaiAgama').value = student.values.agama;
    document.getElementById('editNilaiPancasila').value = student.values.pancasila;
    document.getElementById('editNilaiBIndonesia').value = student.values.bIndonesia;
    document.getElementById('editNilaiMatematika').value = student.values.matematika;
    document.getElementById('editNilaiIPAS').value = student.values.ipas;
    document.getElementById('editNilaiPJOK').value = student.values.pjok;
    document.getElementById('editNilaiSeniBudaya').value = student.values.seniBudaya;
    document.getElementById('editNilaiBInggris').value = student.values.bInggris;
    document.getElementById('editNilaiBudiPekerti').value = student.values.budiPekerti;
    
    const modal = new bootstrap.Modal(document.getElementById('editModal'));
    modal.show();
}

function updateStudent() {
    const id = parseInt(document.getElementById('editId').value);
    const studentIndex = students.findIndex(s => s.id === id);
    
    if (studentIndex === -1) return;
    
    students[studentIndex] = {
        id: id,
        name: document.getElementById('editStudentName').value,
        values: {
            agama: parseFloat(document.getElementById('editNilaiAgama').value),
            pancasila: parseFloat(document.getElementById('editNilaiPancasila').value),
            bIndonesia: parseFloat(document.getElementById('editNilaiBIndonesia').value),
            matematika: parseFloat(document.getElementById('editNilaiMatematika').value),
            ipas: parseFloat(document.getElementById('editNilaiIPAS').value),
            pjok: parseFloat(document.getElementById('editNilaiPJOK').value),
            seniBudaya: parseFloat(document.getElementById('editNilaiSeniBudaya').value),
            bInggris: parseFloat(document.getElementById('editNilaiBInggris').value),
            budiPekerti: parseFloat(document.getElementById('editNilaiBudiPekerti').value)
        }
    };
    
    saveStudentsToStorage();
    renderStudentTable();
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('editModal'));
    modal.hide();
    
    // Show success message
    showToast('Data siswa berhasil diperbarui!', 'success');
}

function deleteStudent(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data siswa ini?')) {
        students = students.filter(s => s.id !== id);
        saveStudentsToStorage();
        renderStudentTable();
        
        // Show success message
        showToast('Data siswa berhasil dihapus!', 'success');
    }
}

function clearAllData() {
    if (confirm('Apakah Anda yakin ingin menghapus semua data siswa?')) {
        students = [];
        saveStudentsToStorage();
        renderStudentTable();
        
        // Show success message
        showToast('Semua data siswa berhasil dihapus!', 'success');
    }
}

function renderStudentTable() {
    const tbody = document.getElementById('studentTableBody');
    tbody.innerHTML = '';
    
    if (students.length === 0) {
        tbody.innerHTML = '<tr><td colspan="12" class="text-center">Tidak ada data siswa</td></tr>';
        return;
    }
    
    students.forEach((student, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${student.name}</td>
            <td>${student.values.agama}</td>
            <td>${student.values.pancasila}</td>
            <td>${student.values.bIndonesia}</td>
            <td>${student.values.matematika}</td>
            <td>${student.values.ipas}</td>
            <td>${student.values.pjok}</td>
            <td>${student.values.seniBudaya}</td>
            <td>${student.values.bInggris}</td>
            <td>${student.values.budiPekerti}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="editStudent(${student.id})">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteStudent(${student.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function resetForm() {
    document.getElementById('studentForm').reset();
}

function loadSampleData() {
    students = [
        {
            id: 1,
            name: "Adnan Kayana Aldari",
            values: {
                agama: 79,
                pancasila: 86,
                bIndonesia: 80,
                matematika: 79,
                ipas: 85,
                pjok: 77,
                seniBudaya: 80,
                bInggris: 76,
                budiPekerti: 87
            }
        },
        {
            id: 2,
            name: "Affan Abizar Gifhari",
            values: {
                agama: 79,
                pancasila: 86,
                bIndonesia: 80,
                matematika: 79,
                ipas: 85,
                pjok: 77,
                seniBudaya: 80,
                bInggris: 78,
                budiPekerti: 87
            }
        },
        {
            id: 3,
            name: "Aisha Sahla Dahlan",
            values: {
                agama: 78,
                pancasila: 82,
                bIndonesia: 80,
                matematika: 85,
                ipas: 83,
                pjok: 88,
                seniBudaya: 85,
                bInggris: 80,
                budiPekerti: 85
            }
        },
        {
            id: 4,
            name: "Alessha Bellvana Shanum",
            values: {
                agama: 90,
                pancasila: 85,
                bIndonesia: 92,
                matematika: 88,
                ipas: 90,
                pjok: 84,
                seniBudaya: 92,
                bInggris: 91,
                budiPekerti: 88
            }
        },
        {
            id: 5,
            name: "Anindita Faranisa Aizni",
            values: {
                agama: 82,
                pancasila: 80,
                bIndonesia: 78,
                matematika: 83,
                ipas: 80,
                pjok: 85,
                seniBudaya: 82,
                bInggris: 78,
                budiPekerti: 83
            }
        },
        {
            id: 6,
            name: "Annindya Faranis Azni",
            values: {
                agama: 95,
                pancasila: 92,
                bIndonesia: 90,
                matematika: 88,
                ipas: 91,
                pjok: 86,
                seniBudaya: 89,
                bInggris: 87,
                budiPekerti: 94
            }
        },
        {
            id: 7,
            name: "Anisa Cahaya Putri",
            values: {
                agama: 88,
                pancasila: 85,
                bIndonesia: 87,
                matematika: 90,
                ipas: 86,
                pjok: 89,
                seniBudaya: 84,
                bInggris: 86,
                budiPekerti: 87
            }
        },
        {
            id: 8,
            name: "Azka Rafhensia Utama",
            values: {
                agama: 91,
                pancasila: 89,
                bIndonesia: 93,
                matematika: 87,
                ipas: 89,
                pjok: 85,
                seniBudaya: 91,
                bInggris: 90,
                budiPekerti: 92
            }
        },
        {
            id: 9,
            name: "Fahrel Athaariq Suharly",
            values: {
                agama: 79,
                pancasila: 81,
                bIndonesia: 77,
                matematika: 82,
                ipas: 78,
                pjok: 84,
                seniBudaya: 80,
                bInggris: 76,
                budiPekerti: 80
            }
        },
        {
            id: 10,
            name: "Fatin Asya Kamila",
            values: {
                agama: 86,
                pancasila: 87,
                bIndonesia: 89,
                matematika: 84,
                ipas: 85,
                pjok: 88,
                seniBudaya: 87,
                bInggris: 85,
                budiPekerti: 86
            }
        },
        {
            id: 11,
            name: "Gilbert Benedict Then",
            values: {
                agama: 93,
                pancasila: 90,
                bIndonesia: 88,
                matematika: 91,
                ipas: 89,
                pjok: 87,
                seniBudaya: 86,
                bInggris: 88,
                budiPekerti: 91
            }
        },
        {
            id: 12,
            name: "Hizkia Aldemar P Pasaribu",
            values: {
                agama: 89,
                pancasila: 86,
                bIndonesia: 91,
                matematika: 85,
                ipas: 88,
                pjok: 84,
                seniBudaya: 90,
                bInggris: 89,
                budiPekerti: 87
            }
        },
        {
            id: 13,
            name: "Ikram Ramadhika Sucipto",
            values: {
                agama: 94,
                pancasila: 91,
                bIndonesia: 89,
                matematika: 93,
                ipas: 90,
                pjok: 88,
                seniBudaya: 87,
                bInggris: 90,
                budiPekerti: 95
            }
        },
        {
            id: 14,
            name: "Kenanzie Aprillio Rohmadani",
            values: {
                agama: 87,
                pancasila: 88,
                bIndonesia: 90,
                matematika: 86,
                ipas: 87,
                pjok: 89,
                seniBudaya: 88,
                bInggris: 87,
                budiPekerti: 89
            }
        },
        {
            id: 15,
            name: "Khumairah Iftah",
            values: {
                agama: 83,
                pancasila: 84,
                bIndonesia: 82,
                matematika: 86,
                ipas: 83,
                pjok: 87,
                seniBudaya: 83,
                bInggris: 81,
                budiPekerti: 84
            }
        },
        {
            id: 16,
            name: "Larisa Noviyanti",
            values: {
                agama: 90,
                pancasila: 89,
                bIndonesia: 92,
                matematika: 87,
                ipas: 91,
                pjok: 86,
                seniBudaya: 93,
                bInggris: 91,
                budiPekerti: 90
            }
        },
        {
            id: 17,
            name: "Muhammad Haikal Syaf Kafah",
            values: {
                agama: 96,
                pancasila: 93,
                bIndonesia: 91,
                matematika: 89,
                ipas: 92,
                pjok: 88,
                seniBudaya: 90,
                bInggris: 89,
                budiPekerti: 96
            }
        },
        {
            id: 18,
            name: "Mutara Salsabilah Hidayat",
            values: {
                agama: 85,
                pancasila: 83,
                bIndonesia: 86,
                matematika: 88,
                ipas: 84,
                pjok: 86,
                seniBudaya: 85,
                bInggris: 83,
                budiPekerti: 86
            }
        },
        {
            id: 19,
            name: "Raihan Gibran Al Bahri",
            values: {
                agama: 92,
                pancasila: 90,
                bIndonesia: 94,
                matematika: 88,
                ipas: 91,
                pjok: 87,
                seniBudaya: 92,
                bInggris: 93,
                budiPekerti: 91
            }
        },
        {
            id: 20,
            name: "Rinjani Z Mutia Setiawan",
            values: {
                agama: 81,
                pancasila: 79,
                bIndonesia: 80,
                matematika: 84,
                ipas: 79,
                pjok: 83,
                seniBudaya: 81,
                bInggris: 78,
                budiPekerti: 82
            }
        },
        {
            id: 21,
            name: "Riri Yufi Anggraini",
            values: {
                agama: 93,
                pancasila: 91,
                bIndonesia: 90,
                matematika: 87,
                ipas: 89,
                pjok: 86,
                seniBudaya: 88,
                bInggris: 87,
                budiPekerti: 93
            }
        },
        {
            id: 22,
            name: "Rizki Aditiya",
            values: {
                agama: 84,
                pancasila: 86,
                bIndonesia: 85,
                matematika: 89,
                ipas: 85,
                pjok: 88,
                seniBudaya: 84,
                bInggris: 85,
                budiPekerti: 85
            }
        },
        {
            id: 23,
            name: "Syaqilla Khoirunnisak Azeefa",
            values: {
                agama: 88,
                pancasila: 87,
                bIndonesia: 89,
                matematika: 91,
                ipas: 88,
                pjok: 89,
                seniBudaya: 86,
                bInggris: 88,
                budiPekerti: 88
            }
        },
        {
            id: 24,
            name: "Tsabitna Mustofa Buldani",
            values: {
                agama: 91,
                pancasila: 89,
                bIndonesia: 93,
                matematika: 86,
                ipas: 90,
                pjok: 85,
                seniBudaya: 91,
                bInggris: 92,
                budiPekerti: 90
            }
        },
        {
            id: 25,
            name: "Ubaidillah Nugroho",
            values: {
                agama: 95,
                pancasila: 92,
                bIndonesia: 89,
                matematika: 90,
                ipas: 91,
                pjok: 87,
                seniBudaya: 88,
                bInggris: 89,
                budiPekerti: 94
            }
        },
        {
            id: 26,
            name: "Zaahirah Az-Zahra",
            values: {
                agama: 89,
                pancasila: 88,
                bIndonesia: 91,
                matematika: 85,
                ipas: 88,
                pjok: 86,
                seniBudaya: 90,
                bInggris: 89,
                budiPekerti: 89
            }
        }
    ];
    
    saveStudentsToStorage();
    renderStudentTable();


    
    // Show success message
    showToast('Data 26 siswa berhasil dimuat!', 'success');
}

// Display weights in calculation tabs
function displayWeightsInCalculation(tabId) {
    const container = document.getElementById(tabId + 'WeightsDisplay');
    const criteriaNames = {
        agama: 'Agama',
        pancasila: 'Pancasila',
        bIndonesia: 'B. Indonesia',
        matematika: 'Matematika',
        ipas: 'IPAS',
        pjok: 'PJOK',
        seniBudaya: 'Seni Budaya',
        bInggris: 'B. Inggris',
        budiPekerti: 'Budi Pekerti'
    };
    
    container.innerHTML = '';
    Object.keys(weights).forEach(key => {
        const item = document.createElement('div');
        item.className = 'weight-item';
        item.innerHTML = `
            <span class="weight-label">${criteriaNames[key]}</span>
            <span class="weight-value">${weights[key].toFixed(2)}</span>
        `;
        container.appendChild(item);
    });
}

// SAW Calculation
function calculateSAW() {
    if (students.length === 0) {
        showToast('Tidak ada data siswa untuk dihitung!', 'warning');
        return;
    }
    
    // Display current weights
    displayWeightsInCalculation('saw');
    
    // Show loading
    document.getElementById('sawLoading').classList.add('show');
    document.getElementById('sawResults').style.display = 'none';
    
    // Simulate processing time
    setTimeout(() => {
        // Create decision matrix
        const decisionMatrix = students.map(student => {
            return {
                id: student.id,
                name: student.name,
                values: student.values
            };
        });
        
        // Display decision matrix
        displaySAWDecisionMatrix(decisionMatrix);
        
        // Normalize matrix
        const normalizedMatrix = normalizeSAWMatrix(decisionMatrix);
        displaySAWNormalizedMatrix(normalizedMatrix);
        
        // Apply weights
        const weightedMatrix = applySAWWeights(normalizedMatrix, weights);
        displaySAWWeightedMatrix(weightedMatrix);
        
        // Calculate final scores and ranking
        const finalScores = calculateSAWScores(weightedMatrix);
        displaySAWFinalRanking(finalScores);
        
        // Store results
        sawResults = finalScores;
        
        // Hide loading and show results
        document.getElementById('sawLoading').classList.remove('show');
        document.getElementById('sawResults').style.display = 'block';
        
        // Show success message
        showToast('Perhitungan SAW berhasil!', 'success');
    }, 1000);
}

function displaySAWDecisionMatrix(matrix) {
    const table = document.getElementById('sawDecisionMatrix');
    table.innerHTML = '';
    
    // Create header
    const header = document.createElement('thead');
    header.innerHTML = `
        <tr>
            <th>Nama</th>
            <th>Agama</th>
            <th>Pancasila</th>
            <th>B. Indonesia</th>
            <th>Matematika</th>
            <th>IPAS</th>
            <th>PJOK</th>
            <th>Seni Budaya</th>
            <th>B. Inggris</th>
            <th>Budi Pekerti</th>
        </tr>
    `;
    table.appendChild(header);
    
    // Create body
    const body = document.createElement('tbody');
    matrix.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.values.agama}</td>
            <td>${student.values.pancasila}</td>
            <td>${student.values.bIndonesia}</td>
            <td>${student.values.matematika}</td>
            <td>${student.values.ipas}</td>
            <td>${student.values.pjok}</td>
            <td>${student.values.seniBudaya}</td>
            <td>${student.values.bInggris}</td>
            <td>${student.values.budiPekerti}</td>
        `;
        body.appendChild(row);
    });
    table.appendChild(body);
}

function normalizeSAWMatrix(matrix) {
    // Find max values for each criterion
    const maxValues = {
        agama: Math.max(...matrix.map(s => s.values.agama)),
        pancasila: Math.max(...matrix.map(s => s.values.pancasila)),
        bIndonesia: Math.max(...matrix.map(s => s.values.bIndonesia)),
        matematika: Math.max(...matrix.map(s => s.values.matematika)),
        ipas: Math.max(...matrix.map(s => s.values.ipas)),
        pjok: Math.max(...matrix.map(s => s.values.pjok)),
        seniBudaya: Math.max(...matrix.map(s => s.values.seniBudaya)),
        bInggris: Math.max(...matrix.map(s => s.values.bInggris)),
        budiPekerti: Math.max(...matrix.map(s => s.values.budiPekerti))
    };
    
    // Normalize each value
    return matrix.map(student => {
        return {
            id: student.id,
            name: student.name,
            values: {
                agama: student.values.agama / maxValues.agama,
                pancasila: student.values.pancasila / maxValues.pancasila,
                bIndonesia: student.values.bIndonesia / maxValues.bIndonesia,
                matematika: student.values.matematika / maxValues.matematika,
                ipas: student.values.ipas / maxValues.ipas,
                pjok: student.values.pjok / maxValues.pjok,
                seniBudaya: student.values.seniBudaya / maxValues.seniBudaya,
                bInggris: student.values.bInggris / maxValues.bInggris,
                budiPekerti: student.values.budiPekerti / maxValues.budiPekerti
            }
        };
    });
}

function displaySAWNormalizedMatrix(matrix) {
    const table = document.getElementById('sawNormalizedMatrix');
    table.innerHTML = '';
    
    // Create header
    const header = document.createElement('thead');
    header.innerHTML = `
        <tr>
            <th>Nama</th>
            <th>Agama</th>
            <th>Pancasila</th>
            <th>B. Indonesia</th>
            <th>Matematika</th>
            <th>IPAS</th>
            <th>PJOK</th>
            <th>Seni Budaya</th>
            <th>B. Inggris</th>
            <th>Budi Pekerti</th>
        </tr>
    `;
    table.appendChild(header);
    
    // Create body
    const body = document.createElement('tbody');
    matrix.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.values.agama.toFixed(4)}</td>
            <td>${student.values.pancasila.toFixed(4)}</td>
            <td>${student.values.bIndonesia.toFixed(4)}</td>
            <td>${student.values.matematika.toFixed(4)}</td>
            <td>${student.values.ipas.toFixed(4)}</td>
            <td>${student.values.pjok.toFixed(4)}</td>
            <td>${student.values.seniBudaya.toFixed(4)}</td>
            <td>${student.values.bInggris.toFixed(4)}</td>
            <td>${student.values.budiPekerti.toFixed(4)}</td>
        `;
        body.appendChild(row);
    });
    table.appendChild(body);
}

function applySAWWeights(matrix, weights) {
    return matrix.map(student => {
        return {
            id: student.id,
            name: student.name,
            values: {
                agama: student.values.agama * weights.agama,
                pancasila: student.values.pancasila * weights.pancasila,
                bIndonesia: student.values.bIndonesia * weights.bIndonesia,
                matematika: student.values.matematika * weights.matematika,
                ipas: student.values.ipas * weights.ipas,
                pjok: student.values.pjok * weights.pjok,
                seniBudaya: student.values.seniBudaya * weights.seniBudaya,
                bInggris: student.values.bInggris * weights.bInggris,
                budiPekerti: student.values.budiPekerti * weights.budiPekerti
            }
        };
    });
}

function displaySAWWeightedMatrix(matrix) {
    const table = document.getElementById('sawWeightedMatrix');
    table.innerHTML = '';
    
    // Create header
    const header = document.createElement('thead');
    header.innerHTML = `
        <tr>
            <th>Nama</th>
            <th>Agama</th>
            <th>Pancasila</th>
            <th>B. Indonesia</th>
            <th>Matematika</th>
            <th>IPAS</th>
            <th>PJOK</th>
            <th>Seni Budaya</th>
            <th>B. Inggris</th>
            <th>Budi Pekerti</th>
        </tr>
    `;
    table.appendChild(header);
    
    // Create body
    const body = document.createElement('tbody');
    matrix.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.values.agama.toFixed(4)}</td>
            <td>${student.values.pancasila.toFixed(4)}</td>
            <td>${student.values.bIndonesia.toFixed(4)}</td>
            <td>${student.values.matematika.toFixed(4)}</td>
            <td>${student.values.ipas.toFixed(4)}</td>
            <td>${student.values.pjok.toFixed(4)}</td>
            <td>${student.values.seniBudaya.toFixed(4)}</td>
            <td>${student.values.bInggris.toFixed(4)}</td>
            <td>${student.values.budiPekerti.toFixed(4)}</td>
        `;
        body.appendChild(row);
    });
    table.appendChild(body);
}

function calculateSAWScores(matrix) {
    const scores = matrix.map(student => {
        const totalScore = Object.values(student.values).reduce((sum, value) => sum + value, 0);
        return {
            id: student.id,
            name: student.name,
            score: totalScore
        };
    });
    
    // Sort by score (descending)
    scores.sort((a, b) => b.score - a.score);
    
    // Add rank
    scores.forEach((student, index) => {
        student.rank = index + 1;
    });
    
    return scores;
}

function displaySAWFinalRanking(scores) {
    const table = document.getElementById('sawFinalRanking');
    table.innerHTML = '';
    
    // Create header
    const header = document.createElement('thead');
    header.innerHTML = `
        <tr>
            <th>Rank</th>
            <th>Nama</th>
            <th>Skor Akhir</th>
        </tr>
    `;
    table.appendChild(header);
    
    // Create body
    const body = document.createElement('tbody');
    scores.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.rank}</td>
            <td>${student.name}</td>
            <td>${student.score.toFixed(4)}</td>
        `;
        body.appendChild(row);
    });
    table.appendChild(body);
}

// TOPSIS Calculation
function calculateTOPSIS() {
    if (students.length === 0) {
        showToast('Tidak ada data siswa untuk dihitung!', 'warning');
        return;
    }
    
    // Display current weights
    displayWeightsInCalculation('topsis');
    
    // Show loading
    document.getElementById('topsisLoading').classList.add('show');
    document.getElementById('topsisResults').style.display = 'none';
    
    // Simulate processing time
    setTimeout(() => {
        // Create decision matrix
        const decisionMatrix = students.map(student => {
            return {
                id: student.id,
                name: student.name,
                values: student.values
            };
        });
        
        // Display decision matrix
        displayTOPSISDecisionMatrix(decisionMatrix);
        
        // Normalize matrix
        const normalizedMatrix = normalizeTOPSISMatrix(decisionMatrix);
        displayTOPSISNormalizedMatrix(normalizedMatrix);
        
        // Apply weights
        const weightedMatrix = applyTOPSISWeights(normalizedMatrix, weights);
        displayTOPSISWeightedMatrix(weightedMatrix);
        
        // Determine ideal solutions
        const idealSolutions = calculateTOPSISIdealSolutions(weightedMatrix);
        displayTOPSISIdealSolutions(idealSolutions);
        
        // Calculate distances to ideal solutions
        const distances = calculateTOPSISDistances(weightedMatrix, idealSolutions);
        displayTOPSISDistances(distances);
        
        // Calculate preference values and ranking
        const finalScores = calculateTOPSISPreferenceValues(distances);
        displayTOPSISFinalRanking(finalScores);
        
        // Store results
        topsisResults = finalScores;
        
        // Hide loading and show results
        document.getElementById('topsisLoading').classList.remove('show');
        document.getElementById('topsisResults').style.display = 'block';
        
        // Show success message
        showToast('Perhitungan TOPSIS berhasil!', 'success');
    }, 1000);
}

function displayTOPSISDecisionMatrix(matrix) {
    const table = document.getElementById('topsisDecisionMatrix');
    table.innerHTML = '';
    
    // Create header
    const header = document.createElement('thead');
    header.innerHTML = `
        <tr>
            <th>Nama</th>
            <th>Agama</th>
            <th>Pancasila</th>
            <th>B. Indonesia</th>
            <th>Matematika</th>
            <th>IPAS</th>
            <th>PJOK</th>
            <th>Seni Budaya</th>
            <th>B. Inggris</th>
            <th>Budi Pekerti</th>
        </tr>
    `;
    table.appendChild(header);
    
    // Create body
    const body = document.createElement('tbody');
    matrix.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.values.agama}</td>
            <td>${student.values.pancasila}</td>
            <td>${student.values.bIndonesia}</td>
            <td>${student.values.matematika}</td>
            <td>${student.values.ipas}</td>
            <td>${student.values.pjok}</td>
            <td>${student.values.seniBudaya}</td>
            <td>${student.values.bInggris}</td>
            <td>${student.values.budiPekerti}</td>
        `;
        body.appendChild(row);
    });
    table.appendChild(body);
}

function normalizeTOPSISMatrix(matrix) {
    // Calculate sum of squares for each criterion
    const sumOfSquares = {
        agama: Math.sqrt(matrix.reduce((sum, s) => sum + Math.pow(s.values.agama, 2), 0)),
        pancasila: Math.sqrt(matrix.reduce((sum, s) => sum + Math.pow(s.values.pancasila, 2), 0)),
        bIndonesia: Math.sqrt(matrix.reduce((sum, s) => sum + Math.pow(s.values.bIndonesia, 2), 0)),
        matematika: Math.sqrt(matrix.reduce((sum, s) => sum + Math.pow(s.values.matematika, 2), 0)),
        ipas: Math.sqrt(matrix.reduce((sum, s) => sum + Math.pow(s.values.ipas, 2), 0)),
        pjok: Math.sqrt(matrix.reduce((sum, s) => sum + Math.pow(s.values.pjok, 2), 0)),
        seniBudaya: Math.sqrt(matrix.reduce((sum, s) => sum + Math.pow(s.values.seniBudaya, 2), 0)),
        bInggris: Math.sqrt(matrix.reduce((sum, s) => sum + Math.pow(s.values.bInggris, 2), 0)),
        budiPekerti: Math.sqrt(matrix.reduce((sum, s) => sum + Math.pow(s.values.budiPekerti, 2), 0))
    };
    
    // Normalize each value
    return matrix.map(student => {
        return {
            id: student.id,
            name: student.name,
            values: {
                agama: student.values.agama / sumOfSquares.agama,
                pancasila: student.values.pancasila / sumOfSquares.pancasila,
                bIndonesia: student.values.bIndonesia / sumOfSquares.bIndonesia,
                matematika: student.values.matematika / sumOfSquares.matematika,
                ipas: student.values.ipas / sumOfSquares.ipas,
                pjok: student.values.pjok / sumOfSquares.pjok,
                seniBudaya: student.values.seniBudaya / sumOfSquares.seniBudaya,
                bInggris: student.values.bInggris / sumOfSquares.bInggris,
                budiPekerti: student.values.budiPekerti / sumOfSquares.budiPekerti
            }
        };
    });
}

function displayTOPSISNormalizedMatrix(matrix) {
    const table = document.getElementById('topsisNormalizedMatrix');
    table.innerHTML = '';
    
    // Create header
    const header = document.createElement('thead');
    header.innerHTML = `
        <tr>
            <th>Nama</th>
            <th>Agama</th>
            <th>Pancasila</th>
            <th>B. Indonesia</th>
            <th>Matematika</th>
            <th>IPAS</th>
            <th>PJOK</th>
            <th>Seni Budaya</th>
            <th>B. Inggris</th>
            <th>Budi Pekerti</th>
        </tr>
    `;
    table.appendChild(header);
    
    // Create body
    const body = document.createElement('tbody');
    matrix.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.values.agama.toFixed(4)}</td>
            <td>${student.values.pancasila.toFixed(4)}</td>
            <td>${student.values.bIndonesia.toFixed(4)}</td>
            <td>${student.values.matematika.toFixed(4)}</td>
            <td>${student.values.ipas.toFixed(4)}</td>
            <td>${student.values.pjok.toFixed(4)}</td>
            <td>${student.values.seniBudaya.toFixed(4)}</td>
            <td>${student.values.bInggris.toFixed(4)}</td>
            <td>${student.values.budiPekerti.toFixed(4)}</td>
        `;
        body.appendChild(row);
    });
    table.appendChild(body);
}

function applyTOPSISWeights(matrix, weights) {
    return matrix.map(student => {
        return {
            id: student.id,
            name: student.name,
            values: {
                agama: student.values.agama * weights.agama,
                pancasila: student.values.pancasila * weights.pancasila,
                bIndonesia: student.values.bIndonesia * weights.bIndonesia,
                matematika: student.values.matematika * weights.matematika,
                ipas: student.values.ipas * weights.ipas,
                pjok: student.values.pjok * weights.pjok,
                seniBudaya: student.values.seniBudaya * weights.seniBudaya,
                bInggris: student.values.bInggris * weights.bInggris,
                budiPekerti: student.values.budiPekerti * weights.budiPekerti
            }
        };
    });
}

function displayTOPSISWeightedMatrix(matrix) {
    const table = document.getElementById('topsisWeightedMatrix');
    table.innerHTML = '';
    
    // Create header
    const header = document.createElement('thead');
    header.innerHTML = `
        <tr>
            <th>Nama</th>
            <th>Agama</th>
            <th>Pancasila</th>
            <th>B. Indonesia</th>
            <th>Matematika</th>
            <th>IPAS</th>
            <th>PJOK</th>
            <th>Seni Budaya</th>
            <th>B. Inggris</th>
            <th>Budi Pekerti</th>
        </tr>
    `;
    table.appendChild(header);
    
    // Create body
    const body = document.createElement('tbody');
    matrix.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.values.agama.toFixed(4)}</td>
            <td>${student.values.pancasila.toFixed(4)}</td>
            <td>${student.values.bIndonesia.toFixed(4)}</td>
            <td>${student.values.matematika.toFixed(4)}</td>
            <td>${student.values.ipas.toFixed(4)}</td>
            <td>${student.values.pjok.toFixed(4)}</td>
            <td>${student.values.seniBudaya.toFixed(4)}</td>
            <td>${student.values.bInggris.toFixed(4)}</td>
            <td>${student.values.budiPekerti.toFixed(4)}</td>
        `;
        body.appendChild(row);
    });
    table.appendChild(body);
}

function calculateTOPSISIdealSolutions(matrix) {
    // Find max and min values for each criterion
    const maxValues = {
        agama: Math.max(...matrix.map(s => s.values.agama)),
        pancasila: Math.max(...matrix.map(s => s.values.pancasila)),
        bIndonesia: Math.max(...matrix.map(s => s.values.bIndonesia)),
        matematika: Math.max(...matrix.map(s => s.values.matematika)),
        ipas: Math.max(...matrix.map(s => s.values.ipas)),
        pjok: Math.max(...matrix.map(s => s.values.pjok)),
        seniBudaya: Math.max(...matrix.map(s => s.values.seniBudaya)),
        bInggris: Math.max(...matrix.map(s => s.values.bInggris)),
        budiPekerti: Math.max(...matrix.map(s => s.values.budiPekerti))
    };
    
    const minValues = {
        agama: Math.min(...matrix.map(s => s.values.agama)),
        pancasila: Math.min(...matrix.map(s => s.values.pancasila)),
        bIndonesia: Math.min(...matrix.map(s => s.values.bIndonesia)),
        matematika: Math.min(...matrix.map(s => s.values.matematika)),
        ipas: Math.min(...matrix.map(s => s.values.ipas)),
        pjok: Math.min(...matrix.map(s => s.values.pjok)),
        seniBudaya: Math.min(...matrix.map(s => s.values.seniBudaya)),
        bInggris: Math.min(...matrix.map(s => s.values.bInggris)),
        budiPekerti: Math.min(...matrix.map(s => s.values.budiPekerti))
    };
    
    return {
        positive: maxValues,
        negative: minValues
    };
}

function displayTOPSISIdealSolutions(idealSolutions) {
    const table = document.getElementById('topsisIdealSolutions');
    table.innerHTML = '';
    
    // Create header
    const header = document.createElement('thead');
    header.innerHTML = `
        <tr>
            <th>Kriteria</th>
            <th>Solusi Ideal Positif (A+)</th>
            <th>Solusi Ideal Negatif (A-)</th>
        </tr>
    `;
    table.appendChild(header);
    
    // Create body
    const body = document.createElement('tbody');
    const criteria = ['agama', 'pancasila', 'bIndonesia', 'matematika', 'ipas', 'pjok', 'seniBudaya', 'bInggris', 'budiPekerti'];
    const criteriaNames = ['Agama', 'Pancasila', 'B. Indonesia', 'Matematika', 'IPAS', 'PJOK', 'Seni Budaya', 'B. Inggris', 'Budi Pekerti'];
    
    criteria.forEach((criterion, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${criteriaNames[index]}</td>
            <td>${idealSolutions.positive[criterion].toFixed(4)}</td>
            <td>${idealSolutions.negative[criterion].toFixed(4)}</td>
        `;
        body.appendChild(row);
    });
    table.appendChild(body);
}

function calculateTOPSISDistances(matrix, idealSolutions) {
    return matrix.map(student => {
        // Calculate distance to positive ideal solution
        let positiveDistance = 0;
        positiveDistance += Math.pow(student.values.agama - idealSolutions.positive.agama, 2);
        positiveDistance += Math.pow(student.values.pancasila - idealSolutions.positive.pancasila, 2);
        positiveDistance += Math.pow(student.values.bIndonesia - idealSolutions.positive.bIndonesia, 2);
        positiveDistance += Math.pow(student.values.matematika - idealSolutions.positive.matematika, 2);
        positiveDistance += Math.pow(student.values.ipas - idealSolutions.positive.ipas, 2);
        positiveDistance += Math.pow(student.values.pjok - idealSolutions.positive.pjok, 2);
        positiveDistance += Math.pow(student.values.seniBudaya - idealSolutions.positive.seniBudaya, 2);
        positiveDistance += Math.pow(student.values.bInggris - idealSolutions.positive.bInggris, 2);
        positiveDistance += Math.pow(student.values.budiPekerti - idealSolutions.positive.budiPekerti, 2);
        positiveDistance = Math.sqrt(positiveDistance);
        
        // Calculate distance to negative ideal solution
        let negativeDistance = 0;
        negativeDistance += Math.pow(student.values.agama - idealSolutions.negative.agama, 2);
        negativeDistance += Math.pow(student.values.pancasila - idealSolutions.negative.pancasila, 2);
        negativeDistance += Math.pow(student.values.bIndonesia - idealSolutions.negative.bIndonesia, 2);
        negativeDistance += Math.pow(student.values.matematika - idealSolutions.negative.matematika, 2);
        negativeDistance += Math.pow(student.values.ipas - idealSolutions.negative.ipas, 2);
        negativeDistance += Math.pow(student.values.pjok - idealSolutions.negative.pjok, 2);
        negativeDistance += Math.pow(student.values.seniBudaya - idealSolutions.negative.seniBudaya, 2);
        negativeDistance += Math.pow(student.values.bInggris - idealSolutions.negative.bInggris, 2);
        negativeDistance += Math.pow(student.values.budiPekerti - idealSolutions.negative.budiPekerti, 2);
        negativeDistance = Math.sqrt(negativeDistance);
        
        return {
            id: student.id,
            name: student.name,
            positiveDistance: positiveDistance,
            negativeDistance: negativeDistance
        };
    });
}

function displayTOPSISDistances(distances) {
    const table = document.getElementById('topsisDistances');
    table.innerHTML = '';
    
    // Create header
    const header = document.createElement('thead');
    header.innerHTML = `
        <tr>
            <th>Nama</th>
            <th>Jarak ke Solusi Ideal Positif (D+)</th>
            <th>Jarak ke Solusi Ideal Negatif (D-)</th>
        </tr>
    `;
    table.appendChild(header);
    
    // Create body
    const body = document.createElement('tbody');
    distances.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.positiveDistance.toFixed(4)}</td>
            <td>${student.negativeDistance.toFixed(4)}</td>
        `;
        body.appendChild(row);
    });
    table.appendChild(body);
}

function calculateTOPSISPreferenceValues(distances) {
    const preferenceValues = distances.map(student => {
        const preferenceValue = student.negativeDistance / (student.negativeDistance + student.positiveDistance);
        return {
            id: student.id,
            name: student.name,
            preferenceValue: preferenceValue
        };
    });
    
    // Sort by preference value (descending)
    preferenceValues.sort((a, b) => b.preferenceValue - a.preferenceValue);
    
    // Add rank
    preferenceValues.forEach((student, index) => {
        student.rank = index + 1;
    });
    
    return preferenceValues;
}

function displayTOPSISFinalRanking(scores) {
    const table = document.getElementById('topsisFinalRanking');
    table.innerHTML = '';
    
    // Create header
    const header = document.createElement('thead');
    header.innerHTML = `
        <tr>
            <th>Rank</th>
            <th>Nama</th>
            <th>Nilai Preferensi (V)</th>
        </tr>
    `;
    table.appendChild(header);
    
    // Create body
    const body = document.createElement('tbody');
    scores.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.rank}</td>
            <td>${student.name}</td>
            <td>${student.preferenceValue.toFixed(4)}</td>
        `;
        body.appendChild(row);
    });
    table.appendChild(body);
}

// Generate Final Results
function generateFinalResults() {
    if (!sawResults || !topsisResults) {
        showToast('Harap lakukan perhitungan SAW dan TOPSIS terlebih dahulu!', 'warning');
        return;
    }
    
    // Display rankings
    displaySAWRanking();
    displayTOPSISRanking();
    
    // Create comparison chart
    createComparisonChart();
    
    // Display best students
    displayBestStudents();
    
    // Show results
    document.getElementById('finalResults').style.display = 'block';
    
    // Show success message
    showToast('Hasil akhir berhasil dibuat!', 'success');
}

function displaySAWRanking() {
    const container = document.getElementById('sawRankingList');
    container.innerHTML = '';
    
    sawResults.slice(0, 10).forEach(student => {
        const rankClass = student.rank === 1 ? 'rank-1' : 
                          student.rank === 2 ? 'rank-2' : 
                          student.rank === 3 ? 'rank-3' : 'rank-other';
        
        const item = document.createElement('div');
        item.className = 'd-flex align-items-center mb-2';
        item.innerHTML = `
            <span class="rank-badge ${rankClass}">${student.rank}</span>
            <div class="flex-grow-1">
                <div>${student.name}</div>
                <small class="text-muted">Skor: ${student.score.toFixed(4)}</small>
            </div>
        `;
        container.appendChild(item);
    });
}

function displayTOPSISRanking() {
    const container = document.getElementById('topsisRankingList');
    container.innerHTML = '';
    
    topsisResults.slice(0, 10).forEach(student => {
        const rankClass = student.rank === 1 ? 'rank-1' : 
                          student.rank === 2 ? 'rank-2' : 
                          student.rank === 3 ? 'rank-3' : 'rank-other';
        
        const item = document.createElement('div');
        item.className = 'd-flex align-items-center mb-2';
        item.innerHTML = `
            <span class="rank-badge ${rankClass}">${student.rank}</span>
            <div class="flex-grow-1">
                <div>${student.name}</div>
                <small class="text-muted">Nilai Preferensi: ${student.preferenceValue.toFixed(4)}</small>
            </div>
        `;
        container.appendChild(item);
    });
}

function createComparisonChart() {
    const ctx = document.getElementById('comparisonChart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (comparisonChart) {
        comparisonChart.destroy();
    }
    
    // Prepare data - only show top 10 for better readability
    const top10Students = students.slice(0, 10);
    const labels = top10Students.map(s => s.name);
    const sawData = top10Students.map(s => {
        const result = sawResults.find(r => r.id === s.id);
        return result ? result.score : 0;
    });
    const topsisData = top10Students.map(s => {
        const result = topsisResults.find(r => r.id === s.id);
        return result ? result.preferenceValue : 0;
    });
    
    // Create new chart
    comparisonChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'SAW',
                    data: sawData,
                    backgroundColor: 'rgba(26, 95, 180, 0.7)',
                    borderColor: 'rgba(26, 95, 180, 1)',
                    borderWidth: 1
                },
                {
                    label: 'TOPSIS',
                    data: topsisData,
                    backgroundColor: 'rgba(98, 160, 234, 0.7)',
                    borderColor: 'rgba(98, 160, 234, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function displayBestStudents() {
    // Best SAW student
    const bestSAW = sawResults[0];
    const bestSAWContainer = document.getElementById('bestStudentSAW');
    bestSAWContainer.innerHTML = `
        <div class="text-center">
            <div class="rank-badge rank-1 mx-auto mb-3" style="width: 60px; height: 60px; line-height: 60px; font-size: 24px;">1</div>
            <h5>${bestSAW.name}</h5>
            <p>Skor: ${bestSAW.score.toFixed(4)}</p>
        </div>
    `;
    
    // Best TOPSIS student
    const bestTOPSIS = topsisResults[0];
    const bestTOPSISContainer = document.getElementById('bestStudentTOPSIS');
    bestTOPSISContainer.innerHTML = `
        <div class="text-center">
            <div class="rank-badge rank-1 mx-auto mb-3" style="width: 60px; height: 60px; line-height: 60px; font-size: 24px;">1</div>
            <h5>${bestTOPSIS.name}</h5>
            <p>Nilai Preferensi: ${bestTOPSIS.preferenceValue.toFixed(4)}</p>
        </div>
    `;
}

// Toast notification
function showToast(message, type) {
    const toastContainer = document.getElementById('toastContainer') || createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type === 'success' ? 'success' : type === 'warning' ? 'warning' : 'danger'} border-0`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    toast.setAttribute('aria-atomic', 'true');
    
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
    
    // Remove toast after it's hidden
    toast.addEventListener('hidden.bs.toast', function () {
        toast.remove();
    });
}

function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    container.id = 'toastContainer';
    document.body.appendChild(container);
    return container;
}