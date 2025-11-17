// SEA Games Tracker JavaScript

// Athlete data
const athletes = [
    {
        id: 1,
        name: "Lee Chong Wei Jr.",
        sport: "Badminton",
        event: "Men's Singles",
        age: 25,
        medals: { gold: 3, silver: 1, bronze: 0 },
        ranking: 2,
        performance: "Won gold in last SEA Games, currently ranked #2 in world",
        upcomingEvents: ["Men's Singles - Semifinals", "Men's Doubles - Quarterfinals"],
        image: "https://images.unsplash.com/photo-1608196678348-10054f50c499?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2274"
    },
    {
        id: 2,
        name: "Nur Suryani Mohamed Taibi",
        sport: "Shooting",
        event: "Women's 10m Air Rifle",
        age: 28,
        medals: { gold: 1, silver: 2, bronze: 1 },
        ranking: 5,
        performance: "Consistent performer, bronze medalist in last SEA Games",
        upcomingEvents: ["Women's 10m Air Rifle - Finals", "Women's 50m Rifle - Qualification"],
        image: "https://plus.unsplash.com/premium_photo-1664475744817-7155c591ad8e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2670"
    },
    {
        id: 3,
        name: "Azharul Islam",
        sport: "Swimming",
        event: "Men's 100m Freestyle",
        age: 22,
        medals: { gold: 2, silver: 3, bronze: 1 },
        ranking: 8,
        performance: "Rising star, broke national record last month",
        upcomingEvents: ["Men's 100m Freestyle - Finals", "Men's 4x100m Freestyle Relay - Finals"],
        image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 4,
        name: "Pandelela Rinong",
        sport: "Diving",
        event: "Women's 10m Platform",
        age: 26,
        medals: { gold: 4, silver: 2, bronze: 1 },
        ranking: 3,
        performance: "Olympic medalist, multiple SEA Games gold medals",
        upcomingEvents: ["Women's 10m Platform - Finals", "Women's Synchronized 10m Platform - Finals"],
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 5,
        name: "Khairul Anuar Mohamad",
        sport: "Archery",
        event: "Men's Individual Recurve",
        age: 30,
        medals: { gold: 2, silver: 1, bronze: 2 },
        ranking: 12,
        performance: "Experienced archer, consistent medal winner",
        upcomingEvents: ["Men's Individual Recurve - Finals", "Men's Team Recurve - Finals"],
        image: "https://images.unsplash.com/photo-1530549387789-4c10172666635?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 6,
        name: "G. Jayamalar",
        sport: "Athletics",
        event: "Women's 100m Hurdles",
        age: 24,
        medals: { gold: 1, silver: 3, bronze: 0 },
        ranking: 15,
        performance: "National record holder, improving performance",
        upcomingEvents: ["Women's 100m Hurdles - Finals", "Women's 4x100m Relay - Finals"],
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    }
];

// Event schedule data
const events = [
    {
        id: 1,
        date: "2025-01-15",
        day: 15,
        month: "JAN",
        title: "Swimming - 100m Freestyle Finals",
        location: "National Aquatic Centre",
        time: "19:00",
        malaysianParticipants: true,
        category: "swimming"
    },
    {
        id: 2,
        date: "2025-01-16",
        day: 16,
        month: "JAN",
        title: "Badminton - Men's Singles Semifinals",
        location: "Kuala Lumpur Badminton Stadium",
        time: "14:00",
        malaysianParticipants: true,
        category: "badminton"
    },
    {
        id: 3,
        date: "2025-01-17",
        day: 17,
        month: "JAN",
        title: "Athletics - 100m Finals",
        location: "National Stadium",
        time: "20:00",
        malaysianParticipants: true,
        category: "athletics"
    },
    {
        id: 4,
        date: "2025-01-18",
        day: 18,
        month: "JAN",
        title: "Weightlifting - Finals",
        location: "National Sports Complex",
        time: "16:00",
        malaysianParticipants: true,
        category: "weightlifting"
    },
    {
        id: 5,
        date: "2025-01-19",
        day: 19,
        month: "JAN",
        title: "Diving - 10m Platform Finals",
        location: "National Aquatic Centre",
        time: "15:00",
        malaysianParticipants: true,
        category: "diving"
    },
    {
        id: 6,
        date: "2025-01-20",
        day: 20,
        month: "JAN",
        title: "Archery - Individual Recurve Finals",
        location: "Archery Range, Bukit Jalil",
        time: "17:00",
        malaysianParticipants: true,
        category: "archery"
    }
];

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

// Event Schedule Data
const eventScheduleData = [
    {
        id: 1,
        date: '15',
        month: 'JAN',
        title: 'Opening Ceremony',
        time: '8:00 PM',
        location: 'National Stadium',
        sport: 'All Sports',
        status: 'completed'
    },
    {
        id: 2,
        date: '16',
        month: 'JAN',
        title: 'Badminton - Men\'s Singles Final',
        time: '2:00 PM',
        location: 'Axiata Arena',
        sport: 'Badminton',
        status: 'completed'
    },
    {
        id: 3,
        date: '17',
        month: 'JAN',
        title: 'Swimming - 100m Freestyle',
        time: '7:00 PM',
        location: 'National Aquatic Centre',
        sport: 'Swimming',
        status: 'upcoming'
    },
    {
        id: 4,
        date: '18',
        month: 'JAN',
        title: 'Football - Malaysia vs Thailand',
        time: '7:00 PM',
        location: 'MABA Stadium',
        sport: 'Football',
        status: 'upcoming'
    }
];

// Filter athletes by sport
function filterAthletes() {
    const sportFilter = document.getElementById('sport-filter').value;
    const countryFilter = document.getElementById('country-filter').value;
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    const athleteCards = document.querySelectorAll('.athlete-card');
    let visibleCount = 0;
    
    athleteCards.forEach(card => {
        const sport = card.dataset.sport;
        const name = card.querySelector('h3').textContent.toLowerCase();
        
        let show = true;
        
        // Sport filter
        if (sportFilter !== 'all' && sport !== sportFilter) {
            show = false;
        }
        
        // Search filter
        if (searchTerm && !name.includes(searchTerm)) {
            show = false;
        }
        
        card.style.display = show ? 'block' : 'none';
        if (show) visibleCount++;
    });
    
    // Update count (if count element exists)
    const countElement = document.getElementById('athlete-count');
    if (countElement) {
        countElement.textContent = `${visibleCount} Athletes`;
    }
}

// Filter events by sport
function filterEvents() {
    const sportFilter = document.getElementById('sport-filter').value;
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    const eventItems = document.querySelectorAll('.event-schedule-item-compact');
    let visibleCount = 0;
    
    eventItems.forEach(item => {
        const sport = item.dataset.sport;
        const title = item.querySelector('h4').textContent.toLowerCase();
        
        let show = true;
        
        // Sport filter
        if (sportFilter !== 'all' && sport !== sportFilter) {
            show = false;
        }
        
        // Search filter
        if (searchTerm && !title.includes(searchTerm)) {
            show = false;
        }
        
        item.style.display = show ? 'block' : 'none';
        if (show) visibleCount++;
    });
    
    // Update count (if count element exists)
    const countElement = document.getElementById('event-count');
    if (countElement) {
        countElement.textContent = `${visibleCount} Events`;
    }
}

// Search medal tally
function searchMedalTally() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const rows = document.querySelectorAll('#medal-tally tbody tr');
    
    rows.forEach(row => {
        const country = row.querySelector('td').textContent.toLowerCase();
        
        if (country.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Sort medal tally
function sortMedalTally(sortBy) {
    const tbody = document.querySelector('#medal-tally tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    rows.sort((a, b) => {
        switch(sortBy) {
            case 'gold':
                const goldA = parseInt(a.cells[1].textContent);
                const goldB = parseInt(b.cells[1].textContent);
                return goldB - goldA;
            case 'silver':
                const silverA = parseInt(a.cells[2].textContent);
                const silverB = parseInt(b.cells[2].textContent);
                return silverB - silverA;
            case 'bronze':
                const bronzeA = parseInt(a.cells[3].textContent);
                const bronzeB = parseInt(b.cells[3].textContent);
                return bronzeB - bronzeA;
            case 'total':
                const totalA = parseInt(a.cells[4].textContent);
                const totalB = parseInt(b.cells[4].textContent);
                return totalB - totalA;
            case 'country':
                const countryA = a.cells[0].textContent.trim();
                const countryB = b.cells[0].textContent.trim();
                return countryA.localeCompare(countryB);
            default:
                return 0;
        }
    });
    
    rows.forEach(row => tbody.appendChild(row));
}

// Show athlete details modal
function showAthleteDetails(athleteId) {
    const athlete = athletes.find(a => a.id === athleteId);
    if (!athlete) return;
    
    const modal = document.getElementById('athlete-modal');
    const modalContent = document.getElementById('athlete-modal-content');
    
    modalContent.innerHTML = `
        <div class="flex justify-between items-start mb-6">
            <div>
                <h2 class="text-3xl font-bold text-white mb-2">${athlete.name}</h2>
                <p class="text-accent text-lg">${athlete.sport} - ${athlete.event}</p>
            </div>
            <button onclick="closeAthleteModal()" class="text-gray-400 hover:text-white text-2xl">×</button>
        </div>
        
        <div class="grid md:grid-cols-2 gap-8">
            <div>
                <img src="${athlete.image}" alt="${athlete.name}" class="w-full h-64 object-cover rounded-lg mb-4">
                <div class="flex space-x-4 mb-4">
                    <div class="text-center">
                        <div class="text-2xl font-bold text-accent">${athlete.medals.gold}</div>
                        <div class="text-sm text-gray-400">Gold</div>
                    </div>
                    <div class="text-center">
                        <div class="text-2xl font-bold text-gray-300">${athlete.medals.silver}</div>
                        <div class="text-sm text-gray-400">Silver</div>
                    </div>
                    <div class="text-center">
                        <div class="text-2xl font-bold text-orange-600">${athlete.medals.bronze}</div>
                        <div class="text-sm text-gray-400">Bronze</div>
                    </div>
                </div>
            </div>
            
            <div>
                <div class="mb-6">
                    <h3 class="text-xl font-bold text-white mb-3">Performance Overview</h3>
                    <p class="text-gray-300 mb-4">${athlete.performance}</p>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <span class="text-gray-400">Age:</span>
                            <span class="text-white ml-2">${athlete.age}</span>
                        </div>
                        <div>
                            <span class="text-gray-400">World Ranking:</span>
                            <span class="text-white ml-2">#${athlete.ranking}</span>
                        </div>
                    </div>
                </div>
                
                <div>
                    <h3 class="text-xl font-bold text-white mb-3">Upcoming Events</h3>
                    <div class="space-y-2">
                        ${athlete.upcomingEvents.map(event => `
                            <div class="bg-dark-card border border-dark-border rounded p-3">
                                <div class="text-white">${event}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Close athlete modal
function closeAthleteModal() {
    const modal = document.getElementById('athlete-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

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

// Initialize event schedule with IDs
function initializeEventSchedule() {
    const eventContainer = document.querySelector('#schedule .p-6');
    if (eventContainer) {
        const eventGrid = eventContainer.querySelector('.space-y-4');
        if (eventGrid) {
            eventGrid.innerHTML = '';
            eventScheduleData.forEach(event => {
                const eventItem = document.createElement('div');
                eventItem.id = `event-${event.id}`;
                eventItem.className = 'event-schedule-item-compact';
                eventItem.setAttribute('data-sport', event.sport);
                eventItem.setAttribute('data-status', event.status);
                eventItem.innerHTML = `
                    <div class="event-header-compact">
                        <div class="event-date-compact event-date-primary">
                            <div class="day">${event.date}</div>
                            <div class="month">${event.month}</div>
                        </div>
                        <div class="event-info-compact">
                            <h4 class="font-semibold text-white">${event.title}</h4>
                            <p class="text-gray-400 text-sm">${event.time} - ${event.location}</p>
                        </div>
                    </div>
                    <div class="event-details-compact">
                        <span class="text-accent text-sm">${event.sport}</span>
                    </div>
                `;
                eventGrid.appendChild(eventItem);
            });
        }
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize medal tally and event schedule
    initializeMedalTally();
    initializeEventSchedule();
    
    // Add event listeners for filters
    const sportFilter = document.getElementById('sport-filter');
    const countryFilter = document.getElementById('country-filter');
    const searchInput = document.getElementById('search-input');
    
    if (sportFilter) {
        sportFilter.addEventListener('change', function() {
            // Check which tab is active
            const activeTab = document.querySelector('.border-accent').textContent.trim();
            if (activeTab.includes('Athletes')) {
                filterAthletes();
            } else if (activeTab.includes('Schedule')) {
                filterEvents();
            }
        });
    }
    
    if (countryFilter) {
        countryFilter.addEventListener('change', function() {
            filterAthletes();
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            // Check which tab is active
            const activeTab = document.querySelector('.border-accent').textContent.trim();
            if (activeTab.includes('Athletes')) {
                filterAthletes();
            } else if (activeTab.includes('Schedule')) {
                filterEvents();
            } else if (activeTab.includes('Medal')) {
                searchMedalTally();
            }
        });
    }
    
    // Close modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAthleteModal();
        }
    });
    
    // Close modal on background click
    const athleteModal = document.getElementById('athlete-modal');
    if (athleteModal) {
        athleteModal.addEventListener('click', function(e) {
            if (e.target === athleteModal) {
                closeAthleteModal();
            }
        });
    }
});
