// SEA Games Tracker JavaScript

// Medal tally data
const medalTally = [
    { country: "Malaysia", flag: "", gold: 12, silver: 8, bronze: 15, total: 35 },
    { country: "Thailand", flag: "", gold: 15, silver: 12, bronze: 10, total: 37 },
    { country: "Vietnam", flag: "", gold: 10, silver: 15, bronze: 12, total: 37 },
    { country: "Indonesia", flag: "", gold: 8, silver: 10, bronze: 14, total: 32 },
    { country: "Singapore", flag: "", gold: 7, silver: 5, bronze: 8, total: 20 },
    { country: "Philippines", flag: "", gold: 5, silver: 8, bronze: 12, total: 25 }
];

// Medal Tally Data
const medalTallyData = [
    { country: 'Malaysia', flag: '', gold: 15, silver: 10, bronze: 12, total: 37 },
    { country: 'Thailand', flag: '', gold: 18, silver: 8, bronze: 15, total: 41 },
    { country: 'Indonesia', flag: '', gold: 12, silver: 14, bronze: 10, total: 36 },
    { country: 'Singapore', flag: '', gold: 8, silver: 12, bronze: 9, total: 29 },
    { country: 'Vietnam', flag: '', gold: 10, silver: 11, bronze: 8, total: 29 },
    { country: 'Philippines', flag: '', gold: 7, silver: 9, bronze: 12, total: 28 }
];

// Initialize medal tally with IDs
function initializeMedalTally() {
    const tableBody = document.querySelector('#medal-tally tbody');
    if (tableBody) {
        tableBody.innerHTML = '';
        medalTallyData.forEach((country, index) => {
            const row = document.createElement('tr');
            row.id = `medal-row-${index}`;
            row.className = country.country === 'Malaysia' ? 'highlight-malaysia' : '';
            row.innerHTML = `
                <td class="py-4 px-6">
                    <div class="flex items-center">
                        <span class="text-2xl mr-3">${country.flag}</span>
                        <span class="text-lg">${country.country}</span>
                    </div>
                </td>
                <td class="text-center py-4 font-bold text-accent text-lg">${country.gold}</td>
                <td class="text-center py-4 text-lg">${country.silver}</td>
                <td class="text-center py-4 text-lg">${country.bronze}</td>
                <td class="text-center py-4 font-semibold text-lg">${country.total}</td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
    // Initialize medal tally
    initializeMedalTally();
});
