// const DATA_URL = 'data/monitoring.json';

// async function loadData(selectedRegion = '') {
//   const response = await fetch(DATA_URL);
//   const data = await response.json();

//   const tbody = document.querySelector("#data-table tbody");
//   tbody.innerHTML = ""; // eski ma'lumotlarni tozalash

//   const rows = data
//     .filter(d => !selectedRegion || d.hudud === selectedRegion)
//     .sort((a, b) => new Date(b.vaqt) - new Date(a.vaqt));

//   if (rows.length === 0) {
//     const tr = document.createElement('tr');
//     const td = document.createElement('td');
//     td.colSpan = 6;
//     td.textContent = 'Natija topilmadi';
//     td.style.textAlign = 'center';
//     td.style.padding = '28px';
//     tr.appendChild(td);
//     tbody.appendChild(tr);
//     return;
//   }

//   rows.forEach(item => {
//     const tr = document.createElement('tr');

//     // Hudud
//     const tdHudud = document.createElement('td');
//     tdHudud.innerHTML = `<div class="small">${escapeHtml(item.hudud)}</div>`;
//     tr.appendChild(tdHudud);

//     // Ifloslanish darajasi
//     const tdIf = document.createElement('td');
//     const badge = document.createElement('span');
//     badge.classList.add('badge');
//     const cls = pollutionClass(item.ifloslanish);
//     badge.classList.add(cls.className);
//     badge.textContent = cls.label;
//     tdIf.appendChild(badge);
//     tr.appendChild(tdIf);

//     // Modda
//     const tdModda = document.createElement('td');
//     tdModda.textContent = item.modda || '-';
//     tr.appendChild(tdModda);

//     // Mashinalar
//     const tdMash = document.createElement('td');
//     tdMash.textContent = item.mashina || '-';
//     tr.appendChild(tdMash);

//     // Tirbandlik
//     const tdTir = document.createElement('td');
//     tdTir.innerHTML = `<div class="traffic">${item.tirbandlik || '-'}</div>`;
//     tr.appendChild(tdTir);

//     // Vaqt
//     const tdVaqt = document.createElement('td');
//     const d = new Date(item.vaqt);
//     tdVaqt.textContent = isNaN(d) ? item.vaqt : d.toLocaleString();
//     tr.appendChild(tdVaqt);

//     tbody.appendChild(tr);
//   });
// }

// function pollutionClass(value) {
//   if (!value) return { className: 'badge-unknown', label: "Noma'lum" };
//   const v = value.toString().toLowerCase();
//   if (v.includes('yuqori') || v.includes('high')) return { className: 'badge-high', label: 'Yuqori' };
//   if (v.includes("o'rt") || v.includes('ortacha') || v.includes('medium')) return { className: 'badge-medium', label: "O'rtacha" };
//   if (v.includes('yaxshi') || v.includes('good') || v.includes('past')) return { className: 'badge-good', label: 'Yaxshi' };
//   return { className: 'badge-unknown', label: value };
// }

// function escapeHtml(text) {
//   if (!text) return '';
//   return text.replace(/[&<>"']/g, function (m) {
//     return {
//       '&': '&amp;',
//       '<': '&lt;',
//       '>': '&gt;',
//       '"': '&quot;',
//       "'": '&#39;'
//     }[m];
//   });
// }

// // Sahifa yuklanganda ishga tushirish
// document.addEventListener("DOMContentLoaded", () => {
//   loadData();
// });


// const DATA_URL = "data/monitoring.json";

// async function loadData(selectedRegion = "") {
//   try {
//     const response = await fetch(DATA_URL + "?t=" + Date.now()); // cache oldini olish
//     const data = await response.json();

//     const tbody = document.querySelector("#monitorTable tbody");
//     tbody.innerHTML = "";

//     // Hududlar ro‘yxatini select ga qo‘shish
//     const regions = [...new Set(data.map(item => item.hudud))];
//     const filterSelect = document.querySelector("#filter");
//     if (filterSelect.options.length <= 1) { 
//       regions.forEach(r => {
//         const opt = document.createElement("option");
//         opt.value = r;
//         opt.textContent = r;
//         filterSelect.appendChild(opt);
//       });
//     }

//     // Filter bo‘yicha saralash
//     const rows = data
//       .filter(d => !selectedRegion || d.hudud === selectedRegion)
//       .sort((a, b) => new Date(b.vaqt) - new Date(a.vaqt));

//     if (rows.length === 0) {
//       const tr = document.createElement("tr");
//       const td = document.createElement("td");
//       td.colSpan = 6;
//       td.textContent = "Natija topilmadi";
//       td.style.textAlign = "center";
//       td.style.padding = "20px";
//       tr.appendChild(td);
//       tbody.appendChild(tr);
//       return;
//     }

//     rows.forEach(item => {
//       const tr = document.createElement("tr");

//       // Hudud
//       const tdHudud = document.createElement("td");
//       tdHudud.textContent = item.hudud;
//       tr.appendChild(tdHudud);

//       // Ifloslanish darajasi
//       const tdIf = document.createElement("td");
//       const badge = document.createElement("span");
//       badge.classList.add("badge");
//       const cls = pollutionClass(item.ifloslanish);
//       badge.classList.add(cls.className);
//       badge.textContent = cls.label;
//       tdIf.appendChild(badge);
//       tr.appendChild(tdIf);

//       // Modda
//       const tdModda = document.createElement("td");
//       tdModda.textContent = item.modda || "-";
//       tr.appendChild(tdModda);

//       // Mashinalar
//       const tdMash = document.createElement("td");
//       tdMash.textContent = item.mashina || "-";
//       tr.appendChild(tdMash);

//       // Tirbandlik
//       const tdTir = document.createElement("td");
//       tdTir.textContent = item.tirbandlik || "-";
//       tr.appendChild(tdTir);

//       // Vaqt
//       const tdVaqt = document.createElement("td");
//       const d = new Date(item.vaqt);
//       tdVaqt.textContent = isNaN(d) ? item.vaqt : d.toLocaleString("uz-UZ");
//       tr.appendChild(tdVaqt);

//       tbody.appendChild(tr);
//     });

//     // Oxirgi yangilanish vaqtini yangilash
//     document.querySelector("#lastUpdated").textContent =
//       "Oxirgi yangilanish: " + new Date().toLocaleString("uz-UZ");
//   } catch (err) {
//     console.error("Xatolik:", err);
//   }
// }

// // Ifloslanish badge classlari
// function pollutionClass(value) {
//   if (!value) return { className: "badge-unknown", label: "Noma'lum" };
//   const v = value.toString().toLowerCase();
//   if (v.includes("yuqori") || v.includes("high")) return { className: "badge-high", label: "Yuqori" };
//   if (v.includes("o'rt") || v.includes("ortacha") || v.includes("medium")) return { className: "badge-medium", label: "O'rtacha" };
//   if (v.includes("yaxshi") || v.includes("good") || v.includes("past")) return { className: "badge-good", label: "Yaxshi" };
//   return { className: "badge-unknown", label: value };
// }

// // Eventlar
// document.addEventListener("DOMContentLoaded", () => {
//   loadData();

//   document.querySelector("#filter").addEventListener("change", e => {
//     loadData(e.target.value);
//   });

//   document.querySelector("#refreshBtn").addEventListener("click", () => {
//     const selectedRegion = document.querySelector("#filter").value;
//     loadData(selectedRegion);
//   });
// });

// fetch('data/monitoring.json')
//     .then(response => response.json())
//     .then(data => {
//         const tbody = document.querySelector('#monitorTable tbody');
//         tbody.innerHTML = '';

//         data.forEach(item => {
//             // hisoblash formulasi
//             const gazHisob = (item.gaz_chiqarish * item.tirbandlik) * (item.qizil_chiroq / 60);

//             const row = `
//                 <tr>
//                     <td>${item.hudud}</td>
//                     <td>${item.ifloslanish}</td>
//                     <td>${item.modda}</td>
//                     <td>${item.rusum}</td>
//                     <td>${item.tirbandlik} ta mashina</td>
//                     <td>${item.vaqt}</td>
//                     <td>${gazHisob.toFixed(2)} g</td>
//                 </tr>
//             `;
//             tbody.innerHTML += row;
//         });

//         // yangilanish vaqtini yozish
//         document.getElementById('lastUpdated').textContent =
//             "Oxirgi yangilanish: " + new Date().toLocaleString();
//     });


// js/app.js

// const DATA_URL = 'data/monitoring.json';
// const REFRESH_INTERVAL = 30000; // avtomatik yangilanish: 30 soniya
// let filterPopulated = false;

// async function loadAndRender(selectedRegion = '') {
//   try {
//     const res = await fetch(DATA_URL + '?_=' + Date.now()); // cache-bust
//     if (!res.ok) throw new Error('JSON yuklanmadi: ' + res.status);
//     const data = await res.json();
//     if (!Array.isArray(data)) throw new Error('JSON array formatida emas');

//     // birinchi marta filterni to'ldirish
//     populateFilter(data);

//     // jadvalni render qilish
//     renderTable(data, selectedRegion);

//     // oxirgi yangilanish vaqti
//     document.getElementById('lastUpdated').textContent =
//       'Oxirgi yangilanish: ' + new Date().toLocaleString('uz-UZ');
//   } catch (err) {
//     console.error(err);
//     document.getElementById('lastUpdated').textContent = 'Xatolik: ' + err.message;
//     // jadvalni tozalash
//     const tbody = document.querySelector('#monitorTable tbody');
//     if (tbody) tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:18px">Ma\'lumot yuklanmadi</td></tr>';
//   }
// }

// function populateFilter(data) {
//   if (filterPopulated) return;
//   const sel = document.getElementById('filter');
//   const regions = Array.from(new Set(data.map(d => d.hudud).filter(Boolean))).sort((a,b) => a.localeCompare(b,'uz'));
//   regions.forEach(r => {
//     const opt = document.createElement('option');
//     opt.value = r;
//     opt.textContent = r;
//     sel.appendChild(opt);
//   });
//   filterPopulated = true;
// }

// function renderTable(data, selectedRegion = '') {
//   const tbody = document.querySelector('#monitorTable tbody');
//   tbody.innerHTML = '';

//   // filter va vaqt bo'yicha teskari tartib (oxirgi birinchi)
//   const rows = data
//     .filter(d => !selectedRegion || d.hudud === selectedRegion)
//     .sort((a, b) => new Date(b.vaqt || 0) - new Date(a.vaqt || 0));

//   if (rows.length === 0) {
//     const tr = document.createElement('tr');
//     const td = document.createElement('td');
//     td.colSpan = 7;
//     td.textContent = 'Natija topilmadi';
//     td.style.textAlign = 'center';
//     td.style.padding = '20px';
//     tr.appendChild(td);
//     tbody.appendChild(tr);
//     return;
//   }

//   rows.forEach(item => {
//     const tr = document.createElement('tr');

//     // Hudud
//     const tdHudud = document.createElement('td');
//     tdHudud.textContent = item.hudud ?? '-';
//     tr.appendChild(tdHudud);

//     // Ifloslanish darajasi (badge)
//     const tdIf = document.createElement('td');
//     const badge = document.createElement('span');
//     const cls = pollutionClass(item.ifloslanish);
//     badge.classList.add('badge', cls.className);
//     badge.textContent = cls.label;
//     tdIf.appendChild(badge);
//     tr.appendChild(tdIf);

//     // Ifloslantiruvchi modda
//     const tdModda = document.createElement('td');
//     tdModda.textContent = item.modda ?? '-';
//     tr.appendChild(tdModda);

//     // Mashinalar rusumi (rusum yoki mashina)
//     const tdRusum = document.createElement('td');
//     tdRusum.textContent = item.rusum ?? item.mashina ?? '-';
//     tr.appendChild(tdRusum);

//     // Tirbandlik darajasi (soni)
//     const tdTir = document.createElement('td');
//     const tir = (typeof item.tirbandlik !== 'undefined') ? item.tirbandlik : (item.tirbandlik_count ?? '-');
//     tdTir.textContent = (typeof tir === 'number' || !isNaN(Number(tir))) ? `${Number(tir)} ta` : (tir ?? '-');
//     tr.appendChild(tdTir);

//     // Hisoblangan Gaz Chiqarish (g)
//     const tdGaz = document.createElement('td');
//     const computed = computeGas(item); // float yoki NaN
//     tdGaz.textContent = (Number.isFinite(computed) ? computed.toFixed(2) + ' g' : '-');
//     tr.appendChild(tdGaz);

//     // Vaqt
//     const tdVaqt = document.createElement('td');
//     const d = new Date(item.vaqt);
//     tdVaqt.textContent = isNaN(d) ? (item.vaqt ?? '-') : d.toLocaleString('uz-UZ');
//     tr.appendChild(tdVaqt);

//     tbody.appendChild(tr);
//   });
// }

// /**
//  * Gaz hisoblash formulasi:
//  * hisoblangan_gaz_g = gaz_chiqarish_g_per_min * tirbandlik * (qizil_chiroq / 60)
//  *
//  * Bu funksiya bir nechta nom variantlarini tekshiradi:
//  * - gaz_chiqarish_g_per_min
//  * - gaz_chiqarish
//  * Agar qizil_chiroq yo'q bo'lsa, 60 sekund (default) sifatida oladi.
//  */
// function computeGas(item) {
//   const perMin = parseFloat(item.gaz_chiqarish_g_per_min ?? item.gaz_chiqarish ?? 0);
//   const tir = parseFloat(item.tirbandlik ?? item.tirbandlik_count ?? 0);
//   let qizil = parseFloat(item.qizil_chiroq ?? item.red_seconds ?? NaN);

//   // agar qizil chiroq ma'lum bo'lmasa - default 60s (siz istasangiz bu qiymatni o'zgartiring)
//   if (isNaN(qizil) || qizil <= 0) qizil = 60;

//   // agar perMin yoki tir 0 bo'lsa, natija 0 bo'ladi
//   if (!Number.isFinite(perMin) || !Number.isFinite(tir) || perMin <= 0 || tir <= 0) return NaN;

//   const result = perMin * tir * (qizil / 60);
//   return Number(result);
// }

// function pollutionClass(value) {
//   if (!value) return { className: 'badge-unknown', label: "Noma'lum" };
//   const v = String(value).toLowerCase();
//   if (v.includes('yuqori') || v.includes('high')) return { className: 'badge-high', label: 'Yuqori' };
//   if (v.includes("o'rt") || v.includes('ortacha') || v.includes('medium')) return { className: 'badge-medium', label: "O'rtacha" };
//   if (v.includes('yaxshi') || v.includes('good') || v.includes('past')) return { className: 'badge-good', label: 'Yaxshi' };
//   return { className: 'badge-unknown', label: value };
// }


// // Eventlar: yuklanish, filter va yangilash
// document.addEventListener('DOMContentLoaded', () => {
//   // dastlabki yuklash
//   loadAndRender();

//   // filter o'zgarganda qayta yuklash
//   document.getElementById('filter').addEventListener('change', (e) => {
//     loadAndRender(e.target.value);
//   });

//   // yangilash tugmasi
//   document.getElementById('refreshBtn').addEventListener('click', () => {
//     const selected = document.getElementById('filter').value;
//     loadAndRender(selected);
//   });

//   // avtomatik yangilash
//   setInterval(() => {
//     const selected = document.getElementById('filter').value;
//     loadAndRender(selected);
//   }, REFRESH_INTERVAL);
// });




const DATA_URL = 'data/monitoring.json';

document.addEventListener('DOMContentLoaded', () => {
    const filter = document.getElementById('filter');
    const refreshBtn = document.getElementById('refreshBtn');
    const tbody = document.querySelector('#monitorTable tbody');
    const lastUpdated = document.getElementById('lastUpdated');

    let allData = [];

    async function loadData() {
        try {
            const res = await fetch(DATA_URL);
            if (!res.ok) throw new Error("JSON yuklanmadi!");

            allData = await res.json();
            fillRegions(allData);
            renderTable();
            lastUpdated.textContent = "Oxirgi yangilanish: " + new Date().toLocaleString();
        } catch (err) {
            console.error(err);
            tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:20px; color:red;">Ma'lumot yuklanmadi!</td></tr>`;
        }
    }

    function fillRegions(data) {
        const regions = [...new Set(data.map(d => d.hudud))];
        filter.innerHTML = '<option value="">Barchasi</option>';
        regions.forEach(r => {
            const opt = document.createElement('option');
            opt.value = r;
            opt.textContent = r;
            filter.appendChild(opt);
        });
    }

    function renderTable() {
        tbody.innerHTML = '';
        const selectedRegion = filter.value;

        const rows = allData
            .filter(d => !selectedRegion || d.hudud === selectedRegion)
            .sort((a, b) => new Date(b.vaqt) - new Date(a.vaqt));

        if (rows.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:20px;">Natija topilmadi</td></tr>`;
            return;
        }

        rows.forEach(item => {
            const tr = document.createElement('tr');

            tr.innerHTML = `
                <td>${item.hudud || '-'}</td>
                <td><span class="badge ${pollutionClass(item.ifloslanish).className}">
                    ${pollutionClass(item.ifloslanish).label}
                </span></td>
                <td>${item.modda || '-'}</td>
                <td>${item.mashina || '-'}</td>
                <td>${item.tirbandlik || '-'}</td>
                <td>${calculateEmission(item)} g</td>
                <td>${formatDate(item.vaqt)}</td>
            `;

            tbody.appendChild(tr);
        });
    }

    function pollutionClass(value) {
        if (!value) return { className: 'badge-unknown', label: 'Noma\'lum' };
        const v = value.toString().toLowerCase();
        if (v.includes('yuq') || v.includes('high')) return { className: 'badge-high', label: 'Yuqori' };
        if (v.includes("o'rt") || v.includes('medium')) return { className: 'badge-medium', label: "O'rtacha" };
        if (v.includes('past') || v.includes('good')) return { className: 'badge-good', label: 'Yaxshi' };
        return { className: 'badge-unknown', label: value };
    }

    function calculateEmission(item) {
        const mashinaFactor = {
            "Cobalt": 2.5,
            "Damas": 3.0,
            "Matiz": 2.0,
            "Nexia": 2.8,
            "Spark": 2.3,
            "Malibu": 3.5,
            "Captiva": 4.0
        };

        const base = mashinaFactor[item.mashina] || 2.5;
        const tirbandlik = parseInt(item.tirbandlik) || 1;
        return (base * tirbandlik * 10).toFixed(1);
    }

    function formatDate(val) {
        const d = new Date(val);
        return isNaN(d) ? val : d.toLocaleString();
    }

    filter.addEventListener('change', renderTable);
    refreshBtn.addEventListener('click', loadData);

    loadData();
});
