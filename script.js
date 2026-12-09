const PROFILE = {
    shortName: 'ศุภวิชญ์ (บอล)',
    fullName: 'ศุภวิชญ์ สุขประเสริฐ (บอล)',
    footerName: 'Supawit Sukprasert (Ball)',
    ageDob: '20 ปี (12 ธ.ค. 2549)',
    education: 'วิศวกรรมคอมพิวเตอร์',
    email: 'p.t.b1234ch@gmail.com',
    githubUsername: 'Bento21-b',
    demoVideo1Url: '',
    demoVideo2Url: ''
};

const CASE_STUDIES = {
    resmon: {
        summary: 'ปัญหา: ลูป Wait(0) เช็ก 20 จุดทุกเฟรม + เรียก PlayerPedId()/GetEntityCoords() ซ้ำใน inner loop ทำให้ idle resmon พุ่ง (~0.35–0.70ms) → วิธีแก้: ดึง Ped/Coords ครั้งเดียวต่อรอบ + Vector math #(a - b) + Dynamic Sleep (1000ms / 250ms / 0ms) ลดเหลือ 0.00–0.01ms',
        before: `-- v1-buggy/client/main.lua
CreateThread(function()
    while true do
        Wait(0)
        for i = 1, #Config.SellZones do
            local zone = Config.SellZones[i]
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
            if not IsEntityDead(ped) and not IsPedInAnyVehicle(ped, false) then
                local pCoords = GetEntityCoords(ped)
                for i = 1, zoneCount do
                    local dist = #(pCoords - zones[i].coords)
                    if dist < nearestDist then nearestDist = dist; nearestZone = zones[i] end
                end
                if nearestDist <= Config.DrawDistance then sleep = 0; DrawMarker(...)
                elseif nearestDist <= Config.MidCheckDistance then sleep = 250 end
            end
        end
        Wait(sleep)
    end
end)`
    },
    exploit: {
        summary: 'ปัญหา: Client ส่ง unitPrice ตรงเข้า Server Event + ไม่เช็กพิกัด/จำนวนติดลบ/Cooldown (เสี่ยงโดน Executor ปั๊มเงินหรือขายข้ามแมพ) → วิธีแก้: ส่งแค่ zoneId/itemKey/amount แล้วตรวจราคา พิกัด จำนวน และ Lock บน Server ทั้งหมด',
        before: `-- v1-buggy/server/main.lua
RegisterNetEvent('kuro_farm_v1:sellItem', function(itemName, amount, unitPrice)
    local xPlayer = ESX.GetPlayerFromId(source)
    local invItem = xPlayer.getInventoryItem(itemName)
    if invItem and invItem.count >= amount then
        xPlayer.removeInventoryItem(itemName, amount)
        xPlayer.addMoney(amount * unitPrice)
    end
end)`,
        after: `-- v2-optimized/server/main.lua
if processingLock[src] then return cb({ ok = false }) end
processingLock[src] = true

local itemCfg = Config.Items[itemKey]
if not amount or amount < 1 or math.floor(amount) ~= amount then ... end

local serverCoords = GetEntityCoords(GetPlayerPed(src))
if #(serverCoords - zone.coords) > Config.ServerMaxDistance then ... end

local payout = amount * itemCfg.price`
    },
    mysql: {
        summary: 'ปัญหา: ดึงแถวทั้งหมดมาวนรวมใน Lua ทุกครั้งที่เปิดเมนู + ไม่มี Index + วนยิง blocking INSERT ทีละชิ้น → วิธีแก้: เพิ่ม Composite Index, ใช้ SQL SUM() + RAM Cache (เคลียร์ผ่าน playerIdentifiers ตอนหลุด) และยิง Async INSERT ครั้งเดียว',
        before: `-- v1-buggy/server/main.lua
local rows = MySQL.query.await(
    'SELECT total_price, amount FROM kuro_farm_sales_log WHERE identifier = ?',
    { xPlayer.getIdentifier() }
)

for _ = 1, amount do
    MySQL.insert.await('INSERT INTO kuro_farm_sales_log ...', {...})
end`,
        after: `-- v2-optimized/sql/schema.sql + server/main.lua
-- INDEX idx_identifier_created (identifier, created_at)
if summaryCache[identifier] then return summaryCache[identifier] end

local row = MySQL.single.await(
    'SELECT COALESCE(SUM(total_price), 0) AS totalEarned ... WHERE identifier = ?',
    { identifier }
)

MySQL.insert(
    'INSERT INTO kuro_farm_sales_log (identifier, item_name, amount, total_price) VALUES (?, ?, ?, ?)',
    { identifier, itemKey, amount, payout }
)`
    },
    nui: {
        summary: 'ปัญหา: ผู้เล่นตายหรือรีสตาร์ทสคริปต์ขณะเปิดเมนูแล้วเมาส์ค้างถาวร และกดปุ่มขายรัวๆ ยิงซ้ำได้ → วิธีแก้: เพิ่ม State Guard + Handler esx:onPlayerDeath/onResourceStop + Disable ปุ่มระหว่างรอผล + รองรับ ESC และดัก catch ตอน fetch ขัดข้อง',
        before: `-- v1-buggy/client/main.lua + html/app.js
if IsControlJustReleased(0, 38) then
    SetNuiFocus(true, true)
end

btn.onclick = () => fetch('.../sellItem', { ... });`,
        after: `-- v2-optimized/client/main.lua + html/app.js
AddEventHandler('esx:onPlayerDeath', function() closeMenu() end)
AddEventHandler('onResourceStop', function(resName)
    if resName == GetCurrentResourceName() and isMenuOpen then
        SetNuiFocus(false, false)
    end
end)

if (isSubmitting) return;
isSubmitting = true; btn.disabled = true;`
    }
};

function applyProfile() {
    const ghUrl = `https://github.com/${PROFILE.githubUsername}`;
    document.getElementById('nav-name').textContent = PROFILE.shortName;
    document.getElementById('spec-name').textContent = PROFILE.fullName;
    document.getElementById('spec-age').textContent = PROFILE.ageDob;
    document.getElementById('spec-edu').textContent = PROFILE.education;
    document.getElementById('spec-email').textContent = PROFILE.email;
    document.getElementById('contact-name').textContent = PROFILE.fullName;
    document.getElementById('contact-email').textContent = PROFILE.email;
    document.getElementById('contact-email').href = `mailto:${PROFILE.email}`;
    document.getElementById('footer-name').textContent = PROFILE.footerName;

    document.getElementById('hero-github-btn').href = ghUrl;
    document.getElementById('contact-github').href = ghUrl;
    document.getElementById('contact-github').textContent = `github.com/${PROFILE.githubUsername}`;
    document.getElementById('repo-1-link').href = `${ghUrl}/kuro_tickets`;
    document.getElementById('repo-2-link').href = `${ghUrl}/esx-optimization-case-study`;

    if (PROFILE.demoVideo1Url) {
        const slot1 = document.getElementById('demo-video-1');
        slot1.classList.remove('hidden');
        slot1.innerHTML = `<iframe src="${PROFILE.demoVideo1Url}" allowfullscreen title="kuro_tickets Demo"></iframe>`;
    }
    if (PROFILE.demoVideo2Url) {
        const slot2 = document.getElementById('demo-video-2');
        slot2.classList.remove('hidden');
        slot2.innerHTML = `<iframe src="${PROFILE.demoVideo2Url}" allowfullscreen title="Case Study Demo"></iframe>`;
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

applyProfile();
renderDiff('resmon');
