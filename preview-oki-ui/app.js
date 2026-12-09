(() => {
    'use strict';

    const isFiveM = typeof window.GetParentResourceName === 'function';
    const resourceName = isFiveM ? window.GetParentResourceName() : 'oki_ui_redesign';

    const ICONS = {
        cash: `<svg viewBox="0 0 40 40" fill="none"><rect x="4" y="13" width="32" height="18" rx="3" fill="#13251a" stroke="#4ade80" stroke-width="1.8"/><rect x="8" y="9" width="26" height="16" rx="2.5" fill="#112016" stroke="#22c55e" stroke-width="1.4" opacity=".6"/><circle cx="20" cy="22" r="4.5" fill="rgba(34,197,94,0.2)" stroke="#4ade80" stroke-width="1.6"/><path d="M20 19v6" stroke="#86efac" stroke-width="1.5" stroke-linecap="round"/></svg>`,
        idcard: `<svg viewBox="0 0 40 40" fill="none"><rect x="4" y="9" width="32" height="22" rx="3.5" fill="#1f1519" stroke="#ef4444" stroke-width="1.8"/><rect x="4" y="9" width="32" height="6" rx="2" fill="rgba(220,38,38,0.28)"/><circle cx="13" cy="21" r="3.2" stroke="#fca5a5" stroke-width="1.6"/><path d="M9 28c1-2.2 2.4-3.2 4-3.2s3 1 4 3.2" stroke="#fca5a5" stroke-width="1.6" stroke-linecap="round"/><path d="M21 19h10M21 23.5h8M21 27.5h5" stroke="#d4d4d8" stroke-width="1.6" stroke-linecap="round"/></svg>`,
        aed: `<svg viewBox="0 0 40 40" fill="none"><rect x="5" y="11" width="30" height="22" rx="4" fill="#261317" stroke="#ef4444" stroke-width="1.8"/><path d="M14 11V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" stroke="#e4e4e7" stroke-width="1.8"/><circle cx="20" cy="22" r="7" fill="rgba(220,38,38,0.25)"/><path d="M20 17.5v9M15.5 22h9" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>`,
        armor: `<svg viewBox="0 0 40 40" fill="none"><path d="M13 6l7 3.5L27 6l6 5.5-2.8 5.5 1.8 15H8l1.8-15L7 11.5 13 6z" fill="#1a1c24" stroke="#cbd5e1" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 16h12v8H14z" fill="rgba(220,38,38,0.3)" stroke="#ef4444" stroke-width="1.5"/><path d="M16 20h8" stroke="#fca5a5" stroke-width="1.5" stroke-linecap="round"/></svg>`,
        pill: `<svg viewBox="0 0 40 40" fill="none"><rect x="11" y="12" width="18" height="21" rx="4" fill="#261318" stroke="#ef4444" stroke-width="1.8"/><rect x="13" y="6" width="14" height="6" rx="1.8" fill="#dc2626"/><rect x="14" y="17" width="12" height="11" rx="2" fill="rgba(255,255,255,0.08)"/><path d="M20 19v7M16.5 22.5h7" stroke="#fff" stroke-width="2.1" stroke-linecap="round"/></svg>`,
        vip: `<svg viewBox="0 0 40 40" fill="none"><rect x="4" y="10" width="32" height="20" rx="4" fill="#261d10" stroke="#f59e0b" stroke-width="1.8"/><path d="M10 16l3.2 8 3.2-8M20 16v8M24 24v-8h3.5a2.3 2.3 0 0 1 0 4.6H24" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        toolbox: `<svg viewBox="0 0 40 40" fill="none"><rect x="5" y="13" width="30" height="19" rx="3.5" fill="#1f191d" stroke="#e4e4e7" stroke-width="1.8"/><path d="M14 13V9.5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2V13" stroke="#ef4444" stroke-width="1.8"/><path d="M5 21h30M16 21v3.5h8V21" stroke="#ef4444" stroke-width="1.7"/></svg>`,
        card: `<svg viewBox="0 0 40 40" fill="none"><rect x="5" y="10" width="30" height="20" rx="4" fill="#141c2c" stroke="#93c5fd" stroke-width="1.8"/><path d="M5 17h30" stroke="#ef4444" stroke-width="2.2"/><path d="M10 24h10" stroke="#e4e4e7" stroke-width="1.8" stroke-linecap="round"/></svg>`,
        food: `<svg viewBox="0 0 40 40" fill="none"><path d="M6 19h28a14 14 0 0 1-28 0z" fill="#261317" stroke="#ef4444" stroke-width="1.8"/><path d="M11 23h18" stroke="#fca5a5" stroke-width="1.4" opacity=".5"/><path d="M14 8l2 9M21 8l-1 9M27 9l-2 8" stroke="#fca5a5" stroke-width="1.8" stroke-linecap="round"/></svg>`,
        crowbar: `<svg viewBox="0 0 40 40" fill="none"><path d="M9 31L28 12c2.2-2.2 5-1.6 5.5 1" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><path d="M7 27l5 5" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/></svg>`,
        drink: `<svg viewBox="0 0 40 40" fill="none"><path d="M16 6h8v5.5l3.5 5.5v14a2.2 2.2 0 0 1-2.2 2.2H14.7A2.2 2.2 0 0 1 12.5 31V17L16 11.5V6z" fill="#13261b" stroke="#4ade80" stroke-width="1.8" stroke-linejoin="round"/><rect x="14" y="19" width="12" height="7" fill="rgba(255,255,255,0.12)"/></svg>`,
        ticket: `<svg viewBox="0 0 40 40" fill="none"><path d="M5 12a2.5 2.5 0 0 1 2.5-2.5h25A2.5 2.5 0 0 1 35 12v4.5a3.5 3.5 0 0 0 0 7V28a2.5 2.5 0 0 1-2.5 2.5h-25A2.5 2.5 0 0 1 5 28v-4.5a3.5 3.5 0 0 0 0-7V12z" fill="#261317" stroke="#ef4444" stroke-width="1.8"/><path d="M15 15l10 10M25 15L15 25" stroke="#fca5a5" stroke-width="1.8" stroke-linecap="round"/></svg>`,
        phone: `<svg viewBox="0 0 40 40" fill="none"><rect x="11" y="5" width="18" height="30" rx="4" fill="#161622" stroke="#ef4444" stroke-width="1.8"/><path d="M17 9.5h6" stroke="#fca5a5" stroke-width="1.6" stroke-linecap="round"/><circle cx="20" cy="30" r="1.4" fill="#e4e4e7"/></svg>`,
        radio: `<svg viewBox="0 0 40 40" fill="none"><path d="M14 12V5" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/><rect x="11" y="12" width="18" height="22" rx="3.5" fill="#1d191e" stroke="#e4e4e7" stroke-width="1.8"/><rect x="14.5" y="15.5" width="11" height="5.5" rx="1.2" fill="rgba(220,38,38,0.4)"/><path d="M14.5 25h11M14.5 28.5h7" stroke="#9ca3af" stroke-width="1.6" stroke-linecap="round"/></svg>`,
        fuel: `<svg viewBox="0 0 40 40" fill="none"><path d="M9 13l4.5-5.5h13a3 3 0 0 1 3 3V30a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V13z" fill="#2d1216" stroke="#ef4444" stroke-width="1.8"/><path d="M15 17l10 10M25 17L15 27" stroke="#fca5a5" stroke-width="1.9" stroke-linecap="round"/></svg>`,
        cue: `<svg viewBox="0 0 40 40" fill="none"><path d="M7 33L33 7" stroke="#d6b28a" stroke-width="3.2" stroke-linecap="round"/><path d="M28 12l5-5" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/></svg>`,
        bottle: `<svg viewBox="0 0 40 40" fill="none"><path d="M26 7l7 7-4.5 4.5-9.5 14-6-6 14-9.5L26 7z" fill="#1e1e28" stroke="#9ca3af" stroke-width="1.8" stroke-linejoin="round"/></svg>`
    };

    const CAT_TITLES = {
        all: 'ALL ITEMS',
        weapon: 'WEAPONS & ARMOR',
        food: 'FOOD & MEDICAL',
        key: 'KEYS & DEVICES',
        fashion: 'FASHION & PASSES',
        fav: 'FAVORITE ITEMS'
    };

    const state = {
        playerId: 1434,
        category: 'all',
        search: '',
        receiving: true,
        hotbarPage: 0,
        selectedItemId: 'aed',
        transferMode: 'give',
        hud: {
            hp: 98,
            armor: 65,
            hunger: 72,
            thirst: 40,
            stamina: 84
        },
        items: [
            { id: 'cash', label: 'Cash', desc: 'เงินสดสำหรับซื้อขายและโอนให้ผู้เล่นใกล้เคียง', category: 'all', count: 24000, max: null, isCash: true, usable: false, nfs: false, fav: true, icon: 'cash', aura: 'rgba(34,197,94,0.16)' },
            { id: 'aed', label: 'AED', desc: 'เครื่องกระตุกหัวใจฉุกเฉิน ฟื้นฟูพลังชีวิตเต็ม 100%', category: 'food', count: 18, max: 20, usable: true, nfs: false, fav: true, icon: 'aed', effectText: 'HP +100%', effect: { hp: 100 } },
            { id: 'armor', label: 'ARMOR', desc: 'เสื้อเกราะกันกระสุน เพิ่มค่าเกราะป้องกัน +35', category: 'weapon', count: 50, max: 50, usable: true, nfs: false, fav: true, icon: 'armor', effectText: 'SHIELD +35', effect: { armor: 35 }, aura: 'rgba(203,213,225,0.14)' },
            { id: 'painkiller', label: 'PAINKILLER', desc: 'ยาแก้ปวดออกฤทธิ์เร็ว ฟื้นฟูพลังชีวิต +20 ทันที', category: 'food', count: 33, max: 50, usable: true, nfs: false, fav: true, icon: 'pill', effectText: 'HP +20', effect: { hp: 20 } },
            { id: 'gyudon_nfs', label: 'ข้าวหน้าเนื้อ', desc: 'ข้าวหน้าเนื้อสไตล์ญี่ปุ่น ลดความหิว +28 (ไอเทมติดตัว)', category: 'food', count: 8, max: 100, usable: true, nfs: true, fav: true, icon: 'food', effectText: 'FOOD +28', effect: { hunger: 28 } },
            { id: 'id_card', label: 'ID Card', desc: 'บัตรประจำตัวประชาชนเมือง OKI TOWN ใช้แสดงต่อเจ้าหน้าที่', category: 'key', count: 1, max: 1, usable: true, nfs: true, fav: false, icon: 'idcard', effectText: 'SHOW ID' },
            { id: 'aed_nfs', label: 'AED (NFS)', desc: 'เครื่องกระตุกหัวใจติดตัว ห้ามโอนหรือทิ้ง', category: 'food', count: 34, max: 20, usable: true, nfs: true, fav: false, icon: 'aed', effectText: 'HP +100%', effect: { hp: 100 } },
            { id: 'armor_nfs', label: 'ARMOR (NFS)', desc: 'เสื้อเกราะติดตัว เพิ่มค่าเกราะ +35 (ห้ามเทรด)', category: 'weapon', count: 80, max: 50, usable: true, nfs: true, fav: false, icon: 'armor', effectText: 'SHIELD +35', effect: { armor: 35 }, aura: 'rgba(203,213,225,0.14)' },
            { id: 'painkiller_nfs', label: 'PAINKILLER (NFS)', desc: 'ยาแก้ปวดติดตัว ฟื้นฟู HP +20 (ห้ามเทรด)', category: 'food', count: 97, max: 50, usable: true, nfs: true, fav: false, icon: 'pill', effectText: 'HP +20', effect: { hp: 20 } },
            { id: 'vip_3d', label: 'VIP 3 DAY', desc: 'บัตรสมาชิก VIP ระยะเวลา 3 วัน รับสิทธิพิเศษในเมือง', category: 'fashion', count: 1, max: null, usable: true, nfs: false, fav: false, icon: 'vip', effectText: '3 DAYS', aura: 'rgba(245,158,11,0.18)' },
            { id: 'repair_kit', label: 'กล่องซ่อม', desc: 'ชุดเครื่องมือซ่อมแซมเครื่องยนต์ยานพาหนะฉุกเฉิน', category: 'key', count: 4, max: 10, usable: true, nfs: false, fav: false, icon: 'toolbox', effectText: 'REPAIR' },
            { id: 'family_card', label: 'การ์ดแฟมิลี่', desc: 'บัตรสมาชิกประจำแฟมิลี่และสิทธิ์เข้าถึงพื้นที่แก๊ง', category: 'key', count: 1, max: 10, usable: true, nfs: false, fav: false, icon: 'card', effectText: 'ACCESS', aura: 'rgba(147,197,253,0.14)' },
            { id: 'crowbar', label: 'แฉลงงัดรถ', desc: 'อุปกรณ์งัดแงะและอาวุธระยะประชิด', category: 'weapon', count: 1, max: 1, usable: true, nfs: false, fav: false, icon: 'crowbar', effectText: 'MELEE' },
            { id: 'soju', label: 'โซจู', desc: 'เครื่องดื่มดับกระหาย เพิ่มค่าน้ำ +30 ทันที', category: 'food', count: 8, max: 10, usable: true, nfs: false, fav: false, icon: 'drink', effectText: 'DRINK +30', effect: { thirst: 30 }, aura: 'rgba(34,197,94,0.14)' },
            { id: 'craft_ticket', label: 'บัตรตีอาวุธฟรี', desc: 'คูปองลดค่าธรรมเนียมการตีบวกหรือสร้างอาวุธ', category: 'weapon', count: 2, max: null, usable: true, nfs: false, fav: false, icon: 'ticket', effectText: 'VOUCHER' },
            { id: 'reskin_card', label: 'บัตรรีสกิน', desc: 'ใช้เปลี่ยนรูปลักษณ์ตัวละครและเสื้อผ้าแฟชั่น', category: 'fashion', count: 2, max: 10, usable: true, nfs: false, fav: false, icon: 'ticket', effectText: 'RESKIN' },
            { id: 'phone', label: 'มือถือ', desc: 'สมาร์ทโฟนสำหรับโทร แชท และเปิดแอปพลิเคชันในเมือง', category: 'key', count: 1, max: 1, usable: true, nfs: false, fav: false, icon: 'phone', effectText: 'DEVICE' },
            { id: 'radio', label: 'วิทยุ', desc: 'วิทยุสื่อสารเชื่อมความถี่พูดคุยกับสมาชิกในทีม', category: 'key', count: 1, max: 2, usable: true, nfs: false, fav: false, icon: 'radio', effectText: 'COMMS' },
            { id: 'jerrycan', label: 'Jerrycan', desc: 'ถังน้ำมันสำรองพร้อมใช้งานสำหรับเติมยานพาหนะ', category: 'weapon', count: 4500, max: null, usable: true, nfs: false, fav: false, icon: 'fuel', effectText: 'FUEL' },
            { id: 'poolcue', label: 'Poolcue', desc: 'ไม้คิวพูล อาวุธระยะประชิดประจำตัว', category: 'weapon', count: 1, max: 1, usable: true, nfs: false, fav: false, icon: 'cue', effectText: 'MELEE' },
            { id: 'bottle_newbie', label: 'Bottle Newbie', desc: 'ขวดแก้วเริ่มต้นสำหรับผู้เล่นใหม่ (ติดตัว)', category: 'weapon', count: 1, max: 1, usable: true, nfs: true, fav: false, icon: 'bottle', effectText: 'MELEE' }
        ],
        hotbarPages: [
            ['poolcue', 'painkiller', 'aed', 'bottle_newbie', 'armor', 'radio', null, null],
            ['gyudon_nfs', 'soju', 'phone', 'id_card', null, null, null, null],
            ['repair_kit', 'crowbar', 'jerrycan', null, null, null, null, null]
        ]
    };

    const invOverlay = document.getElementById('inv-overlay');
    const invGrid = document.getElementById('inv-grid');
    const hotbarGrid = document.getElementById('hotbar-grid');
    const inspectorEl = document.getElementById('inspector-content');
    const searchInput = document.getElementById('inv-search');
    const toastContainer = document.getElementById('toast-container');

    function escapeHtml(val) {
        return String(val ?? '')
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
        setTimeout(() => el.remove(), 2600);
    }

    function sendNui(endpoint, payload = {}) {
        if (!isFiveM) return;
        fetch(`https://${resourceName}/${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json; charset=UTF-8' },
            body: JSON.stringify(payload)
        }).catch(() => {});
    }

    function getItem(id) {
        return state.items.find((i) => i.id === id);
    }

    // =========================================================
    // 1. TACTICAL SEGMENTED HUD
    // =========================================================
    function initHpSegments() {
        const wrap = document.getElementById('hp-segments');
        wrap.innerHTML = Array.from({ length: 10 }, () => '<div class="hp-cell"><div class="hp-cell-fill"></div></div>').join('');
    }

    function renderHud() {
        const { hp, armor, hunger, thirst, stamina } = state.hud;

        document.getElementById('hud-hp-num').textContent = hp;
        document.getElementById('hud-armor-num').textContent = armor;
        document.getElementById('hud-armor-fill').style.width = `${armor}%`;

        // Update 10 segmented HP cells (each cell = 10 HP)
        const cells = document.querySelectorAll('#hp-segments .hp-cell-fill');
        cells.forEach((cell, idx) => {
            const minHp = idx * 10;
            const pct = Math.max(0, Math.min(100, (hp - minHp) * 10));
            cell.style.width = `${pct}%`;
        });

        // Stamina radial arc
        const r = 19;
        const c = 2 * Math.PI * r;
        const arc = document.getElementById('ring-stamina');
        arc.style.strokeDasharray = `${c}`;
        arc.style.strokeDashoffset = `${c * (1 - Math.max(0, Math.min(100, stamina)) / 100)}`;

        // Vertical food & drink capsules
        document.getElementById('hud-food-num').textContent = hunger;
        document.getElementById('cap-food-fill').style.height = `${hunger}%`;
        document.getElementById('hud-drink-num').textContent = thirst;
        document.getElementById('cap-drink-fill').style.height = `${thirst}%`;

        document.getElementById('hud-blade').classList.toggle('low-alert', hp <= 25);
        document.getElementById('cap-food').classList.toggle('low-alert', hunger <= 25);
        document.getElementById('cap-drink').classList.toggle('low-alert', thirst <= 25);
    }

    // =========================================================
    // 2. INVENTORY GRID & WALLET
    // =========================================================
    function updateWallet() {
        const cashItem = getItem('cash');
        const amt = cashItem ? cashItem.count : 0;
        document.getElementById('wallet-cash').textContent = `$${amt.toLocaleString()}`;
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

    function renderGrid() {
        updateWallet();
        const list = getFilteredItems();
        document.getElementById('active-cat-title').textContent = CAT_TITLES[state.category] || 'ALL ITEMS';
        document.getElementById('slot-counter').textContent = String(list.length);

        if (list.length === 0) {
            invGrid.innerHTML = '<div class="empty-grid">ไม่พบไอเทมในหมวดหมู่นี้</div>';
            return;
        }

        if (!list.some((i) => i.id === state.selectedItemId)) {
            state.selectedItemId = list[0].id;
        }

        invGrid.innerHTML = list
            .map((item) => {
                const selected = item.id === state.selectedItemId ? 'selected' : '';
                const fav = item.fav ? '<span class="tag-fav">★</span>' : '';
                const nfs = item.nfs ? '<span class="tag-nfs">NFS</span>' : '';
                const qtyHtml = item.isCash
                    ? `<span class="card-qty cash">$${item.count.toLocaleString()}</span>`
                    : item.max
                        ? `<span class="card-qty">${item.count}<span class="max">/${item.max}</span></span>`
                        : `<span class="card-qty">${item.count.toLocaleString()}</span>`;

                const ratio = item.max ? Math.min(100, Math.round((item.count / item.max) * 100)) : 0;
                const meter = item.max ? `<div class="card-meter"><div class="card-meter-fill" style="width:${ratio}%"></div></div>` : '';
                const auraStyle = item.aura ? `--aura:${item.aura}` : '';

                return `
                    <div class="item-card ${selected}" data-id="${escapeHtml(item.id)}" draggable="true" style="${auraStyle}">
                        <div class="card-top">
                            <div class="card-badges">${fav}${nfs}</div>
                            ${qtyHtml}
                        </div>
                        <div class="card-icon">${ICONS[item.icon] || ICONS.card}</div>
                        <div class="card-name">${escapeHtml(item.label)}</div>
                        ${meter}
                    </div>
                `;
            })
            .join('');
    }

    // =========================================================
    // 3. RIGHT LIVE INSPECTOR DRAWER (Zero Clunky Popups!)
    // =========================================================
    function renderInspector() {
        const item = getItem(state.selectedItemId);
        if (!item || item.count <= 0) {
            inspectorEl.innerHTML = '<div class="empty-grid">เลือกไอเทมทางซ้ายเพื่อดูรายละเอียดและจัดการ</div>';
            return;
        }

        const currentHotbar = state.hotbarPages[state.hotbarPage];
        const qtyDisplay = item.isCash
            ? `$${item.count.toLocaleString()}`
            : item.max ? `${item.count} / ${item.max}` : `${item.count.toLocaleString()} ชิ้น`;

        const keycapsHtml = Array.from({ length: 8 }, (_, idx) => {
            const bound = currentHotbar[idx] === item.id ? 'bound' : '';
            return `<button type="button" class="keycap-btn ${bound}" data-assign="${idx}">${idx + 1}</button>`;
        }).join('');

        const transferSection = item.nfs
            ? `<div class="transfer-box"><div class="nfs-locked-note">ไอเทมนี้ติดสถานะ NFS — ไม่สามารถมอบหรือทิ้งได้</div></div>`
            : `
                <div class="transfer-box">
                    <div class="transfer-tabs">
                        <button type="button" class="tf-tab ${state.transferMode === 'give' ? 'active' : ''}" data-tf="give">มอบ (GIVE)</button>
                        <button type="button" class="tf-tab ${state.transferMode === 'drop' ? 'active' : ''}" data-tf="drop">ทิ้ง (DROP)</button>
                    </div>
                    <select id="tf-target" class="tf-select ${state.transferMode === 'give' ? '' : 'hidden'}">
                        <option value="1438">ผู้รับ: ID #1438 — Kenji (1.2m)</option>
                        <option value="1452">ผู้รับ: ID #1452 — Sora (2.4m)</option>
                        <option value="1477">ผู้รับ: ID #1477 — Hana (3.1m)</option>
                    </select>
                    <div class="tf-qty-row">
                        <button type="button" class="tf-step" id="tf-minus">−</button>
                        <input type="number" id="tf-qty" min="1" max="${item.count}" value="1" />
                        <button type="button" class="tf-step" id="tf-plus">+</button>
                    </div>
                    <div class="tf-presets">
                        <button type="button" class="tf-pre" data-pre="min">MIN</button>
                        <button type="button" class="tf-pre" data-pre="50">50%</button>
                        <button type="button" class="tf-pre" data-pre="max">MAX</button>
                    </div>
                    <button type="button" id="btn-tf-confirm" class="btn-transfer">
                        ${state.transferMode === 'give' ? 'ยืนยันการมอบไอเทม' : 'ยืนยันการทิ้งไอเทม'}
                    </button>
                </div>
            `;

        inspectorEl.innerHTML = `
            <div class="insp-stage">
                <div class="insp-top-tags">
                    <span class="insp-chip">${escapeHtml(item.category)}</span>
                    <span class="insp-chip ${item.nfs ? 'nfs' : 'trade'}">${item.nfs ? 'NFS LOCKED' : 'TRADEABLE'}</span>
                </div>
                <div class="insp-hero-row">
                    <div class="insp-icon">${ICONS[item.icon] || ICONS.card}</div>
                    <div class="insp-hero-text">
                        <div class="insp-name">${escapeHtml(item.label)}</div>
                        <p class="insp-desc">${escapeHtml(item.desc || '')}</p>
                    </div>
                </div>
            </div>

            <div class="insp-stats">
                <div class="stat-box">
                    <span>QUANTITY</span>
                    <strong>${escapeHtml(qtyDisplay)}</strong>
                </div>
                <div class="stat-box">
                    <span>EFFECT / TYPE</span>
                    <strong class="accent">${escapeHtml(item.effectText || (item.isCash ? 'CURRENCY' : 'ITEM'))}</strong>
                </div>
            </div>

            <div class="insp-primary-row">
                <button type="button" id="btn-insp-use" class="btn-use" ${item.usable ? '' : 'disabled'}>
                    ${item.usable ? 'USE ITEM (ใช้งาน)' : 'CANNOT USE'}
                </button>
                <button type="button" id="btn-insp-fav" class="btn-fav-icon ${item.fav ? 'active' : ''}" title="รายการโปรด">★</button>
            </div>

            <div class="assign-block">
                <span class="micro-label">PIN TO HOTBAR (SET 0${state.hotbarPage + 1})</span>
                <div class="keycap-row">${keycapsHtml}</div>
            </div>

            ${transferSection}
        `;
    }

    // =========================================================
    // 4. FLOATING HOTBAR DOCK
    // =========================================================
    function renderHotbar() {
        const slots = state.hotbarPages[state.hotbarPage];
        hotbarGrid.innerHTML = slots
            .map((itemId, idx) => {
                const item = itemId ? getItem(itemId) : null;
                if (!item || item.count <= 0) {
                    return `
                        <div class="hb-slot" data-slot="${idx}">
                            <span class="hb-key">${idx + 1}</span>
                            <span class="hb-empty">${idx + 1}</span>
                        </div>
                    `;
                }
                const qtyText = item.max ? `${item.count}/${item.max}` : item.count;
                return `
                    <div class="hb-slot filled" data-slot="${idx}" data-id="${escapeHtml(item.id)}">
                        <span class="hb-key">${idx + 1}</span>
                        <span class="hb-qty">${escapeHtml(qtyText)}</span>
                        <div class="hb-icon">${ICONS[item.icon] || ICONS.card}</div>
                        <div class="hb-name">${escapeHtml(item.label)}</div>
                    </div>
                `;
            })
            .join('');
    }

    // =========================================================
    // ITEM ACTIONS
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
            renderAllInventory();
            showToast(`ใช้ ${item.label} แล้ว (${item.effectText})`, 'success');
        } else {
            showToast(`ใช้งาน ${item.label}`, 'success');
        }
    }

    function executeTransfer() {
        const item = getItem(state.selectedItemId);
        if (!item || item.nfs) return;

        const qtyInput = document.getElementById('tf-qty');
        const amount = Math.floor(Number(qtyInput ? qtyInput.value : 0));
        if (!Number.isFinite(amount) || amount < 1 || amount > item.count) {
            showToast(`ระบุจำนวนระหว่าง 1 – ${item.count.toLocaleString()}`, 'warn');
            return;
        }

        if (state.transferMode === 'give') {
            const target = document.getElementById('tf-target');
            const targetId = target ? Number(target.value) : 0;
            sendNui('giveItem', { targetId, name: item.id, count: amount });
            showToast(`มอบ ${item.label} x${amount.toLocaleString()} ให้ ID #${targetId} แล้ว`, 'success');
        } else {
            sendNui('dropItem', { name: item.id, count: amount });
            showToast(`ทิ้ง ${item.label} x${amount.toLocaleString()} เรียบร้อย`, 'warn');
        }

        if (!isFiveM) {
            item.count = Math.max(0, item.count - amount);
            renderAllInventory();
        }
    }

    function renderAllInventory() {
        renderGrid();
        renderInspector();
        renderHotbar();
    }

    // =========================================================
    // EVENTS
    // =========================================================
    document.getElementById('inv-tabs').addEventListener('click', (e) => {
        const btn = e.target.closest('.rail-btn');
        if (!btn) return;
        document.querySelectorAll('.rail-btn').forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
        state.category = btn.dataset.cat;
        renderAllInventory();
    });

    document.getElementById('btn-receiving').addEventListener('click', (e) => {
        state.receiving = !state.receiving;
        e.currentTarget.classList.toggle('on', state.receiving);
        sendNui('toggleReceiving', { enabled: state.receiving });
        showToast(state.receiving ? 'OPEN RECEIVING: เปิดรับไอเทมแล้ว' : 'OPEN RECEIVING: ปิดรับไอเทมชั่วคราว', state.receiving ? 'success' : 'warn');
    });

    searchInput.addEventListener('input', () => {
        state.search = searchInput.value;
        renderAllInventory();
    });

    invGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.item-card');
        if (!card) return;
        state.selectedItemId = card.dataset.id;
        renderGrid();
        renderInspector();
    });

    invGrid.addEventListener('dblclick', (e) => {
        const card = e.target.closest('.item-card');
        if (!card) return;
        useItem(card.dataset.id);
    });

    invGrid.addEventListener('dragstart', (e) => {
        const card = e.target.closest('.item-card');
        if (!card) return;
        card.classList.add('dragging');
        e.dataTransfer.setData('text/plain', card.dataset.id);
        e.dataTransfer.effectAllowed = 'copy';
    });

    invGrid.addEventListener('dragend', (e) => {
        const card = e.target.closest('.item-card');
        if (card) card.classList.remove('dragging');
    });

    // Inspector Delegated Clicks
    inspectorEl.addEventListener('click', (e) => {
        const target = e.target;

        if (target.id === 'btn-insp-use') {
            useItem(state.selectedItemId);
            return;
        }

        if (target.id === 'btn-insp-fav') {
            const item = getItem(state.selectedItemId);
            if (!item) return;
            item.fav = !item.fav;
            renderAllInventory();
            showToast(item.fav ? `ปักหมุด ${item.label} ในรายการโปรดแล้ว` : `เอา ${item.label} ออกจากรายการโปรดแล้ว`);
            return;
        }

        const keycap = target.closest('.keycap-btn');
        if (keycap) {
            const idx = Number(keycap.dataset.assign);
            const slots = state.hotbarPages[state.hotbarPage];
            slots[idx] = slots[idx] === state.selectedItemId ? null : state.selectedItemId;
            renderInspector();
            renderHotbar();
            showToast(slots[idx] ? `ผูก ${getItem(state.selectedItemId).label} ไว้ที่ช่อง [${idx + 1}]` : `ล้างช่อง [${idx + 1}] แล้ว`, 'success');
            return;
        }

        const tfTab = target.closest('.tf-tab');
        if (tfTab) {
            state.transferMode = tfTab.dataset.tf;
            renderInspector();
            return;
        }

        const qtyEl = document.getElementById('tf-qty');
        const item = getItem(state.selectedItemId);
        if (target.id === 'tf-minus' && qtyEl) {
            qtyEl.value = String(Math.max(1, (parseInt(qtyEl.value, 10) || 1) - 1));
            return;
        }
        if (target.id === 'tf-plus' && qtyEl && item) {
            qtyEl.value = String(Math.min(item.count, (parseInt(qtyEl.value, 10) || 1) + 1));
            return;
        }

        const preset = target.closest('.tf-pre');
        if (preset && qtyEl && item) {
            const p = preset.dataset.pre;
            if (p === 'min') qtyEl.value = '1';
            else if (p === '50') qtyEl.value = String(Math.max(1, Math.floor(item.count * 0.5)));
            else if (p === 'max') qtyEl.value = String(item.count);
            return;
        }

        if (target.id === 'btn-tf-confirm') {
            executeTransfer();
        }
    });

    // Hotbar Drag & Drop + Use + Clear
    hotbarGrid.addEventListener('dragover', (e) => {
        const slot = e.target.closest('.hb-slot');
        if (!slot) return;
        e.preventDefault();
        slot.classList.add('drag-over');
    });

    hotbarGrid.addEventListener('dragleave', (e) => {
        const slot = e.target.closest('.hb-slot');
        if (slot) slot.classList.remove('drag-over');
    });

    hotbarGrid.addEventListener('drop', (e) => {
        const slot = e.target.closest('.hb-slot');
        if (!slot) return;
        e.preventDefault();
        slot.classList.remove('drag-over');
        const itemId = e.dataTransfer.getData('text/plain');
        const idx = Number(slot.dataset.slot);
        if (!itemId || !getItem(itemId)) return;
        state.hotbarPages[state.hotbarPage][idx] = itemId;
        renderInspector();
        renderHotbar();
        showToast(`ตั้งค่า ${getItem(itemId).label} ลงช่อง [${idx + 1}] แล้ว`, 'success');
    });

    hotbarGrid.addEventListener('click', (e) => {
        const slot = e.target.closest('.hb-slot');
        if (!slot || !slot.dataset.id) return;
        useItem(slot.dataset.id);
    });

    hotbarGrid.addEventListener('contextmenu', (e) => {
        const slot = e.target.closest('.hb-slot');
        if (!slot) return;
        e.preventDefault();
        const idx = Number(slot.dataset.slot);
        if (state.hotbarPages[state.hotbarPage][idx]) {
            state.hotbarPages[state.hotbarPage][idx] = null;
            renderInspector();
            renderHotbar();
            showToast(`ล้างช่อง [${idx + 1}] แล้ว`);
        }
    });

    document.getElementById('hotbar-pages').addEventListener('click', (e) => {
        const btn = e.target.closest('.loadout-btn');
        if (!btn) return;
        state.hotbarPage = Number(btn.dataset.page);
        document.querySelectorAll('.loadout-btn').forEach((el, idx) => el.classList.toggle('active', idx === state.hotbarPage));
        renderInspector();
        renderHotbar();
    });

    function toggleInventory(force) {
        const open = typeof force === 'boolean' ? force : invOverlay.classList.contains('hidden');
        invOverlay.classList.toggle('hidden', !open);
        if (!open) sendNui('close');
    }

    document.getElementById('btn-close-inv').addEventListener('click', () => toggleInventory(false));

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !invOverlay.classList.contains('hidden')) {
            toggleInventory(false);
        } else if (e.key === 'Tab' && !isFiveM && document.activeElement !== searchInput) {
            e.preventDefault();
            toggleInventory();
        }
    });

    window.addEventListener('message', (e) => {
        const msg = e.data;
        if (!msg || !msg.action) return;
        if (msg.action === 'updateHud' && msg.hud) {
            Object.assign(state.hud, msg.hud);
            renderHud();
        } else if (msg.action === 'openInventory') {
            if (msg.data && msg.data.playerId) {
                state.playerId = msg.data.playerId;
                document.getElementById('player-id-rail').textContent = `#${state.playerId}`;
            }
            toggleInventory(true);
        } else if (msg.action === 'closeInventory') {
            toggleInventory(false);
        }
    });

    // Browser Preview Controls
    function syncDemoSliders() {
        if (isFiveM) return;
        [['hp', state.hud.hp], ['armor', state.hud.armor], ['food', state.hud.hunger], ['drink', state.hud.thirst], ['stamina', state.hud.stamina]]
            .forEach(([k, val]) => {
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

        const bind = (id, key) => {
            document.getElementById(`sl-${id}`).addEventListener('input', (e) => {
                state.hud[key] = Number(e.target.value);
                document.getElementById(`val-${id}`).textContent = e.target.value;
                renderHud();
            });
        };
        bind('hp', 'hp');
        bind('armor', 'armor');
        bind('food', 'hunger');
        bind('drink', 'thirst');
        bind('stamina', 'stamina');
    } else {
        invOverlay.classList.add('hidden');
    }

    initHpSegments();
    document.getElementById('player-id-rail').textContent = `#${state.playerId}`;
    renderHud();
    renderAllInventory();
})();
