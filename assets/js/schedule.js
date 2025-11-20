const scheduleData = [
    {
        id: 1,
        date: '2025-01-15',
        title: 'Swimming - 100m Freestyle Finals',
        location: 'National Aquatic Centre',
        time: '7:00 PM',
        sport: 'Swimming',
        status: 'live'
    },
    {
        id: 2,
        date: '2025-01-16',
        title: 'Badminton - Men\'s Singles Semifinals',
        location: 'Axiata Arena',
        time: '2:00 PM',
        sport: 'Badminton',
        status: 'upcoming'
    },
    {
        id: 3,
        date: '2025-01-17',
        title: 'Athletics - 100m Finals',
        location: 'National Stadium',
        time: '8:00 PM',
        sport: 'Athletics',
        status: 'upcoming'
    },
    {
        id: 4,
        date: '2025-01-18',
        title: 'Weightlifting - Finals',
        location: 'National Sports Complex',
        time: '4:00 PM',
        sport: 'Weightlifting',
        status: 'upcoming'
    },
    {
        id: 5,
        date: '2025-01-19',
        title: 'Football - Malaysia vs Thailand',
        location: 'Bukit Jalil Stadium',
        time: '9:00 PM',
        sport: 'Football',
        status: 'upcoming'
    },
    {
        id: 6,
        date: '2025-01-20',
        title: 'Diving - 10m Platform Finals',
        location: 'National Aquatic Centre',
        time: '3:00 PM',
        sport: 'Diving',
        status: 'completed'
    },
    {
        id: 7,
        date: '2025-01-20',
        title: 'Archery - Individual Recurve Finals',
        location: 'Archery Range, Bukit Jalil',
        time: '5:00 PM',
        sport: 'Archery',
        status: 'upcoming'
    }
];

function getStatusBadgeClass(status) {
    switch (status) {
        case 'live':
            return 'bg-red-500/20 text-red-300 border border-red-500/40';
        case 'completed':
            return 'bg-gray-500/20 text-gray-300 border border-gray-500/40';
        default:
            return 'bg-accent/20 text-accent border border-accent/40';
    }
}

function renderScheduleCards(list) {
    const grid = document.getElementById('schedule-grid');
    const count = document.getElementById('schedule-count');
    if (!grid) return;

    grid.innerHTML = '';
    list.forEach(event => {
        const eventDate = new Date(event.date);
        const day = eventDate.getDate().toString().padStart(2, '0');
        const month = eventDate.toLocaleString('en-US', { month: 'short' }).toUpperCase();
        const card = document.createElement('article');
        card.className = 'card border border-dark-border hover:border-accent transition-colors reveal';
        card.innerHTML = `
            <div class="flex items-center justify-between border-b border-dark-border px-6 py-4">
                <div>
                    <p class="text-4xl font-bold text-white leading-none">${day}</p>
                    <p class="text-sm uppercase tracking-wide text-gray-400">${month}</p>
                </div>
                <span class="px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadgeClass(event.status)}">${event.status}</span>
            </div>
            <div class="p-6 space-y-3">
                <div>
                    <h4 class="text-xl font-bold text-white">${event.title}</h4>
                    <p class="text-gray-400 text-sm">${event.location}</p>
                </div>
                <div class="flex items-center justify-between text-sm text-gray-400">
                    <span>⏰ ${event.time}</span>
                    <span>🏅 ${event.sport}</span>
                </div>
                <button class="w-full bg-dark-border hover:bg-accent text-white py-2 rounded-lg text-sm font-semibold transition-colors">Add Reminder</button>
            </div>
        `;
        grid.appendChild(card);
    });

    if (count) {
        count.textContent = `${list.length} Events`;
    }
}

function filterSchedule() {
    const sportFilter = document.getElementById('schedule-sport-filter')?.value || 'all';
    const statusFilter = document.getElementById('schedule-status-filter')?.value || 'all';
    const dateFilter = document.getElementById('schedule-date-filter')?.value || 'all';
    const searchTerm = document.getElementById('schedule-search')?.value.trim().toLowerCase() || '';

    const today = new Date();

    const filtered = scheduleData.filter(event => {
        const matchesSport = sportFilter === 'all' || event.sport === sportFilter;
        const matchesStatus = statusFilter === 'all' || event.status === statusFilter;
        const matchesDate = matchDateRange(event, dateFilter, today);
        const matchesSearch = !searchTerm || event.title.toLowerCase().includes(searchTerm) || event.location.toLowerCase().includes(searchTerm);
        return matchesSport && matchesStatus && matchesDate && matchesSearch;
    });

    renderScheduleCards(filtered);
}

function matchDateRange(event, filter, today) {
    if (filter === 'all') return true;

    const eventDate = new Date(event.date);
    const oneDay = 1000 * 60 * 60 * 24;
    const diffDays = Math.floor((eventDate.setHours(0,0,0,0) - today.setHours(0,0,0,0)) / oneDay);

    switch (filter) {
        case 'today':
            return diffDays === 0;
        case 'week':
            return diffDays >= 0 && diffDays <= 7;
        case 'month':
            return diffDays >= 0 && diffDays <= 30;
        default:
            return true;
    }
}

function initializeSchedulePage() {
    renderScheduleCards(scheduleData);

    document.getElementById('schedule-sport-filter')?.addEventListener('change', filterSchedule);
    document.getElementById('schedule-status-filter')?.addEventListener('change', filterSchedule);
    document.getElementById('schedule-date-filter')?.addEventListener('change', filterSchedule);
    document.getElementById('schedule-search')?.addEventListener('input', filterSchedule);

    initScrollAnimations();
}

document.addEventListener('DOMContentLoaded', initializeSchedulePage);
