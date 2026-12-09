(() => {
    'use strict';

    const isFiveM = typeof window.GetParentResourceName === 'function';
    const resourceName = isFiveM ? window.GetParentResourceName() : 'oki_ui_redesign';

    // Crisp custom vector icons matching OKI TOWN's actual items in red-black-silver theme
    const ICONS = {
        cash: `<svg viewBox="0 0 36 36" fill="none"><rect x="4" y="11" width="28" height="16" rx="3" fill="#18271e" stroke="#4ade80" stroke-width="1.8"/><rect x="7" y="8" width="24" height="15" rx="2.5" fill="#15221a" stroke="#22c55e" stroke-width="1.4" opacity=".6"/><circle cx="18" cy="19" r="4" stroke="#4ade80" stroke-width="1.6"/><path d="M18 16.5v5" stroke="#4ade80" stroke-width="1.4" stroke-linecap="round"/></svg>`,
        idcard: `<svg viewBox="0 0 36 36" fill="none"><rect x="4" y="8" width="28" height="20" rx="3.5" fill="#1d181c" stroke="#ef4444" stroke-width="1.8"/><circle cx="12" cy="16" r="3" stroke="#fca5a5" stroke-width="1.6"/><path d="M8.5 23c.8-2 2.2-3 3.5-3s2.7 1 3.5 3" stroke="#fca5a5" stroke-width="1.6" stroke-linecap="round"/><path d="M19 14h9M19 18.5h7M19 22.5h5" stroke="#d4d4d8" stroke-width="1.6" stroke-linecap="round"/></svg>`,
        aed: `<svg viewBox="0 0 36 36" fill="none"><rect x="5" y="10" width="26" height="20" rx="4" fill="#231417" stroke="#ef4444" stroke-width="1.8"/><path d="M13 10V7.5A1.5 1.5 0 0 1 14.5 6h7A1.5 1.5 0 0 1 23 7.5V10" stroke="#e4e4e7" stroke-width="1.8"/><path d="M18 15v10M13 20h10" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`,
        armor: `<svg viewBox="0 0 36 36" fill="none"><path d="M12 6l6 3 6-3 5 5-2.5 5 1.5 13H8l1.5-13L7 11l5-5z" fill="#1c1d24" stroke="#cbd5e1" stroke-width="1.8" stroke-linejoin="round"/><path d="M13 15h10v7H13z" fill="rgba(220,38,38,0.28)" stroke="#ef4444" stroke-width="1.5"/></svg>`,
        pill: `<svg viewBox="0 0 36 36" fill="none"><rect x="10" y="11" width="16" height="19" rx="3.5" fill="#231418" stroke="#ef4444" stroke-width="1.8"/><rect x="12" y="6" width="12" height="5" rx="1.5" fill="#dc2626"/><path d="M18 16.5v8M14 20.5h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,
        vip: `<svg viewBox="0 0 36 36" fill="none"><rect x="5" y="9" width="26" height="18" rx="3.5" fill="#241c12" stroke="#f59e0b" stroke-width="1.8"/><path d="M10 15l3 7 3-7M19 15v7M22.5 22v-7h3a2 2 0 0 1 0 4h-3" stroke="#fde68a" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        krathong: `<svg viewBox="0 0 36 36" fill="none"><path d="M18 6c2.2 3 3 5.2 3 7a3 3 0 1 1-6 0c0-1.8.8-4 3-7z" fill="#f59e0b"/><path d="M7 18c3.5 0 6 1.8 11 1.8S25.5 18 29 18l-2.4 9.5a2.5 2.5 0 0 1-2.4 1.9H11.8a2.5 2.5 0 0 1-2.4-1.9L7 18z" fill="#16281c" stroke="#4ade80" stroke-width="1.8"/></svg>`,
        toolbox: `<svg viewBox="0 0 36 36" fill="none"><rect x="5" y="12" width="26" height="17" rx="3" fill="#1e191c" stroke="#e4e4e7" stroke-width="1.8"/><path d="M13 12V9a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" stroke="#ef4444" stroke-width="1.8"/><path d="M5 19h26M15 19v3h6v-3" stroke="#ef4444" stroke-width="1.6"/></svg>`,
        card: `<svg viewBox="0 0 36 36" fill="none"><rect x="5" y="9" width="26" height="18" rx="3.5" fill="#171d29" stroke="#93c5fd" stroke-width="1.8"/><path d="M5 15h26" stroke="#ef4444" stroke-width="2"/><path d="M9 21h9" stroke="#e4e4e7" stroke-width="1.8" stroke-linecap="round"/></svg>`,
        food: `<svg viewBox="0 0 36 36" fill="none"><path d="M6 17h24a12 12 0 0 1-24 0z" fill="#231417" stroke="#ef4444" stroke-width="1.8"/><path d="M13 7l2 8M20 7l-1 8M25 8l-2 7" stroke="#fca5a5" stroke-width="1.7" stroke-linecap="round"/></svg>`,
        crowbar: `<svg viewBox="0 0 36 36" fill="none"><path d="M9 28L25 12c2-2 4.5-1.5 5 1" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round"/><path d="M7 25l4 4" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/></svg>`,
        drink: `<svg viewBox="0 0 36 36" fill="none"><path d="M15 6h6v5l3 5v12a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V16l3-5V6z" fill="#14261c" stroke="#4ade80" stroke-width="1.8" stroke-linejoin="round"/><rect x="13" y="18" width="10" height="6" fill="rgba(255,255,255,0.12)"/></svg>`,
        ticket: `<svg viewBox="0 0 36 36" fill="none"><path d="M5 11a2 2 0 0 1 2-2h22a2 2 0 0 1 2 2v4a3 3 0 0 0 0 6v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-4a3 3 0 0 0 0-6v-4z" fill="#231417" stroke="#ef4444" stroke-width="1.8"/><path d="M14 14l8 8M22 14l-8 8" stroke="#fca5a5" stroke-width="1.7" stroke-linecap="round"/></svg>`,
        phone: `<svg viewBox="0 0 36 36" fill="none"><rect x="10" y="5" width="16" height="26" rx="3.5" fill="#181822" stroke="#ef4444" stroke-width="1.8"/><path d="M15 9h6" stroke="#fca5a5" stroke-width="1.5" stroke-linecap="round"/><circle cx="18" cy="27" r="1.2" fill="#e4e4e7"/></svg>`,
        radio: `<svg viewBox="0 0 36 36" fill="none"><path d="M13 11V5" stroke="#ef4444" stroke-width="2" stroke-linecap="round"/><rect x="10" y="11" width="16" height="20" rx="3" fill="#1c191d" stroke="#e4e4e7" stroke-width="1.8"/><rect x="13" y="14" width="10" height="5" rx="1" fill="rgba(220,38,38,0.35)"/><path d="M13 23h10M13 26h7" stroke="#9ca3af" stroke-width="1.5" stroke-linecap="round"/></svg>`,
        fuel: `<svg viewBox="0 0 36 36" fill="none"><path d="M9 12l4-5h11a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V12z" fill="#2a1316" stroke="#ef4444" stroke-width="1.8"/><path d="M14 16l8 8M22 16l-8 8" stroke="#fca5a5" stroke-width="1.8" stroke-linecap="round"/></svg>`,
        cue: `<svg viewBox="0 0 36 36" fill="none"><path d="M7 29L29 7" stroke="#d6b28a" stroke-width="2.8" stroke-linecap="round"/><path d="M25 11l4-4" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/></svg>`,
        bottle: `<svg viewBox="0 0 36 36" fill="none"><path d="M24 7l5 5-4 4-8 12-5-5 12-8 0-8z" fill="#1f1f28" stroke="#9ca3af" stroke-width="1.8" stroke-linejoin="round"/></svg>`
    };

    // Initial state mirrors OKI TOWN's actual screenshots
    const state = {
        playerId: 1434,
        category: 'all',
        search: '',
        receiving: true,
        hotbarPage: 0,
        selectedItemId: null,
        hud: {
            hp: 98,
            armor: 65,
            hunger: 72,
            thirst: 40,
            stamina: 84,
            eventSeconds: 244 // 04:04
        },
        items: [
            { id: 'cash', label: 'Cash', category: 'all', count: 24000, max: null, isCash: true, usable: false, nfs: false, fav: true, icon: 'cash' },
            { id: 'id_card', label: 'ID Card', category: 'key', count: 1, max: 1, usable: true, nfs: true, fav: false, icon: 'idcard' },
            { id: 'aed', label: 'AED', category: 'all', count: 18, max: 20, usable: true, nfs: false, fav: true, icon: 'aed', effect: { hp: 100 } },
            { id: 'aed_nfs', label: 'AED', category: 'all', count: 34, max: 20, usable: true, nfs: true, fav: false, icon: 'aed', effect: { hp: 100 } },
            { id: 'armor', label: 'ARMOR', category: 'weapon', count: 50, max: 50, usable: true, nfs: false, fav: true, icon: 'armor', effect: { armor: 35 } },
            { id: 'armor_nfs', label: 'ARMOR', category: 'weapon', count: 80, max: 50, usable: true, nfs: true, fav: false, icon: 'armor', effect: { armor: 35 } },
            { id: 'painkiller', label: 'PAINKILLER', category: 'food', count: 33, max: 50, usable: true, nfs: false, fav: true, icon: 'pill', effect: { hp: 20 } },
            { id: 'painkiller_nfs', label: 'PAINKILLER', category: 'food', count: 97, max: 50, usable: true, nfs: true, fav: false, icon: 'pill', effect: { hp: 20 } },
            { id: 'vip_3d', label: 'VIP 3 DAY', category: 'fashion', count: 1, max: null, usable: true, nfs: false, fav: false, icon: 'vip' },
            { id: 'krathong_lv1', label: 'กระทง เลเวล 1', category: 'all', count: 48, max: null, usable: true, nfs: false, fav: false, icon: 'krathong' },
            { id: 'repair_kit', label: 'กล่องซ่อม', category: 'all', count: 4, max: 10, usable: true, nfs: false, fav: false, icon: 'toolbox' },
            { id: 'family_card', label: 'การ์ดแฟมิลี่', category: 'key', count: 1, max: 10, usable: true, nfs: false, fav: false, icon: 'card' },
            { id: 'gyudon_nfs', label: 'ข้าวหน้าเนื้อ', category: 'food', count: 8, max: 100, usable: true, nfs: true, fav: true, icon: 'food', effect: { hunger: 28 } },
            { id: 'crowbar', label: 'แฉลงงัดรถ', category: 'weapon', count: 1, max: 1, usable: true, nfs: false, fav: false, icon: 'crowbar' },
            { id: 'soju', label: 'โซจู', category: 'food', count: 8, max: 10, usable: true, nfs: false, fav: false, icon: 'drink', effect: { thirst: 30 } },
            { id: 'craft_ticket', label: 'บัตรตีอาวุธฟรี', category: 'weapon', count: 2, max: null, usable: true, nfs: false, fav: false, icon: 'ticket' },
            { id: 'reskin_card', label: 'บัตรรีสกิน', category: 'fashion', count: 2, max: 10, usable: true, nfs: false, fav: false, icon: 'ticket' },
            { id: 'phone', label: 'มือถือ', category: 'key', count: 1, max: 1, usable: true, nfs: false, fav: false, icon: 'phone' },
            { id: 'radio', label: 'วิทยุ', category: 'key', count: 1, max: 2, usable: true, nfs: false, fav: false, icon: 'radio' },
            { id: 'jerrycan', label: 'Jerrycan', category: 'weapon', count: 4500, max: null, usable: true, nfs: false, fav: false, icon: 'fuel' },
            { id: 'poolcue', label: 'Poolcue', category: 'weapon', count: 1, max: 1, usable: true, nfs: false, fav: false, icon: 'cue' },
            { id: 'bottle_newbie', label: 'Bottle Newbie', category: 'weapon', count: 1, max: 1, usable: true, nfs: true, fav: false, icon: 'bottle' }
        ],
        hotbarPages: [
            ['poolcue', 'painkiller', 'aed', 'bottle_newbie', 'armor', 'radio', null, null],
            ['gyudon_nfs', 'soju', 'repair_kit', 'phone', null, null, null, null],
            ['crowbar', 'jerrycan', 'krathong_lv1', null, null, null, null, null]
        ]
    };

    const invOverlay = document.getElementById('inv-overlay');
    const invGrid = document.getElementById('inv-grid');
    const hotbarGrid = document.getElementById('hotbar-grid');
    const searchInput = document.getElementById('inv-search');
    const slotCounter = document.getElementById('slot-counter');
    const ctxMenu = document.getElementById('context-menu');
    const qtyBackdrop = document.getElementById('qty-backdrop');
    const qtyInput = document.getElementById('qty-input');
    const toastContainer = document.getElementById('toast-container');

    let qtyMode = 'give';
    let qtyItemId = null;

    function escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function showToast(msg, type = 'default') {
        const el = document.createElement('div');
        el.className = `toast-item ${type}`;
        el.textContent = msg;
        toastContainer.appendChild(el);
        setTimeout(() => el.remove(), 2800);
    }

    function sendNui(endpoint, payload = {}) {
        if (!isFiveM) return;
        fetch(`https://${resourceName}/${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json; charset=UTF-8' },
            body: JSON.stringify(payload)
        }).catch(() => {});
    }

    // =========================================================
    // HUD RENDERING
    // =========================================================
    function setRingProgress(circleEl, radius, percent) {
        const circumference = 2 * Math.PI * radius;
        const clamped = Math.max(0, Math.min(100, percent));
        circleEl.style.strokeDasharray = `${circumference}`;
        circleEl.style.strokeDashoffset = `${circumference * (1 - clamped / 100)}`;
    }

    function renderHud() {
        const { hp, armor, hunger, thirst, stamina } = state.hud;

        document.getElementById('hud-hp-num').textContent = hp;
        document.getElementById('hud-hp-fill').style.width = `${hp}%`;
        document.getElementById('hud-armor-num').textContent = armor;
        document.getElementById('hud-armor-fill').style.width = `${armor}%`;

        document.getElementById('hud-food-num').textContent = hunger;
        document.getElementById('hud-drink-num').textContent = thirst;

        setRingProgress(document.getElementById('ring-stamina'), 20, stamina);
        setRingProgress(document.getElementById('ring-food'), 22, hunger);
        setRingProgress(document.getElementById('ring-drink'), 22, thirst);

        document.getElementById('gauge-food').classList.toggle('low-pulse', hunger <= 25);
        document.getElementById('gauge-drink').classList.toggle('low-pulse', thirst <= 25);
        document.querySelector('.hud-main-card').classList.toggle('low-pulse', hp <= 25);
    }

    function renderEventTimer() {
        const sec = Math.max(0, state.hud.eventSeconds);
        const mm = String(Math.floor(sec / 60)).padStart(2, '0');
        const ss = String(sec % 60).padStart(2, '0');
        document.getElementById('hud-event-time').textContent = `${mm}:${ss}`;
        const pct = Math.min(100, Math.round((sec / 600) * 100));
        document.getElementById('hud-event-fill').style.width = `${pct}%`;
    }

    // =========================================================
    // INVENTORY RENDERING
    // =========================================================
    function getItem(id) {
        return state.items.find((i) => i.id === id);
    }

    function formatQtyHtml(item) {
        if (item.isCash) {
            return `<span class="slot-qty cash">$${item.count.toLocaleString()}</span>`;
        }
        if (item.max) {
            return `<span class="slot-qty">${item.count}<span class="qty-max"> / ${item.max}</span></span>`;
        }
        return `<span class="slot-qty">${item.count.toLocaleString()}</span>`;
    }

    function getFilteredItems() {
        const q = state.search.trim().toLowerCase();
        return state.items
            .filter((item) => item.count > 0)
            .filter((item) => {
                if (state.category === 'fav') return item.fav;
                if (state.category === 'all') return true;
                return item.category === state.category;
            })
            .filter((item) => !q || item.label.toLowerCase().includes(q) || item.id.toLowerCase().includes(q))
            .sort((a, b) => Number(b.fav) - Number(a.fav));
    }

    function renderInventory() {
        const list = getFilteredItems();
        slotCounter.textContent = `${list.length} ITEMS`;

        if (list.length === 0) {
            invGrid.innerHTML = '<div class="empty-grid">ไม่พบไอเทมที่ตรงกับตัวกรอง</div>';
            return;
        }

        invGrid.innerHTML = list
            .map((item) => {
                const selectedClass = item.id === state.selectedItemId ? 'selected' : '';
                const ratio = item.max ? Math.min(100, Math.round((item.count / item.max) * 100)) : 0;
                const nfsTag = item.nfs ? '<span class="tag-nfs">NFS</span>' : '';
                const favTag = item.fav ? '<span class="tag-fav">★</span>' : '';
                const barHtml = item.max
                    ? `<div class="slot-bar"><div class="slot-bar-fill" style="width:${ratio}%"></div></div>`
                    : '';

                return `
                    <div class="item-slot ${selectedClass}" data-id="${escapeHtml(item.id)}" draggable="true">
                        <div class="slot-top">
                            <div class="slot-badges">${favTag}${nfsTag}</div>
                            ${formatQtyHtml(item)}
                        </div>
                        <div class="slot-icon">${ICONS[item.icon] || ICONS.card}</div>
                        <div class="slot-name">${escapeHtml(item.label)}</div>
                        ${barHtml}
                    </div>
                `;
            })
            .join('');
    }

    function renderHotbar() {
        const slots = state.hotbarPages[state.hotbarPage];
        document.getElementById('page-label').textContent = `SET ${state.hotbarPage + 1} / ${state.hotbarPages.length}`;

        hotbarGrid.innerHTML = slots
            .map((itemId, idx) => {
                const item = itemId ? getItem(itemId) : null;
                if (!item || item.count <= 0) {
                    return `
                        <div class="hotbar-slot" data-slot="${idx}">
                            <span class="hotbar-key">${idx + 1}</span>
                            <span class="hotbar-empty-num">${idx + 1}</span>
                        </div>
                    `;
                }
                const qtyText = item.max ? `${item.count}/${item.max}` : item.count;
                return `
                    <div class="hotbar-slot filled" data-slot="${idx}" data-id="${escapeHtml(item.id)}">
                        <span class="hotbar-key">${idx + 1}</span>
                        <span class="hotbar-qty">${escapeHtml(qtyText)}</span>
                        <div class="hotbar-icon">${ICONS[item.icon] || ICONS.card}</div>
                        <div class="hotbar-name">${escapeHtml(item.label)}</div>
                    </div>
                `;
            })
            .join('');
    }

    // =========================================================
    // ITEM ACTIONS (USE / GIVE / DROP / FAVORITE / HOTBAR)
    // =========================================================
    function useItem(itemId) {
        const item = getItem(itemId);
        if (!item || !item.usable) {
            showToast('ไอเทมนี้ไม่สามารถกดใช้งานโดยตรงได้', 'warn');
            return;
        }
        sendNui('useItem', { name: item.id });

        if (!isFiveM && item.effect) {
            if (item.effect.hp) state.hud.hp = Math.min(100, item.effect.hp === 100 ? 100 : state.hud.hp + item.effect.hp);
            if (item.effect.armor) state.hud.armor = Math.min(100, state.hud.armor + item.effect.armor);
            if (item.effect.hunger) state.hud.hunger = Math.min(100, state.hud.hunger + item.effect.hunger);
            if (item.effect.thirst) state.hud.thirst = Math.min(100, state.hud.thirst + item.effect.thirst);
            item.count = Math.max(0, item.count - 1);
            syncDemoSliders();
            renderHud();
            renderInventory();
            renderHotbar();
            showToast(`ใช้งาน ${item.label} เรียบร้อย (หลอด HUD อัปเดตแล้ว)`, 'success');
        } else {
            showToast(`ใช้งาน ${item.label}`, 'success');
        }
    }

    function openContextMenu(itemId, clientX, clientY) {
        const item = getItem(itemId);
        if (!item) return;

        state.selectedItemId = itemId;
        renderInventory();

        document.getElementById('ctx-item-name').textContent = item.label;
        document.getElementById('ctx-item-meta').textContent = item.nfs ? 'NFS' : `x${item.count.toLocaleString()}`;
        document.getElementById('ctx-fav-label').textContent = item.fav ? 'เอาออกจากรายการโปรด' : 'เพิ่มในรายการโปรด';

        ctxMenu.querySelector('[data-action="use"]').disabled = !item.usable;
        ctxMenu.querySelector('[data-action="give"]').disabled = item.nfs;
        ctxMenu.querySelector('[data-action="drop"]').disabled = item.nfs;

        ctxMenu.classList.remove('hidden');

        // Keep menu cleanly inside viewport bounds
        const rect = ctxMenu.getBoundingClientRect();
        const left = Math.min(clientX + 6, window.innerWidth - rect.width - 12);
        const top = Math.min(clientY + 6, window.innerHeight - rect.height - 12);
        ctxMenu.style.left = `${Math.max(12, left)}px`;
        ctxMenu.style.top = `${Math.max(12, top)}px`;
    }

    function closeContextMenu() {
        ctxMenu.classList.add('hidden');
    }

    function openQtyModal(mode, itemId) {
        const item = getItem(itemId);
        if (!item || item.nfs) return;

        qtyMode = mode;
        qtyItemId = itemId;

        const isGive = mode === 'give';
        document.getElementById('qty-kicker').textContent = isGive ? 'TRANSFER ITEM' : 'DISCARD ITEM';
        document.getElementById('qty-title').textContent = isGive ? 'GIVE ITEM' : 'DROP ITEM';
        document.getElementById('qty-target-row').classList.toggle('hidden', !isGive);
        document.getElementById('qty-icon').innerHTML = ICONS[item.icon] || ICONS.card;
        document.getElementById('qty-name').textContent = item.label;
        document.getElementById('qty-avail').textContent = item.isCash
            ? `ยอดคงเหลือ $${item.count.toLocaleString()}`
            : `มีอยู่ในกระเป๋า ${item.count.toLocaleString()} ชิ้น`;

        qtyInput.max = String(item.count);
        qtyInput.value = '1';
        qtyBackdrop.classList.remove('hidden');
        qtyInput.focus();
        qtyInput.select();
    }

    function closeQtyModal() {
        qtyBackdrop.classList.add('hidden');
        qtyItemId = null;
    }

    function confirmQtyAction() {
        const item = getItem(qtyItemId);
        if (!item) return;

        const amount = Math.floor(Number(qtyInput.value));
        if (!Number.isFinite(amount) || amount < 1 || amount > item.count) {
            showToast(`กรุณาระบุจำนวนระหว่าง 1 – ${item.count.toLocaleString()}`, 'warn');
            return;
        }

        if (qtyMode === 'give') {
            const targetSel = document.getElementById('qty-target');
            sendNui('giveItem', { targetId: Number(targetSel.value), name: item.id, count: amount });
            showToast(`มอบ ${item.label} x${amount.toLocaleString()} ให้ผู้เล่น ID #${targetSel.value} แล้ว`, 'success');
        } else {
            sendNui('dropItem', { name: item.id, count: amount });
            showToast(`ทิ้ง ${item.label} x${amount.toLocaleString()} เรียบร้อย`, 'warn');
        }

        if (!isFiveM) {
            item.count = Math.max(0, item.count - amount);
            renderInventory();
            renderHotbar();
        }
        closeQtyModal();
    }

    // =========================================================
    // EVENT BINDINGS
    // =========================================================
    document.getElementById('inv-tabs').addEventListener('click', (e) => {
        const tab = e.target.closest('.inv-tab');
        if (!tab) return;
        document.querySelectorAll('.inv-tab').forEach((el) => el.classList.remove('active'));
        tab.classList.add('active');
        state.category = tab.dataset.cat;
        closeContextMenu();
        renderInventory();
    });

    searchInput.addEventListener('input', () => {
        state.search = searchInput.value;
        closeContextMenu();
        renderInventory();
    });

    // Click / Right-Click / Double-Click / Drag on Inventory Slots
    invGrid.addEventListener('click', (e) => {
        const slot = e.target.closest('.item-slot');
        if (!slot) return;
        e.stopPropagation();
        openContextMenu(slot.dataset.id, e.clientX, e.clientY);
    });

    invGrid.addEventListener('contextmenu', (e) => {
        const slot = e.target.closest('.item-slot');
        if (!slot) return;
        e.preventDefault();
        e.stopPropagation();
        openContextMenu(slot.dataset.id, e.clientX, e.clientY);
    });

    invGrid.addEventListener('dblclick', (e) => {
        const slot = e.target.closest('.item-slot');
        if (!slot) return;
        closeContextMenu();
        useItem(slot.dataset.id);
    });

    invGrid.addEventListener('dragstart', (e) => {
        const slot = e.target.closest('.item-slot');
        if (!slot) return;
        closeContextMenu();
        slot.classList.add('dragging');
        e.dataTransfer.setData('text/plain', slot.dataset.id);
        e.dataTransfer.effectAllowed = 'copy';
    });

    invGrid.addEventListener('dragend', (e) => {
        const slot = e.target.closest('.item-slot');
        if (slot) slot.classList.remove('dragging');
    });

    // Hotbar Drag & Drop + Click Use + Right-Click Clear
    hotbarGrid.addEventListener('dragover', (e) => {
        const slot = e.target.closest('.hotbar-slot');
        if (!slot) return;
        e.preventDefault();
        slot.classList.add('drag-over');
    });

    hotbarGrid.addEventListener('dragleave', (e) => {
        const slot = e.target.closest('.hotbar-slot');
        if (slot) slot.classList.remove('drag-over');
    });

    hotbarGrid.addEventListener('drop', (e) => {
        const slot = e.target.closest('.hotbar-slot');
        if (!slot) return;
        e.preventDefault();
        slot.classList.remove('drag-over');
        const itemId = e.dataTransfer.getData('text/plain');
        const idx = Number(slot.dataset.slot);
        if (!itemId || !getItem(itemId)) return;

        state.hotbarPages[state.hotbarPage][idx] = itemId;
        renderHotbar();
        showToast(`ตั้งค่า ${getItem(itemId).label} ลงช่องลัด [${idx + 1}] แล้ว`, 'success');
    });

    hotbarGrid.addEventListener('click', (e) => {
        const slot = e.target.closest('.hotbar-slot');
        if (!slot || !slot.dataset.id) return;
        useItem(slot.dataset.id);
    });

    hotbarGrid.addEventListener('contextmenu', (e) => {
        const slot = e.target.closest('.hotbar-slot');
        if (!slot) return;
        e.preventDefault();
        const idx = Number(slot.dataset.slot);
        if (state.hotbarPages[state.hotbarPage][idx]) {
            state.hotbarPages[state.hotbarPage][idx] = null;
            renderHotbar();
            showToast(`ล้างช่องลัด [${idx + 1}] แล้ว`);
        }
    });

    // Hotbar Page Switcher
    document.getElementById('hotbar-pages').addEventListener('click', (e) => {
        const dot = e.target.closest('.page-dot');
        if (!dot) return;
        state.hotbarPage = Number(dot.dataset.page);
        document.querySelectorAll('.page-dot').forEach((el, idx) => el.classList.toggle('active', idx === state.hotbarPage));
        renderHotbar();
    });

    // Open Receiving Switch
    document.getElementById('toggle-receiving').addEventListener('change', (e) => {
        state.receiving = e.target.checked;
        document.getElementById('receiving-status').textContent = state.receiving
            ? 'เปิดรับไอเทมจากผู้เล่นอื่น'
            : 'ปิดรับไอเทมชั่วคราว';
        sendNui('toggleReceiving', { enabled: state.receiving });
        showToast(state.receiving ? 'เปิดโหมดรับไอเทมแล้ว' : 'ปิดโหมดรับไอเทมแล้ว', state.receiving ? 'success' : 'warn');
    });

    // Context Menu Actions
    ctxMenu.addEventListener('click', (e) => {
        const btn = e.target.closest('.ctx-btn');
        if (!btn || btn.disabled) return;
        const itemId = state.selectedItemId;
        const action = btn.dataset.action;
        closeContextMenu();

        if (action === 'use') {
            useItem(itemId);
        } else if (action === 'give' || action === 'drop') {
            openQtyModal(action, itemId);
        } else if (action === 'favorite') {
            const item = getItem(itemId);
            if (item) {
                item.fav = !item.fav;
                renderInventory();
                showToast(item.fav ? `ปักหมุด ${item.label} ในรายการโปรดแล้ว` : `เอา ${item.label} ออกจากรายการโปรดแล้ว`);
            }
        } else if (action === 'hotbar') {
            const slots = state.hotbarPages[state.hotbarPage];
            const emptyIdx = slots.findIndex((s) => !s);
            if (emptyIdx === -1) {
                showToast('ช่องลัดชุดนี้เต็มแล้ว ลองลากไปวางทับช่องที่ต้องการหรือสลับ SET 2–3', 'warn');
            } else {
                slots[emptyIdx] = itemId;
                renderHotbar();
                showToast(`ใส่ ${getItem(itemId).label} ลงช่องลัด [${emptyIdx + 1}] แล้ว`, 'success');
            }
        }
    });

    // Quantity Modal Controls
    document.getElementById('btn-qty-minus').addEventListener('click', () => {
        const v = Math.max(1, (parseInt(qtyInput.value, 10) || 1) - 1);
        qtyInput.value = String(v);
    });

    document.getElementById('btn-qty-plus').addEventListener('click', () => {
        const item = getItem(qtyItemId);
        const max = item ? item.count : 1;
        const v = Math.min(max, (parseInt(qtyInput.value, 10) || 1) + 1);
        qtyInput.value = String(v);
    });

    document.querySelector('.qty-presets').addEventListener('click', (e) => {
        const btn = e.target.closest('.preset-btn');
        const item = getItem(qtyItemId);
        if (!btn || !item) return;
        const p = btn.dataset.preset;
        if (p === 'min') qtyInput.value = '1';
        else if (p === '25') qtyInput.value = String(Math.max(1, Math.floor(item.count * 0.25)));
        else if (p === '50') qtyInput.value = String(Math.max(1, Math.floor(item.count * 0.5)));
        else if (p === 'max') qtyInput.value = String(item.count);
    });

    document.getElementById('btn-qty-confirm').addEventListener('click', confirmQtyAction);
    document.getElementById('btn-qty-cancel').addEventListener('click', closeQtyModal);
    document.getElementById('btn-qty-x').addEventListener('click', closeQtyModal);

    function toggleInventory(force) {
        const shouldOpen = typeof force === 'boolean' ? force : invOverlay.classList.contains('hidden');
        invOverlay.classList.toggle('hidden', !shouldOpen);
        closeContextMenu();
        closeQtyModal();
        if (!shouldOpen) sendNui('close');
    }

    document.getElementById('btn-close-inv').addEventListener('click', () => toggleInventory(false));
    document.addEventListener('click', (e) => {
        if (!e.target.closest('#context-menu') && !e.target.closest('.item-slot')) {
            closeContextMenu();
        }
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (!qtyBackdrop.classList.contains('hidden')) closeQtyModal();
            else if (!ctxMenu.classList.contains('hidden')) closeContextMenu();
            else if (!invOverlay.classList.contains('hidden')) toggleInventory(false);
        } else if (e.key === 'Tab' && !isFiveM && document.activeElement !== searchInput) {
            e.preventDefault();
            toggleInventory();
        } else if (e.key === 'Enter' && !qtyBackdrop.classList.contains('hidden')) {
            confirmQtyAction();
        }
    });

    // FiveM NUI Message Bridge
    window.addEventListener('message', (e) => {
        const msg = e.data;
        if (!msg || !msg.action) return;

        if (msg.action === 'updateHud' && msg.hud) {
            Object.assign(state.hud, msg.hud);
            renderHud();
        } else if (msg.action === 'openInventory') {
            if (msg.data && msg.data.playerId) {
                state.playerId = msg.data.playerId;
                document.getElementById('player-id').textContent = state.playerId;
            }
            toggleInventory(true);
        } else if (msg.action === 'closeInventory') {
            toggleInventory(false);
        }
    });

    // =========================================================
    // BROWSER PREVIEW MODE CONTROLS
    // =========================================================
    function syncDemoSliders() {
        if (isFiveM) return;
        const map = [
            ['hp', state.hud.hp],
            ['armor', state.hud.armor],
            ['food', state.hud.hunger],
            ['drink', state.hud.thirst],
            ['stamina', state.hud.stamina]
        ];
        map.forEach(([k, val]) => {
            const sl = document.getElementById(`sl-${k}`);
            const out = document.getElementById(`val-${k}`);
            if (sl) sl.value = String(val);
            if (out) out.textContent = String(val);
        });
    }

    if (!isFiveM) {
        document.body.classList.add('browser-preview');
        document.getElementById('demo-controls').classList.remove('hidden');

        document.getElementById('btn-toggle-inv').addEventListener('click', () => toggleInventory());
        document.getElementById('btn-toggle-sliders').addEventListener('click', () => {
            document.getElementById('demo-sliders').classList.toggle('hidden');
        });

        const bindSlider = (id, hudKey) => {
            const el = document.getElementById(`sl-${id}`);
            el.addEventListener('input', () => {
                state.hud[hudKey] = Number(el.value);
                document.getElementById(`val-${id}`).textContent = el.value;
                renderHud();
            });
        };

        bindSlider('hp', 'hp');
        bindSlider('armor', 'armor');
        bindSlider('food', 'hunger');
        bindSlider('drink', 'thirst');
        bindSlider('stamina', 'stamina');

        // Live event countdown tick in showcase mode
        setInterval(() => {
            state.hud.eventSeconds = state.hud.eventSeconds > 0 ? state.hud.eventSeconds - 1 : 244;
            renderEventTimer();
        }, 1000);
    } else {
        // Inside FiveM: inventory starts closed until player presses TAB
        invOverlay.classList.add('hidden');
    }

    // Initial render
    document.getElementById('player-id').textContent = state.playerId;
    renderHud();
    renderEventTimer();
    renderInventory();
    renderHotbar();
})();
