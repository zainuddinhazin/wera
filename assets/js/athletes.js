const athletesData = [
    {
        id: 1,
        name: "Lee Chong Wei Jr.",
        sport: "Badminton",
        event: "Men's Singles",
        age: 25,
        ranking: 2,
        medals: { gold: 3, silver: 1, bronze: 0 },
        image: "https://images.unsplash.com/photo-1608196678348-10054f50c499?auto=format&fit=crop&w=1000&q=80",
        bio: "Won gold in the last SEA Games and currently ranked #2 in the world."
    },
    {
        id: 2,
        name: "Nur Suryani Mohamed Taibi",
        sport: "Shooting",
        event: "Women's 10m Air Rifle",
        age: 28,
        ranking: 5,
        medals: { gold: 1, silver: 2, bronze: 1 },
        image: "https://plus.unsplash.com/premium_photo-1664475744817-7155c591ad8e?auto=format&fit=crop&w=1000&q=80",
        bio: "Consistent podium finisher with precision and calm under pressure."
    },
    {
        id: 3,
        name: "Azharul Islam",
        sport: "Swimming",
        event: "Men's 100m Freestyle",
        age: 22,
        ranking: 8,
        medals: { gold: 2, silver: 3, bronze: 1 },
        image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1000&q=80",
        bio: "Broke the national record last month and heading into peak form."
    },
    {
        id: 4,
        name: "Pandelela Rinong",
        sport: "Diving",
        event: "Women's 10m Platform",
        age: 26,
        ranking: 3,
        medals: { gold: 4, silver: 2, bronze: 1 },
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1000&q=80",
        bio: "Olympic medalist with graceful execution and fearless dives."
    },
    {
        id: 5,
        name: "Khairul Anuar Mohamad",
        sport: "Archery",
        event: "Men's Individual Recurve",
        age: 30,
        ranking: 12,
        medals: { gold: 2, silver: 1, bronze: 2 },
        image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1000&q=80",
        bio: "Veteran archer known for composure in high-stakes shoot-offs."
    },
    {
        id: 6,
        name: "G. Jayamalar",
        sport: "Athletics",
        event: "Women's 100m Hurdles",
        age: 24,
        ranking: 15,
        medals: { gold: 1, silver: 3, bronze: 0 },
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80",
        bio: "National record holder with explosive starts and crisp technique."
    }
];

function renderAthleteCards(list) {
    const grid = document.getElementById('athlete-grid');
    const count = document.getElementById('athlete-count');
    if (!grid) return;

    grid.innerHTML = '';
    list.forEach(athlete => {
        const card = document.createElement('article');
        card.className = 'card border border-dark-border hover:border-accent transition-colors reveal';
        card.innerHTML = `
            <div class="h-56 bg-cover bg-center rounded-t-xl" style="background-image: url('${athlete.image}')"></div>
            <div class="p-5 space-y-4">
                <div class="flex items-center justify-between">
                    <div>
                        <h3 class="text-xl font-bold text-white">${athlete.name}</h3>
                        <p class="text-gray-400 text-sm">${athlete.sport} • ${athlete.event}</p>
                    </div>
                    <span class="text-xs font-semibold text-accent">World Rank #${athlete.ranking}</span>
                </div>
                <p class="text-gray-300 text-sm leading-relaxed">${athlete.bio}</p>
                <div class="flex items-center justify-between text-sm text-gray-400">
                    <span>Age: ${athlete.age}</span>
                    <span>🥇 ${athlete.medals.gold} / 🥈 ${athlete.medals.silver} / 🥉 ${athlete.medals.bronze}</span>
                </div>
                <button class="w-full bg-dark-border hover:bg-accent text-white py-2 rounded-lg text-sm font-semibold transition-colors">View Journey →</button>
            </div>
        `;
        grid.appendChild(card);
    });

    if (count) {
        count.textContent = `${list.length} Athletes`;
    }
}

function filterAthletes() {
    const sportFilter = document.getElementById('athlete-sport-filter')?.value || 'all';
    const rankingFilter = document.getElementById('athlete-ranking-filter')?.value || 'all';
    const searchTerm = document.getElementById('athlete-search')?.value.trim().toLowerCase() || '';

    const filtered = athletesData.filter(athlete => {
        const matchesSport = sportFilter === 'all' || athlete.sport === sportFilter;
        const matchesRanking = matchRanking(athlete.ranking, rankingFilter);
        const matchesSearch = !searchTerm || athlete.name.toLowerCase().includes(searchTerm) || athlete.sport.toLowerCase().includes(searchTerm) || athlete.event.toLowerCase().includes(searchTerm);
        return matchesSport && matchesRanking && matchesSearch;
    });

    renderAthleteCards(filtered);
}

function matchRanking(ranking, filter) {
    switch (filter) {
        case 'top5':
            return ranking <= 5;
        case 'top10':
            return ranking <= 10;
        case 'top20':
            return ranking <= 20;
        default:
            return true;
    }
}

function initializeAthletePage() {
    renderAthleteCards(athletesData);

    document.getElementById('athlete-sport-filter')?.addEventListener('change', filterAthletes);
    document.getElementById('athlete-ranking-filter')?.addEventListener('change', filterAthletes);
    document.getElementById('athlete-search')?.addEventListener('input', filterAthletes);

    initScrollAnimations();
}

document.addEventListener('DOMContentLoaded', initializeAthletePage);
