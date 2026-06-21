// ===== CURATED EDITORIAL AVATARS (Unsplash) =====
const avatars = {
    you:     'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=faces',
    marcus:  'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=150&h=150&fit=crop&crop=faces',
    jada:    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=faces',
    tyler:   'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=faces',
    sophia:  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces',
    dev:     'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces',
    mia:     'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces',
    alex:    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces',
    priya:   'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces',
    jordan:  'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=150&h=150&fit=crop&crop=faces',
    kai:     'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=faces',
};

// ===== COVER ART =====
const covers = {
    gtavi:          '🎮',
    strangerthings: '📺',
    cod:            '🎯',
    theoffice:      '🍿',
    eldenring:      '⚔️',
    notlikeus:      '🎵',
    humble:         '🎧',
};

// ===== ICEBREAKER SUGGESTIONS PER ACTIVITY TYPE =====
const icebreakers = {
    gaming: ["Can I join?", "1v1 me?", "What level?", "Is it hard?"],
    watching: ["Is it good?", "No spoilers!", "What ep?", "Watch together?"],
    listening: ["Banger 🔥", "On repeat?", "Send playlist", "Vibe check"],
};

// ===== FRIENDS DATA (with accentColor per activity) =====
const friends = [
    {
        id: 1,
        name: "Marcus",
        username: "marc.wav",
        avatar: avatars.marcus,
        online: true,
        live: true,
        accentColor: "#FE5DA7",
        activities: [
            {
                type: "gaming",
                title: "GTA VI",
                subtitle: "Online · Free Roam with 2 others",
                platform: "psn",
                platformLabel: "Playing on PlayStation 5",
                coverImg: covers.gtavi,
                live: true
            }
        ],
        bubble: "🎮 Playing GTA VI",
        bubbleType: "gaming",
        lastMessage: "bro come online rn",
        messageTime: "2m",
        unread: true
    },
    {
        id: 2,
        name: "Jada",
        username: "jadaaa",
        avatar: avatars.jada,
        online: true,
        live: true,
        accentColor: "#E50914",
        activities: [
            {
                type: "watching",
                title: "Stranger Things 5",
                subtitle: "S5 · E3 — \"The Crawl\"",
                platform: "netflix",
                platformLabel: "Watching on Netflix",
                coverImg: covers.strangerthings,
                live: true
            }
        ],
        bubble: "📺 Stranger Things 5",
        bubbleType: "watching",
        lastMessage: "NO SPOILERS omg",
        messageTime: "15m",
        unread: true
    },

    {
        id: 3,
        name: "Tyler",
        username: "ty.ranked",
        avatar: avatars.tyler,
        online: true,
        live: true,
        accentColor: "#4B69FF",
        activities: [
            {
                type: "gaming",
                title: "Call of Duty: Black Ops 7",
                subtitle: "Ranked Play · Hardpoint",
                platform: "xbox",
                platformLabel: "Playing on Xbox Series X",
                coverImg: covers.cod,
                live: true
            },
            {
                type: "listening",
                title: "HUMBLE.",
                subtitle: "Kendrick Lamar · DAMN.",
                platform: "spotify",
                platformLabel: "Listening on Spotify",
                coverImg: covers.humble,
                live: false
            }
        ],
        bubble: "🎮 COD: Black Ops 7",
        bubbleType: "gaming",
        lastMessage: "1v1 me after this game",
        messageTime: "1h",
        unread: false
    },
    {
        id: 4,
        name: "Sophia",
        username: "soph.cinema",
        avatar: avatars.sophia,
        online: false,
        live: false,
        accentColor: "#F5A623",
        activities: [
            {
                type: "watching",
                title: "The Office (Reboot)",
                subtitle: "Season 1 · Episode 5",
                platform: "peacock",
                platformLabel: "Watching on Peacock",
                coverImg: covers.theoffice,
                live: false
            }
        ],
        bubble: "📺 The Office Reboot",
        bubbleType: "watching",
        lastMessage: "it's actually so good lol",
        messageTime: "3h",
        unread: false
    },
    {
        id: 5,
        name: "Dev",
        username: "dev.souls",
        avatar: avatars.dev,
        online: true,
        live: true,
        accentColor: "#C4A24C",
        activities: [
            {
                type: "gaming",
                title: "Elden Ring: Nightreign",
                subtitle: "Co-op · Exploring Limveld",
                platform: "psn",
                platformLabel: "Playing on PlayStation 5",
                coverImg: covers.eldenring,
                live: true
            }
        ],
        bubble: "🎮 Elden Ring",
        bubbleType: "gaming",
        lastMessage: "this boss is impossible",
        messageTime: "25m",
        unread: true
    },
    {
        id: 6,
        name: "Mia",
        username: "mia.mp3",
        avatar: avatars.mia,
        online: false,
        live: true,
        accentColor: "#1DB954",
        activities: [
            {
                type: "listening",
                title: "Not Like Us",
                subtitle: "Kendrick Lamar · GNX",
                platform: "spotify",
                platformLabel: "Listening on Spotify",
                coverImg: covers.notlikeus,
                live: true
            }
        ],
        bubble: "🎵 Not Like Us",
        bubbleType: "listening",
        lastMessage: "this song is on repeat fr",
        messageTime: "5h",
        unread: false
    }
];

const extraDMs = [
    { name: "Alex Chen", avatar: avatars.alex, message: "Sent a reel", time: "8h", online: false, unread: false },
    { name: "Priya", avatar: avatars.priya, message: "haha yeah for sure", time: "1d", online: true, unread: false },
    { name: "Jordan", avatar: avatars.jordan, message: "You: nice!", time: "2d", online: false, unread: false },
    { name: "Kai", avatar: avatars.kai, message: "Liked a message", time: "3d", online: false, unread: false },
];

// ===== DOM REFS =====
const notesCarousel = document.getElementById('notesCarousel');
const dmList = document.getElementById('dmList');
const bottomSheetOverlay = document.getElementById('bottomSheetOverlay');
const sheetContent = document.getElementById('sheetContent');
const integrationsOverlay = document.getElementById('integrationsOverlay');
const yourNote = document.getElementById('yourNote');

// ===== SKELETON LOADING STATE =====
function renderSkeletons() {
    // Render 6 skeleton placeholders
    for (let i = 0; i < 6; i++) {
        const skel = document.createElement('div');
        skel.className = 'note-col skeleton-col';
        skel.innerHTML = `
            <div class="skeleton-bubble"></div>
            <div class="avatar-wrapper">
                <div class="skeleton-avatar"></div>
            </div>
            <div class="skeleton-name"></div>
        `;
        notesCarousel.appendChild(skel);
    }
}

function removeSkeletons() {
    document.querySelectorAll('.skeleton-col').forEach(el => el.remove());
}

// ===== RENDER NOTES CAROUSEL =====
function renderNotes() {
    friends.forEach(friend => {
        const col = document.createElement('div');
        col.className = 'note-col';
        col.setAttribute('role', 'button');
        col.setAttribute('tabindex', '0');
        col.setAttribute('aria-label', `${friend.name}: ${friend.bubble}`);

        const type = friend.activities[0].type;
        // Long bubble text gets marquee scroll, short stays static
        const needsScroll = friend.bubble.length > 13;
        const bubbleClass = needsScroll ? 'note-bubble scroll' : 'note-bubble static';

        col.innerHTML = `
            <div class="${bubbleClass}">
                <span class="bubble-text">${friend.bubble}</span>
            </div>
            <div class="avatar-wrapper">
                <div class="avatar-ring ${type}">
                    <div class="ring-gap">
                        <div class="avatar">
                            <img src="${friend.avatar}" alt="${friend.name}">
                        </div>
                    </div>
                </div>
                ${friend.live ? '<div class="live-pulse"></div>' : ''}
                ${friend.online && !friend.live ? '<div class="online-dot"></div>' : ''}
            </div>
            <span class="note-name">${friend.name}</span>
        `;

        col.addEventListener('click', () => openBottomSheet(friend));
        col.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openBottomSheet(friend);
            }
        });

        notesCarousel.appendChild(col);
    });
}

// ===== RENDER DM LIST =====
function renderDMs() {
    friends.forEach(f => {
        dmList.appendChild(createDM(f.avatar, f.name, f.lastMessage, f.messageTime, f.unread, f.online));
    });
    extraDMs.forEach(d => {
        dmList.appendChild(createDM(d.avatar, d.name, d.message, d.time, d.unread, d.online));
    });
}

function createDM(avatar, name, message, time, unread, online) {
    const el = document.createElement('div');
    el.className = 'dm-item';
    el.innerHTML = `
        <div class="dm-avatar-wrap">
            <div class="dm-avatar"><img src="${avatar}" alt="${name}"></div>
            ${online ? '<div class="dm-online-dot"></div>' : ''}
        </div>
        <div class="dm-info">
            <div class="dm-name ${unread ? 'unread' : ''}">${name}</div>
            <div class="dm-preview">${message} · ${time}</div>
        </div>
        <div class="dm-right">
            ${unread ? '<div class="dm-unread-dot"></div>' : ''}
            <svg class="dm-camera" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg>
        </div>
    `;
    return el;
}

// ===== BOTTOM SHEET =====
function openBottomSheet(friend) {
    const primary = friend.activities[0];

    // Contextual button labels
    let primaryBtn, secondaryBtn;
    if (primary.type === 'gaming') {
        primaryBtn = 'Join Session';
        secondaryBtn = `Message ${friend.name}`;
    } else if (primary.type === 'watching') {
        primaryBtn = 'Watch Trailer';
        secondaryBtn = `Message ${friend.name}`;
    } else {
        primaryBtn = 'Listen Along';
        secondaryBtn = `Message ${friend.name}`;
    }

    // Get icebreaker suggestions for primary activity
    const suggestions = icebreakers[primary.type] || [];
    const chips = suggestions.slice(0, 2).map(text =>
        `<button class="icebreaker-chip" onclick="sendIcebreaker(this, '${friend.name}', '${text}')">${text}</button>`
    ).join('');

    // Build activities HTML
    const activitiesHTML = friend.activities.map(a => `
        <div class="sheet-header-row">
            <div class="sheet-small-avatar">
                <img src="${friend.avatar}" alt="${friend.name}">
            </div>
            <div class="sheet-cover-art" style="display:flex;align-items:center;justify-content:center;font-size:24px;background:#1a1a1a;">${a.coverImg}</div>
            <div class="sheet-meta">
                <span class="sheet-activity-label ${a.type}">
                    ${a.type === 'gaming' ? 'Playing' : a.type === 'watching' ? 'Watching' : 'Listening'}
                    ${a.live ? '<span class="sheet-live-badge">LIVE</span>' : ''}
                </span>
                <span class="sheet-title">${a.title}</span>
                <span class="sheet-subtitle">${a.subtitle}</span>
                <div class="sheet-platform-row">
                    <div class="sheet-platform-icon ${a.platform}">${getPlatformLabel(a.platform)}</div>
                    <span class="sheet-platform-text">${a.platformLabel}</span>
                </div>
            </div>
        </div>
    `).join('');

    sheetContent.innerHTML = `
        ${activitiesHTML}
        <div class="sheet-actions">
            <button class="sheet-action-btn primary" onclick="simulateHaptic(this)">${primaryBtn}</button>
            <button class="sheet-action-btn secondary" onclick="simulateHaptic(this)">${secondaryBtn}</button>
        </div>
        <div class="sheet-icebreakers">
            <span class="icebreaker-label">Quick reply</span>
            <div class="icebreaker-chips">${chips}</div>
        </div>
    `;

    bottomSheetOverlay.classList.add('visible');
}

function closeBottomSheet() {
    bottomSheetOverlay.classList.remove('visible');
}

// Simulate haptic-like visual feedback
function simulateHaptic(btn) {
    btn.style.transform = 'scale(0.95)';
    btn.style.opacity = '0.7';
    setTimeout(() => {
        btn.style.transform = '';
        btn.style.opacity = '';
    }, 150);
}

// Icebreaker chip tap — simulate sending
function sendIcebreaker(chip, friendName, message) {
    chip.classList.add('sent');
    chip.innerHTML = `✓ Sent`;
    chip.style.pointerEvents = 'none';
    // Brief animation then close sheet
    setTimeout(() => closeBottomSheet(), 1200);
}

// ===== INTEGRATIONS =====
function openIntegrations() {
    integrationsOverlay.classList.add('visible');
}

function closeIntegrations() {
    integrationsOverlay.classList.remove('visible');
}

// ===== HELPERS =====
function getPlatformLabel(p) {
    return { psn: 'PS', xbox: 'X', netflix: 'N', peacock: 'P', spotify: '♫' }[p] || '?';
}

// ===== EVENT LISTENERS =====
bottomSheetOverlay.addEventListener('click', (e) => {
    if (e.target === bottomSheetOverlay) closeBottomSheet();
});

yourNote.addEventListener('click', openIntegrations);

integrationsOverlay.addEventListener('click', (e) => {
    if (e.target === integrationsOverlay) closeIntegrations();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeBottomSheet();
        closeIntegrations();
    }
});

// Toggle visual feedback
document.querySelectorAll('.toggle input').forEach(toggle => {
    toggle.addEventListener('change', function () {
        const status = this.closest('.integration-item').querySelector('.integration-status');
        if (this.checked) {
            status.textContent = 'Linked';
            status.classList.add('connected');
        } else {
            status.textContent = 'Not linked';
            status.classList.remove('connected');
        }
    });
});

// ===== INIT WITH SKELETON LOADING =====
renderSkeletons();
renderDMs();

// Simulate 0.8s API fetch delay
setTimeout(() => {
    removeSkeletons();
    renderNotes();
}, 800);

// ===== LIGHT/DARK MODE TOGGLE =====
const modeToggle = document.getElementById('modeToggle');
if (modeToggle) {
    modeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light');
        const isLight = document.body.classList.contains('light');
        modeToggle.textContent = isLight ? '🌙 Dark Mode' : '☀️ Light Mode';
    });
}
