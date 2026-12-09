// ============================================================================
// EDIT ONLY THIS BLOCK WITH YOUR PERSONAL INFO BEFORE DEPLOYING TO GITHUB PAGES
// ============================================================================
const PROFILE_CONFIG = {
    fullName: '[ใส่ชื่อ-นามสกุล หรือชื่อเล่นของคุณ]',
    education: '[ใส่สาขา / มหาวิทยาลัย เช่น วิทยาการคอมพิวเตอร์ ปี 3]',
    discord: '[ใส่ Discord เช่น yourname#0000]',
    email: '[ใส่ Email ของคุณ]',
    githubUsername: 'Bento21-b',
    // Optional: ใส่ YouTube Embed URL (เช่น https://www.youtube.com/embed/VIDEO_ID) เมื่ออัดคลิปเสร็จ
    demoVideo1Url: '',
    demoVideo2Url: ''
};

// ============================================================================
// Case Study Interactive Before/After Code Comparisons
// ============================================================================
const CASE_STUDIES = {
    resmon: {
        summary: 'ปัญหา: ลูป Wait(0) เช็ก 20 จุดทุกเฟรม + เรียก PlayerPedId()/GetEntityCoords() ซ้ำ 20 รอบต่อเฟรม ทำให้ idle resmon พุ่ง (~0.35–0.70ms) → วิธีแก้: Cache Ped/Coords นอกลูป + ใช้ Vector math #(a - b) + Dynamic Sleep (Wait(1000)/Wait(250)/Wait(0)) ลดเหลือ 0.00–0.01ms',
        before: `-- v1-buggy/client/main.lua
CreateThread(function()
    while true do
        Wait(0) -- รันทุกเฟรมตลอดเวลาแม้ไม่ได้อยู่ใกล้จุด!
        for i = 1, #Config.SellZones do
            local ped = PlayerPedId()
            local pCoords = GetEntityCoords(ped)
            local dist = GetDistanceBetweenCoords(
                pCoords.x, pCoords.y, pCoords.z,
                zone.coords.x, zone.coords.y, zone.coords.z, true
            )
            if dist < 100.0 then DrawMarker(...) end
        end
    end
end)`,
        after: `-- v2-optimized/client/main.lua
CreateThread(function()
    while true do
        local sleep = 1000
        if not isMenuOpen then
            local ped = PlayerPedId()
            local pCoords = GetEntityCoords(ped) -- Cache ครั้งเดียว
            for i = 1, zoneCount do
                local dist = #(pCoords - zones[i].coords)
                if dist < nearestDist then nearestDist = dist; nearestZone = zones[i] end
            end
            if nearestDist <= Config.DrawDistance then
                sleep = 0; DrawMarker(...)
            elseif nearestDist <= Config.MidCheckDistance then
                sleep = 250
            end
        end
        Wait(sleep)
    end
end)`
    },
    exploit: {
        summary: 'ปัญหา: Client ส่ง unitPrice ตรงเข้า Server Event + ไม่เช็กพิกัด/จำนวนติดลบ/Cooldown (เสี่ยงโดน Lua Executor ปั๊มเงินหรือขายข้ามแมพ) → วิธีแก้: ส่งแค่ zoneId/itemKey/amount และตรวจสิทธิ์+ราคา+พิกัด+Lock บน Server 100%',
        before: `-- v1-buggy/server/main.lua
RegisterNetEvent('kuro_farm_v1:sellItem', function(itemName, amount, unitPrice)
    local xPlayer = ESX.GetPlayerFromId(source)
    local invItem = xPlayer.getInventoryItem(itemName)
    if invItem and invItem.count >= amount then
        xPlayer.removeInventoryItem(itemName, amount)
        -- อันตราย! เชื่อราคาที่ส่งมาจาก Client ตรงๆ
        xPlayer.addMoney(amount * unitPrice)
    end
end)`,
        after: `-- v2-optimized/server/main.lua
if processingLock[src] then return cb({ ok = false }) end
processingLock[src] = true

-- 1) อ่านราคาจาก Config ฝั่ง Server เท่านั้น
local itemCfg = Config.Items[itemKey]
-- 2) เช็กจำนวนเต็มบวก 1..100 กันค่าติดลบ/NaN
if not amount or amount < 1 or math.floor(amount) ~= amount then ... end
-- 3) เช็กพิกัดผู้เล่นฝั่ง Server กันขายข้ามแมพ
local serverCoords = GetEntityCoords(GetPlayerPed(src))
if #(serverCoords - zone.coords) > Config.ServerMaxDistance then ... end
-- 4) เช็กของก่อนหักและจ่ายเงิน
local payout = amount * itemCfg.price`
    },
    mysql: {
        summary: 'ปัญหา: ยิง SELECT ทั้งตารางมาวนรวมใน Lua ทุกครั้งที่เปิดเมนู + ไม่มี Index + ยิง INSERT ในลูปตามจำนวนชิ้น → วิธีแก้: เพิ่ม Composite Index, ใช้ SQL SUM() + RAM Cache และยิง Async INSERT ครั้งเดียว',
        before: `-- v1-buggy/server/main.lua
-- ดึงทุกแถวมาวนรวมยอดใน Lua ทุกครั้งที่กด E
local rows = MySQL.query.await(
    'SELECT total_price, amount FROM kuro_farm_sales_log WHERE identifier = ?',
    { xPlayer.getIdentifier() }
)

-- ยิง Blocking INSERT วนลูปทีละชิ้น (ขาย x50 = ยิง DB 50 รอบ!)
for _ = 1, amount do
    MySQL.insert.await('INSERT INTO kuro_farm_sales_log ...', {...})
end`,
        after: `-- v2-optimized/sql/schema.sql + server/main.lua
-- 1) เพิ่ม INDEX (identifier, created_at DESC)
-- 2) โหลดด้วย SQL SUM() ครั้งเดียวแล้ว Cache ไว้ใน RAM
if summaryCache[identifier] then return summaryCache[identifier] end
local row = MySQL.single.await(
    'SELECT COALESCE(SUM(total_price),0) AS totalEarned ... WHERE identifier = ?',
    { identifier }
)

-- 3) ยิง Async INSERT ครั้งเดียวไม่บล็อก Main Thread
MySQL.insert(
    'INSERT INTO kuro_farm_sales_log (identifier, item_name, amount, total_price) VALUES (?,?,?,?)',
    { identifier, itemKey, amount, payout }
)`
    },
    nui: {
        summary: 'ปัญหา: ผู้เล่นตายหรือรีสตาร์ทสคริปต์ขณะเปิดเมนูแล้วเมาส์ค้างถาวร (SetNuiFocus ค้าง) และกดขายรัวๆ ซ้ำได้ → วิธีแก้: เพิ่ม State Guard + Handler esx:onPlayerDeath/onResourceStop + Disable ปุ่มระหว่างรอ Callback + ปุ่ม ESC',
        before: `-- v1-buggy/client/main.lua + html/app.js
if IsControlJustReleased(0, 38) then
    SetNuiFocus(true, true) -- ไม่มีตัวแปรเช็กว่าเปิดอยู่ไหม
    -- ไม่มี handler ตอนผู้เล่นตายหรือ stop resource!
end

// app.js: กดรัวๆ ยิง event ซ้ำได้ไม่จำกัด และไม่มีปุ่ม ESC
btn.onclick = () => fetch('.../sellItem', { ... });`,
        after: `-- v2-optimized/client/main.lua + html/app.js
AddEventHandler('esx:onPlayerDeath', function()
    closeMenu()
end)
AddEventHandler('onResourceStop', function(resName)
    if resName == GetCurrentResourceName() and isMenuOpen then
        SetNuiFocus(false, false)
    end
end)

// app.js: ปิดปุ่มระหว่างรอ Server ตอบ + รองรับ ESC
if (isSubmitting) return;
isSubmitting = true; btn.disabled = true;`
    }
};

function applyProfileConfig() {
    const ghUrl = `https://github.com/${PROFILE_CONFIG.githubUsername}`;
    document.getElementById('nav-name').textContent = PROFILE_CONFIG.fullName;
    document.getElementById('spec-name').textContent = PROFILE_CONFIG.fullName;
    document.getElementById('spec-edu').textContent = PROFILE_CONFIG.education;
    document.getElementById('spec-discord').textContent = PROFILE_CONFIG.discord;
    document.getElementById('contact-discord').textContent = PROFILE_CONFIG.discord;
    document.getElementById('contact-email').textContent = PROFILE_CONFIG.email;
    document.getElementById('footer-name').textContent = PROFILE_CONFIG.fullName;

    document.getElementById('hero-github-btn').href = ghUrl;
    document.getElementById('contact-github').href = ghUrl;
    document.getElementById('contact-github').textContent = `github.com/${PROFILE_CONFIG.githubUsername}`;
    document.getElementById('repo-1-link').href = `${ghUrl}/kuro_tickets`;
    document.getElementById('repo-2-link').href = `${ghUrl}/esx-optimization-case-study`;

    if (PROFILE_CONFIG.demoVideo1Url) {
        const slot1 = document.getElementById('demo-video-1');
        slot1.classList.remove('hidden');
        slot1.innerHTML = `<iframe src="${PROFILE_CONFIG.demoVideo1Url}" allowfullscreen title="kuro_tickets Demo Video"></iframe>`;
    }
    if (PROFILE_CONFIG.demoVideo2Url) {
        const slot2 = document.getElementById('demo-video-2');
        slot2.classList.remove('hidden');
        slot2.innerHTML = `<iframe src="${PROFILE_CONFIG.demoVideo2Url}" allowfullscreen title="Case Study Demo Video"></iframe>`;
    }
}

function renderDiff(caseKey) {
    const data = CASE_STUDIES[caseKey] || CASE_STUDIES.resmon;
    document.getElementById('diff-summary').textContent = data.summary;
    document.getElementById('code-before').textContent = data.before;
    document.getElementById('code-after').textContent = data.after;
}

document.getElementById('diff-tabs').addEventListener('click', (e) => {
    const tab = e.target.closest('.diff-tab');
    if (!tab) return;
    document.querySelectorAll('.diff-tab').forEach((el) => el.classList.remove('active'));
    tab.classList.add('active');
    renderDiff(tab.dataset.case);
});

applyProfileConfig();
renderDiff('resmon');
