function formatCurrency(num) {
    return "₹ " + num.toLocaleString('en-IN');
}

function calculateAge() {
    let year = document.getElementById('constYear').value;
    let currentYear = new Date().getFullYear();
    if(year && year > 1900 && year <= currentYear) {
        document.getElementById('age').value = currentYear - year;
        calculateValuation();
    }
}

function toggleAmenity(checkbox, inputId, defaultVal) {
    let inputField = document.getElementById(inputId);
    if (checkbox.checked) {
        inputField.value = defaultVal; 
    } else {
        inputField.value = 0; 
    }
    calculateValuation(); 
}

function calculateValuation() {
    let landArea = parseFloat(document.getElementById('landArea').value) || 0;
    let landRate = parseFloat(document.getElementById('landRate').value) || 0;
    let totalLand = landArea * landRate;

    let bArea = parseFloat(document.getElementById('buildArea').value) || 0;
    let bRate = parseFloat(document.getElementById('buildRate').value) || 0;
    let age = parseFloat(document.getElementById('age').value) || 0;
    let life = parseFloat(document.getElementById('totalLife').value) || 60;

    let replacementCost = bArea * bRate;
    let salvageValue = replacementCost * 0.10; 
    let depreciableAmount = replacementCost - salvageValue;
    let depreciation = 0;

    if (age < life) {
        depreciation = (depreciableAmount / life) * age;
    } else {
        depreciation = depreciableAmount; 
    }
    
    let netBuilding = replacementCost - depreciation;

    let amenityIds = ['amWall', 'amGate', 'amSump', 'amPark', 'amLift', 'amGen', 'amElec', 'amOther'];
    let totalAmenities = 0;
    amenityIds.forEach(function(id) {
        totalAmenities += parseFloat(document.getElementById(id).value) || 0;
    });

    let finalValue = totalLand + netBuilding + totalAmenities;

    document.getElementById('resLand').innerText = formatCurrency(Math.round(totalLand));
    document.getElementById('resBuild').innerText = formatCurrency(Math.round(netBuilding));
    document.getElementById('resAmenity').innerText = "+ " + formatCurrency(Math.round(totalAmenities));
    document.getElementById('resFinal').innerText = formatCurrency(Math.round(finalValue));
}

// --- UPDATED: MULTI-IMAGE & DELETE FUNCTIONALITY ---
function handleMultiUpload(input, containerId) {
    const container = document.getElementById(containerId);
    const files = input.files;

    if (files.length > 0) {
        Array.from(files).forEach(file => {
            const reader = new FileReader();
            reader.onload = function(e) {
                // Create Wrapper
                const wrapper = document.createElement('div');
                wrapper.className = 'img-wrapper';

                // Create Image
                const img = document.createElement('img');
                img.src = e.target.result;
                
                // Create Delete Button
                const btn = document.createElement('button');
                btn.className = 'btn-delete';
                btn.innerHTML = '×';
                btn.onclick = function() {
                    wrapper.remove(); // Remove this specific image wrapper
                };

                // Assemble
                wrapper.appendChild(img);
                wrapper.appendChild(btn);
                container.appendChild(wrapper);
            };
            reader.readAsDataURL(file);
        });
    }
    
    // Reset input value so the same file can be selected again if needed
    input.value = '';
}

/* --- ADD THIS NEW FUNCTION TO YOUR SCRIPT SECTION --- */
function resizeAndPrint() {
    // 1. Select all textareas
    const textareas = document.querySelectorAll('textarea');
    
    // 2. Loop through them and set height to scrollHeight (content height)
    textareas.forEach(textarea => {
        textarea.style.height = 'auto'; // Reset height to recalculate
        textarea.style.height = (textarea.scrollHeight) + 'px'; // Set to content height
    });

    // 3. Trigger the print dialog
    window.print();
}

// Optional: Auto-expand while typing for better User Experience
document.addEventListener('input', function (event) {
    if (event.target.tagName.toLowerCase() !== 'textarea') return;
    event.target.style.height = 'auto';
    event.target.style.height = (event.target.scrollHeight) + 'px';
});