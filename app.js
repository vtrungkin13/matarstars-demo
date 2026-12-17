const navGroups = [
    { id: "orders", title: "Quản lý đơn hàng", icon: "▣", items: [["orders", "Quản lý chuyến đi", "↗"], ["online", "Nhập đơn online", "＋"]] },
    { id: "catalog", title: "Quản lý thông tin", icon: "◫", items: [["mdm-drivers", "Lái xe", "♙"], ["vehicles", "Phương tiện", "▰"], ["mdm-retail", "Khách lẻ thường xuyên", "♧"], ["mdm-routes", "Cung đường", "⌁"], ["customers", "Khách hàng", "♧"], ["mdm-subcontractors", "Thầu phụ", "▤"], ["mdm-quotes", "Báo giá", "＄"]] },
    { id: "reports", title: "Hệ thống báo cáo", icon: "▥", items: [["reports", "Báo cáo doanh thu", "▥"], ["debt", "Báo cáo công nợ", "◷"]] },
    { id: "input-system", title: "Hệ thống nhập liệu", icon: "⇧", items: [["input-system", "Hệ thống nhập liệu Excel", "▤"]] },
    { id: "logistics", title: "Quản lý vận chuyển hàng hóa", icon: "⇄", items: [["upload", "Upload & gán đơn hàng", "⇧"], ["tracking", "Theo dõi đơn hàng & lái xe", "⌖"]] },
    { id: "fleet", title: "Hệ thống bảo dưỡng sửa chữa", icon: "M", items: [["maintenance", "Bảo dưỡng sửa chữa", "M"], ["maintenance-report", "Báo cáo bảo dưỡng sửa chữa", "R"]] },
    { id: "warehouse", title: "Quản lý kho hàng", icon: "▦", items: [["stockin", "Nhập kho hàng", "↓"], ["stockout", "Xuất kho hàng", "↑"], ["inventory", "Tồn kho hàng", "▦"], ["stockreport", "Báo cáo xuất nhập kho", "R"]] }
];
const labels = { dashboard: "Tổng quan", orders: "Quản lý chuyến đi", online: "Nhập đơn online", upload: "Upload & gán đơn hàng", tracking: "Theo dõi đơn hàng & lái xe", "input-system": "Hệ thống nhập liệu Excel", "mdm-drivers": "Lái xe", vehicles: "Phương tiện", "mdm-retail": "Khách lẻ thường xuyên", "mdm-routes": "Cung đường", customers: "Khách hàng", "mdm-subcontractors": "Thầu phụ", "mdm-quotes": "Báo giá", reports: "Báo cáo doanh thu", debt: "Báo cáo công nợ", maintenance: "Bảo dưỡng sửa chữa", "maintenance-report": "Báo cáo bảo dưỡng sửa chữa", inventory: "Tồn kho", stockin: "Nhập kho", stockout: "Xuất kho" };
const pageTemplateCache = new Map();
const pageStylesheetCache = new Map();
let activePageStylesheet = null;
let pageStylesheetRequest = 0;
async function activatePageStylesheet(name, request) {
    let stylesheetPromise = pageStylesheetCache.get(name);
    if (!stylesheetPromise) {
        stylesheetPromise = new Promise((resolve, reject) => {
            const link = document.createElement("link");
            link.rel = "stylesheet";
            link.href = `./pages/${name}/style.css`;
            link.dataset.pageStylesheet = name;
            link.media = "not all";
            link.onload = () => resolve(link);
            link.onerror = () => {
                pageStylesheetCache.delete(name);
                link.remove();
                reject(new Error(`Không thể tải stylesheet ${name}.css`));
            };
            document.head.append(link);
        });
        pageStylesheetCache.set(name, stylesheetPromise);
    }

    const link = await stylesheetPromise;
    if (request !== pageStylesheetRequest) return;
    if (activePageStylesheet && activePageStylesheet !== link) activePageStylesheet.media = "not all";
    link.media = "all";
    activePageStylesheet = link;
}
async function loadPageTemplate(name, { activateStylesheet = true } = {}) {
    if (!pageTemplateCache.has(name)) {
        const response = await fetch(`./pages/${name}/index.html`);
        if (!response.ok) throw new Error(`Kh\u00f4ng th\u1ec3 t\u1ea3i template ${name}: HTTP ${response.status}`);
        pageTemplateCache.set(name, await response.text());
    }
    if (activateStylesheet) {
        const request = ++pageStylesheetRequest;
        await activatePageStylesheet(name, request);
    }
    return pageTemplateCache.get(name);
}
Object.assign(labels, { inventory: "T\u1ed3n kho h\u00e0ng", stockin: "Nh\u1eadp kho h\u00e0ng", stockout: "Xu\u1ea5t kho h\u00e0ng", stockreport: "B\u00e1o c\u00e1o xu\u1ea5t nh\u1eadp kho" });
const drivers = [
    { id: "DR-1001", name: "Nguyễn Minh An", phone: "0901 234 567", vehicle: "51D-128.45", type: "Xe tải", status: "Đang hoạt động", joined: "2024-02-12" },
    { id: "DR-1002", name: "Trần Quốc Bảo", phone: "0902 345 678", vehicle: "51D-236.18", type: "Xe đầu kéo", status: "Đang hoạt động", joined: "2023-11-08" },
    { id: "DR-1003", name: "Lê Hoàng Nam", phone: "0903 456 789", vehicle: "50H-091.27", type: "Xe tải", status: "Tạm nghỉ", joined: "2024-05-20" },
    { id: "DR-1004", name: "Phạm Đức Long", phone: "0904 567 890", vehicle: "51C-456.72", type: "Xe cứu hộ", status: "Đang hoạt động", joined: "2022-09-14" },
    { id: "DR-1005", name: "Võ Thành Đạt", phone: "0905 678 901", vehicle: "50H-773.20", type: "Xe tải", status: "Chờ xác nhận", joined: "2025-01-06" },
    { id: "DR-1006", name: "Đặng Tuấn Kiệt", phone: "0906 789 012", vehicle: "51D-802.11", type: "Xe đầu kéo", status: "Đang hoạt động", joined: "2023-07-19" },
    { id: "DR-1007", name: "Bùi Anh Khoa", phone: "0907 890 123", vehicle: "51C-620.33", type: "Xe tải", status: "Tạm nghỉ", joined: "2024-10-03" },
    { id: "DR-1008", name: "Đỗ Nhật Huy", phone: "0908 901 234", vehicle: "50H-551.06", type: "Xe cứu hộ", status: "Đang hoạt động", joined: "2022-12-22" },
    { id: "DR-1009", name: "Hoàng Gia Phúc", phone: "0909 012 345", vehicle: "51D-918.64", type: "Xe tải", status: "Đang hoạt động", joined: "2025-03-11" },
    { id: "DR-1010", name: "Ngô Thanh Tùng", phone: "0910 123 456", vehicle: "51C-307.59", type: "Xe đầu kéo", status: "Chờ xác nhận", joined: "2024-08-17" },
    { id: "DR-1011", name: "Hồ Quang Vinh", phone: "0911 234 567", vehicle: "50H-190.88", type: "Xe tải", status: "Đang hoạt động", joined: "2023-04-28" },
    { id: "DR-1012", name: "Dương Thành Công", phone: "0912 345 678", vehicle: "51D-663.21", type: "Xe cứu hộ", status: "Tạm nghỉ", joined: "2024-01-30" }
    ,...Array.from({ length: 36 }, (_, index) => {
        const names = ["Nguyễn Văn Hùng", "Trần Minh Đức", "Lê Quốc Thịnh", "Phạm Thành Đạt", "Võ Hoàng Phúc", "Đặng Minh Tâm", "Bùi Quốc Khánh", "Đỗ Thanh Bình", "Hồ Anh Tuấn", "Dương Gia Bảo", "Mai Văn Phát", "Cao Nhật Trường"];
        const types = ["Xe tải", "Xe đầu kéo", "Xe cứu hộ"];
        const type = types[index % types.length];
        const status = index % 7 === 0 ? "Tạm nghỉ" : index % 11 === 0 ? "Chờ xác nhận" : "Đang hoạt động";
        const prefix = type === "Xe cứu hộ" ? "51C" : type === "Xe đầu kéo" ? "51D" : "50H";
        return {
            id: `DR-${String(1013 + index).padStart(4, "0")}`,
            name: `${names[index % names.length]}${index >= names.length ? ` ${Math.floor(index / names.length) + 1}` : ""}`,
            phone: `09${String(13000000 + index * 7919).slice(0, 2)} ${String(13000000 + index * 7919).slice(2, 5)} ${String(13000000 + index * 7919).slice(5, 8)}`,
            vehicle: `${prefix}-${String(210 + index * 17).padStart(3, "0")}.${String(31 + index * 13).slice(-2)}`,
            type,
            status,
            joined: `202${index % 5}-${String(index % 12 + 1).padStart(2, "0")}-${String(index % 27 + 1).padStart(2, "0")}`
        };
    })
];
const orders = [
    { id: "DH-26081", customer: "Công ty Minh Phát", route: "TP.HCM → Bình Dương", driver: "Nguyễn Minh An", date: "2026-12-13", amount: 4850000, status: "Đang thực hiện" },
    { id: "DH-26080", customer: "Nội thất An Khang", route: "Đồng Nai → TP.HCM", driver: "Trần Quốc Bảo", date: "2026-12-13", amount: 3200000, status: "Hoàn thành" },
    { id: "DH-26079", customer: "Công ty Đại Nam", route: "Long An → Tây Ninh", driver: "Phạm Đức Long", date: "2026-12-12", amount: 5700000, status: "Chờ điều phối" },
    { id: "DH-26078", customer: "Kho vận Phú Hưng", route: "TP.HCM → Cần Thơ", driver: "Đặng Tuấn Kiệt", date: "2026-12-12", amount: 6900000, status: "Đang thực hiện" },
    { id: "DH-26077", customer: "Công ty Minh Phát", route: "Bình Dương → Đồng Nai", driver: "Võ Thành Đạt", date: "2026-12-11", amount: 2750000, status: "Đã hủy" },
    { id: "DH-26076", customer: "Thương mại Thành Công", route: "TP.HCM → Vũng Tàu", driver: "Đỗ Nhật Huy", date: "2026-12-10", amount: 4100000, status: "Hoàn thành" },
    { id: "DH-26075", customer: "Kho vận Phú Hưng", route: "Tây Ninh → TP.HCM", driver: "Bùi Anh Khoa", date: "2026-12-10", amount: 3600000, status: "Chờ điều phối" },
    { id: "DH-26074", customer: "Công ty Đại Nam", route: "Cần Thơ → TP.HCM", driver: "Hoàng Gia Phúc", date: "2026-12-09", amount: 7200000, status: "Hoàn thành" },
    { id: "DH-26073", customer: "Nội thất An Khang", route: "TP.HCM → Long An", driver: "Ngô Thanh Tùng", date: "2026-12-09", amount: 2950000, status: "Đang thực hiện" },
    { id: "DH-26072", customer: "Thương mại Thành Công", route: "Đồng Nai → Bình Dương", driver: "Hồ Quang Vinh", date: "2026-12-08", amount: 3300000, status: "Hoàn thành" },
    { id: "DH-26071", customer: "Công ty Minh Phát", route: "TP.HCM → Tây Ninh", driver: "Dương Thành Công", date: "2026-12-08", amount: 5100000, status: "Đã hủy" }
];
const tripMockOrders = [...orders, ...Array.from({ length: 69 }, (_, n) => {
    const base = orders[n % orders.length];
    return { ...base, id: `DH-${String(26070 - n).padStart(5, "0")}`, date: new Date(Date.UTC(2026, 11, 13 - (n % 30))).toISOString().slice(0, 10), amount: base.amount + ((n % 7) * 175000) };
})];
const inventory = [
    { id: "VT-001", name: "Dầu động cơ 15W-40", category: "Dầu nhớt", unit: "Can", quantity: 42, min: 15, warehouse: "Kho A" },
    { id: "VT-002", name: "Lọc dầu động cơ", category: "Phụ tùng", unit: "Cái", quantity: 8, min: 12, warehouse: "Kho A" },
    { id: "VT-003", name: "Lốp xe tải 11R22.5", category: "Lốp xe", unit: "Cái", quantity: 26, min: 8, warehouse: "Kho B" },
    { id: "VT-004", name: "Nước làm mát", category: "Dung dịch", unit: "Can", quantity: 5, min: 10, warehouse: "Kho A" },
    { id: "VT-005", name: "Má phanh xe tải", category: "Phụ tùng", unit: "Bộ", quantity: 17, min: 6, warehouse: "Kho B" },
    { id: "VT-006", name: "Dây curoa", category: "Phụ tùng", unit: "Sợi", quantity: 31, min: 10, warehouse: "Kho A" },
    { id: "VT-007", name: "Ắc quy 12V", category: "Điện", unit: "Bình", quantity: 4, min: 6, warehouse: "Kho B" },
    { id: "VT-008", name: "Mỡ bôi trơn đa dụng", category: "Dầu nhớt", unit: "Kg", quantity: 22, min: 10, warehouse: "Kho A" }
];
let state = { page: "dashboard", search: "", status: "all", from: "", to: "", tripOrderCode: "all", tripStart: "", tripEnd: "", tripPageIndex: 0, sortKey: "id", sortDir: "desc", pageIndex: 0, pageSize: 5, collapsed: new Set(), mobile: false, onlineWizardStep: 0, onlineSelectedDrivers: [], onlineSelectedVehicle: "", onlineShowCar: false, subOrderCode: "Toàn Bộ", subOrderFrom: "", subOrderTo: "", subOrders: [], subOrderFormOpen: false };
const initialPage = new URLSearchParams(window.location.search).get('page'); if (initialPage && labels[initialPage]) state.page = initialPage;
const $ = s => {
    if (typeof s === "string" && s.startsWith("#")) {
        const elementById = document.getElementById(s.slice(1));
        if (elementById) return elementById;
    }
    return document.querySelector(s);
};
const money = n => new Intl.NumberFormat("vi-VN").format(n) + " ₫";
function toast(message) { const old = $(".toast"); if (old) old.remove(); const el = document.createElement("div"); el.className = "toast"; el.textContent = message; document.body.append(el); setTimeout(() => el.remove(), 2300) }
function renderNav() {
    $("#sideNav").innerHTML = navGroups.map(g => { const collapsed = state.collapsed.has(g.id); return `<section class="nav-group ${collapsed ? "collapsed" : ""}" data-group="${g.id}"><button class="nav-group-toggle" aria-expanded="${!collapsed}"><span>${g.title}</span><span class="arrow">⌄</span></button><div class="nav-items">${g.items.map(([id, name, icon]) => `<button class="nav-link ${state.page === id ? "active" : ""}" id="nav-${id}" data-page="${id}"><span class="nav-icon">${icon}</span>${name}</button>`).join("")}</div></section>` }).join("");
    $("#sideNav").querySelectorAll(".nav-group-toggle").forEach(b => b.addEventListener("click", () => { const id = b.closest(".nav-group").dataset.group; state.collapsed.has(id) ? state.collapsed.delete(id) : state.collapsed.add(id); renderNav() }));
    $("#sideNav").querySelectorAll("[data-page]").forEach(b => b.addEventListener("click", () => navigate(b.dataset.page)));
}
function navigate(page) { state.page = page; state.search = ""; state.status = "all"; state.from = ""; state.to = ""; state.sortKey = "id"; state.sortDir = "desc"; state.pageIndex = 0; renderNav(); renderPage(); closeMobile() }
function heading(title, sub, actions = "") { return `<div class="page-heading"><div><h1>${title}</h1><p>${sub}</p></div><div class="heading-actions">${actions}</div></div>` }
async function dashboard() {
    const months = Array.from({ length: 12 }, (_, i) => ({ m: String(i + 1), a: [5200, 3100, 4200, 3900, 3400, 3900, 4700, 3600, 4000, 5200, 6100, 2800][i], b: [6100, 5800, 6400, 6500, 6000, 6200, 6600, 6100, 6400, 7000, 6800, 3000][i], c: [5900, 6100, 6000, 5000, 4700, 4200, 3900, 3600, 3300, 6500, 250, 0][i] }));
    const count = Number(state.chartRange || 12), shown = months.slice(-count);
    const x = i => 56 + i * (1128 / Math.max(1, shown.length - 1));
    const y = value => 360 - Math.max(0, Math.min(6000, value)) / 6000 * 330;
    const path = key => {
        const points = shown.map((d, i) => ({ x: x(i), y: y(d[key]) }));
        return points.map((point, i) => {
            if (i === 0) return `M${point.x.toFixed(1)},${point.y.toFixed(1)}`;
            const previous = points[i - 1], dx = (point.x - previous.x) / 3;
            return `C${(previous.x + dx).toFixed(1)},${previous.y.toFixed(1)} ${(point.x - dx).toFixed(1)},${point.y.toFixed(1)} ${point.x.toFixed(1)},${point.y.toFixed(1)}`;
        }).join(" ");
    };
    const grid = [0, 3000, 6000].map(value => `<g><line x1="56" y1="${y(value)}" x2="1184" y2="${y(value)}" stroke="#e3eaf1" stroke-width="1"/><text x="46" y="${y(value) + 4}" text-anchor="end" fill="#8793a3" font-size="12">${value === 0 ? "0m" : value + "m"}</text></g>`).join("");
    const labels = shown.map((d, i) => `<text x="${x(i)}" y="392" text-anchor="middle" fill="#778496" font-size="12">${d.m}</text>`).join("");
    const dots = key => shown.map((d, i) => `<circle cx="${x(i)}" cy="${y(d[key])}" r="3" fill="#fff" stroke="${key === "a" ? "#45a9df" : key === "b" ? "#f27d79" : "#31b96b"}" stroke-width="2"/>`).join("");
    const paths = `<path d="${path("a")}" fill="none" stroke="#45a9df" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="${path("b")}" fill="none" stroke="#f27d79" stroke-width="2" stroke-dasharray="7 5" stroke-linecap="round" stroke-linejoin="round"/><path d="${path("c")}" fill="none" stroke="#31b96b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
    const rangeSelect = `<select class="filter-control" id="chartRange"><option value="6" ${count === 6 ? "selected" : ""}>6 tháng gần nhất</option><option value="12" ${count === 12 ? "selected" : ""}>12 tháng gần nhất</option></select>`;
    const template = await loadPageTemplate("overview/dashboard");
    const page = template.replace("{{rangeSelect}}", rangeSelect).replace("{{grid}}", grid).replace("{{paths}}", paths).replace("{{dots}}", dots("a") + dots("b") + dots("c")).replace("{{labels}}", labels);
    return heading("Tổng quan", "Theo dõi nhanh hoạt động vận tải và vận hành hệ thống.") + page;
}
function statusClass(s) { return s === "Hoàn thành" || s === "Đang hoạt động" ? "done" : s === "Đang thực hiện" ? "progress" : s === "Đã hủy" ? "cancel" : "wait" }
async function tablePage({ title, subtitle, rows, columns, statusOptions = [], filters = false, searchPlaceholder = "Tìm kiếm..." }) {
    const action = title === "Danh sách lái xe" ? "<button class='btn' id='addDemo'>＋ Thêm mới</button>" : title === "Danh sách tồn kho" ? "<button class='btn' id='stockDemo'>⇅ Thao tác kho</button>" : "";
    const filterBar = filters ? `<div class="filter-bar"><div class="filter-field"><label>Từ ngày</label><input type="date" id="filterFrom" value="${state.from}"></div><div class="filter-field"><label>Đến ngày</label><input type="date" id="filterTo" value="${state.to}"></div><div class="filter-field"><label>Trạng thái</label><select id="filterStatus"><option value="all">Tất cả trạng thái</option>${statusOptions.map(status => `<option ${state.status === status ? "selected" : ""}>${status}</option>`).join("")}</select></div><button class="btn primary" id="applyFilters">Lọc dữ liệu</button><button class="btn" id="clearFilters">Đặt lại</button></div>` : "";
    const quickStatus = statusOptions.length && !filters ? `<select class="filter-control" id="quickStatus"><option value="all">Tất cả trạng thái</option>${statusOptions.map(status => `<option value="${status}" ${state.status === status ? "selected" : ""}>${status}</option>`).join("")}</select>` : "";
    const columnHeaders = columns.map(column => `<th><button data-sort="${column.key}">${column.label}<span>${state.sortKey === column.key ? (state.sortDir === "asc" ? "↑" : "↓") : "↕"}</span></button></th>`).join("") + "<th>Thao tác</th>";
    const template = await loadPageTemplate("catalog/table-page");
    const page = template.replace("{{filterBar}}", filterBar).replace("{{title}}", title).replace("{{searchPlaceholder}}", searchPlaceholder)
        .replace("{{searchValue}}", escapeHtml(state.search)).replace("{{quickStatus}}", quickStatus).replace("{{columns}}", columnHeaders)
        .replace("{{size5}}", state.pageSize === 5 ? "selected" : "").replace("{{size10}}", state.pageSize === 10 ? "selected" : "").replace("{{size20}}", state.pageSize === 20 ? "selected" : "");
    return heading(title, subtitle, action) + page;
}
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])) }
function renderTable(rows, columns) {
    let filtered = rows.filter(r => Object.values(r).join(" ").toLocaleLowerCase("vi").includes(state.search.toLocaleLowerCase("vi"))); if (state.status !== "all") filtered = filtered.filter(r => r.status === state.status); if (state.from) filtered = filtered.filter(r => !r.date || r.date >= state.from); if (state.to) filtered = filtered.filter(r => !r.date || r.date <= state.to); filtered.sort((a, b) => { const x = a[state.sortKey], y = b[state.sortKey]; const cmp = typeof x === "number" ? x - y : String(x ?? "").localeCompare(String(y ?? ""), "vi", { numeric: true }); return state.sortDir === "asc" ? cmp : -cmp });
    const total = filtered.length, pages = Math.max(1, Math.ceil(total / state.pageSize)); state.pageIndex = Math.min(state.pageIndex, pages - 1); const start = total ? state.pageIndex * state.pageSize : 0; const slice = filtered.slice(start, start + state.pageSize);
    $("#resultCount").textContent = `${total} kết quả`; $("#appliedChips").innerHTML = [state.search ? `Từ khóa: ${escapeHtml(state.search)}` : "", state.status !== "all" ? `Trạng thái: ${escapeHtml(state.status)}` : "", state.from ? `Từ: ${state.from}` : "", state.to ? `Đến: ${state.to}` : ""].filter(Boolean).map(x => `<span class="chip">${x}</span>`).join("");
    $("#tableBody").innerHTML = slice.length ? slice.map(row => `<tr>${columns.map(c => { let v = row[c.key]; if (c.key === "status") return `<td><span class="status ${statusClass(v)}">${escapeHtml(v)}</span></td>`; if (c.key === "amount") v = money(v); if (c.key === "quantity") v = `${v} ${row.unit}`; return `<td>${c.key === "id" || c.key === "name" ? `<span class="primary-cell">${escapeHtml(v)}</span>` : escapeHtml(v ?? "—")}</td>` }).join("")}<td><button class="row-action" aria-label="Xem chi tiết" title="Xem chi tiết">⋯</button></td></tr>`).join("") : `<tr><td colspan="${columns.length + 1}"><div class="empty-state"><div class="empty-icon">⌕</div><b>${state.search || state.status !== "all" || state.from || state.to ? "Không tìm thấy kết quả phù hợp" : "Chưa có dữ liệu"}</b><p>${state.search || state.status !== "all" || state.from || state.to ? "Thử thay đổi từ khóa hoặc xóa bớt bộ lọc." : "Dữ liệu sẽ xuất hiện tại đây khi có bản ghi."}</p></div></td></tr>`;
    $("#pageSummary").textContent = total ? `${start + 1}–${Math.min(start + state.pageSize, total)} / ${total}` : "0–0 / 0"; $("#pageNumbers").textContent = `Trang ${state.pageIndex + 1}/${pages}`;
    ["firstPage", "prevPage"].forEach(id => $("#" + id).disabled = state.pageIndex === 0);["nextPage", "lastPage"].forEach(id => $("#" + id).disabled = state.pageIndex >= pages - 1);
}
function wireTable(rows, columns) {
    const refresh = () => renderTable(rows, columns); $("#tableTìm kiếm").addEventListener("input", e => { state.search = e.target.value; state.pageIndex = 0; refresh() }); $("#clearTìm kiếm").addEventListener("click", () => { state.search = ""; $("#tableTìm kiếm").value = ""; state.pageIndex = 0; refresh(); $("#tableTìm kiếm").focus() }); const quick = $("#quickStatus"); if (quick) quick.addEventListener("change", e => { state.status = e.target.value; state.pageIndex = 0; refresh() });
    document.querySelectorAll("[data-sort]").forEach(b => b.addEventListener("click", () => { const k = b.dataset.sort; state.sortDir = state.sortKey === k && state.sortDir === "asc" ? "desc" : "asc"; state.sortKey = k; document.querySelectorAll("[data-sort] span").forEach(s => s.textContent = "↕"); b.querySelector("span").textContent = state.sortDir === "asc" ? "↑" : "↓"; refresh() }));
    $("#pageSize").addEventListener("change", e => { state.pageSize = Number(e.target.value); state.pageIndex = 0; refresh() }); $("#firstPage").onclick = () => { state.pageIndex = 0; refresh() }; $("#prevPage").onclick = () => { state.pageIndex = Math.max(0, state.pageIndex - 1); refresh() }; $("#nextPage").onclick = () => { state.pageIndex++; refresh() }; $("#lastPage").onclick = () => { const filtered = rows.filter(r => Object.values(r).join(" ").toLocaleLowerCase("vi").includes(state.search.toLocaleLowerCase("vi")) && (state.status === "all" || r.status === state.status) && (!state.from || !r.date || r.date >= state.from) && (!state.to || !r.date || r.date <= state.to)); state.pageIndex = Math.max(0, Math.ceil(filtered.length / state.pageSize) - 1); refresh() };
    const apply = $("#applyFilters"); if (apply) apply.onclick = () => { state.from = $("#filterFrom").value; state.to = $("#filterTo").value; state.status = $("#filterStatus").value; state.pageIndex = 0; $("#resultCount").textContent = "Đang lọc..."; $("#tableBody").innerHTML = `<tr><td colspan="${columns.length + 1}"><div class="empty-state"><div class="empty-icon">◌</div><b>Đang tải dữ liệu...</b><p>Đang áp dụng bộ lọc trên dữ liệu demo.</p></div></td></tr>`; setTimeout(() => { refresh(); toast("Đã áp dụng bộ lọc trên dữ liệu demo") }, 220) }; const clear = $("#clearFilters"); if (clear) clear.onclick = () => { state.from = ""; state.to = ""; state.status = "all"; $("#filterFrom").value = ""; $("#filterTo").value = ""; $("#filterStatus").value = "all"; state.pageIndex = 0; refresh(); toast("Đã xóa bộ lọc") };
    document.querySelectorAll(".row-action").forEach(b => b.onclick = () => toast("Chi tiết bản ghi — chức năng minh họa")); const add = $("#addDemo"); if (add) add.onclick = () => toast("Thêm mới được vô hiệu hóa trong prototype chỉ đọc"); const stock = $("#stockDemo"); if (stock) stock.onclick = () => toast("Thao tác kho không kết nối dữ liệu thật"); refresh();
}
const mdmData = {
  "mdm-drivers": [{id:"LX-001",name:"Nguyễn Minh An",phone:"0901 234 567",plate:"51D-128.45",title:"Lái xe",relative:"Nguyễn Thị Mai",relativePhone:"0908 111 222"},{id:"LX-002",name:"Trần Quốc Bảo",phone:"0902 345 678",plate:"51D-236.18",title:"Lái xe",relative:"Trần Văn Nam",relativePhone:"0908 222 333"}],
  vehicles: [{id:"XE-001",kind:"Xe đầu kéo",name:"Howo A7",plate:"51D-128.45",tractor:"DT-001"},{id:"XE-002",kind:"Xe tải",name:"Hyundai HD",plate:"50H-091.27",tractor:"DT-002"}],
  "mdm-retail": [{id:"KL-001",company:"Cửa hàng Minh Tâm",address:"Bình Tân, TP.HCM",email:"minhtam@example.test",phone:"0901 111 222",contact:"Nguyễn Minh Tâm",tax:"0310000001"},{id:"KL-002",company:"Nội thất An Khang",address:"Thủ Đức, TP.HCM",email:"ankhang@example.test",phone:"0902 222 333",contact:"Trần An Khang",tax:"0310000002"}],
  "mdm-routes": [{id:"CD-001",route:"TP.HCM – Bình Dương",toll:120000,law:50000,meal:100000,salary:350000,insurance:80000,fuel:650000},{id:"CD-002",route:"TP.HCM – Đồng Nai",toll:90000,law:40000,meal:100000,salary:320000,insurance:75000,fuel:520000}],
  customers: [{id:"KH-001",customer:"Công ty Minh Phát",tax:"0311111111",lists:"Xe tải 5T, Xe đầu kéo"},{id:"KH-002",customer:"Công ty Đại Nam",tax:"0312222222",lists:"Xe tải 8T"}],
  "mdm-subcontractors": [{id:"TP-001",company:"Vận tải Thành Công",address:"Long An",email:"contact@thanhcong.example.test",phone:"0903 111 222",website:"thanhcong.example.test",contact:"Lê Thành Công",contactPhone:"0903 333 444",contactEmail:"cong@example.test"}],
  "mdm-quotes": []
};
const mdmConfig = {
 "mdm-drivers": {title:"Lái xe",desc:"Thông tin lái xe và liên hệ khẩn cấp.",cols:[["id","ID"],["name","Họ và tên"],["phone","Số điện thoại"],["plate","Biển số xe"],["title","Chức danh"],["relative","Tên người thân"],["relativePhone","SĐT người thân"]],fields:[["name","Họ và tên","text",1],["phone","Số điện thoại","tel",1],["identity","Số CMT","text",1],["license","Giấy phép lái xe","text",1],["title","Chức danh","text",1],["relative","Tên người thân","text",1],["relativePhone","SĐT người thân","tel",1],["plate","Biển số xe","text"]]},
 vehicles:{title:"Phương tiện",desc:"Danh mục phương tiện và hồ sơ giấy tờ.",cols:[["id","ID"],["kind","Loại phương tiện"],["name","Tên phương tiện"],["plate","Biển số xe"],["tractor","Mã đầu kéo"]],fields:[["kind","Loại phương tiện","text",1],["name","Hãng xe / Nhãn hiệu","text",1],["plate","Biển số xe","text",1],["trailer","Mã Rơ-moóc","text",1],["liters","Số lít quy định","number",1],["power","Công suất đầu kéo","number",1],["docName","Tên giấy tờ","text",1],["issue","Ngày cấp","date",1],["expiry","Ngày hết hạn","date",1],["specialIssue","GPLH đặc biệt – Ngày cấp","date"],["specialExpiry","GPLH đặc biệt – Ngày hết hạn","date"],["inspectionIssue","Đăng kiểm – Ngày cấp","date"],["inspectionExpiry","Đăng kiểm – Ngày hết hạn","date"]]},
 "mdm-retail":{title:"Khách lẻ thường xuyên",desc:"Danh bạ công ty, địa chỉ và người liên hệ.",cols:[["id","ID"],["company","Tên công ty"],["address","Địa chỉ"],["email","Email"],["phone","Số điện thoại"],["contact","Tên người liên hệ"]],fields:[["company","Tên Công Ty","text",1],["address","Địa Chỉ","text",1],["phone","Số ĐT","tel",1],["email","Email","email",1],["contact","Tên người liên hệ","text",1],["tax","MST","text",1]]},
 "mdm-routes":{title:"Cung đường & chi phí",desc:"Các trường chi phí theo cung đường; không tự tính tổng.",cols:[["id","ID"],["toll","Tiền vé"],["route","Cung đường"],["law","Tiền luật"],["meal","Tiền ăn"],["salary","Tiền lương"],["insurance","Tiền bảo hiểm"],["fuel","Tiền dầu"]],fields:[["route","Cung Đường","text",1],["toll","Tiền Vé","number",1],["law","Tiền Luật","number",1],["meal","Tiền Ăn","number",1],["salary","Tiền Lương","number",1],["insurance","Tiền Bảo Hiểm","number",1],["fuel","Tiền Dầu","number",1]]},
 customers:{title:"Khách hàng & model xe",desc:"Khách hàng, MST và danh sách model xe.",cols:[["id","ID"],["customer","Tên khách hàng"],["tax","MST"],["lists","Tên List"]],fields:[["customer","Tên Khách Hàng","text",1],["tax","MST","text",1],["lists","Tên List model xe (phân cách dấu phẩy)","text",1]]},
 "mdm-subcontractors":{title:"Thầu phụ",desc:"Thông tin công ty và đầu mối liên hệ.",cols:[["id","ID"],["company","Tên công ty"],["address","Địa chỉ"],["email","Email"],["phone","Số điện thoại"],["website","Website"],["contact","Tên người liên hệ"],["contactPhone","SĐT người liên hệ"],["contactEmail","Email người liên hệ"]],fields:[["company","Tên công ty","text",1],["address","Địa chỉ","text",1],["email","Email","email",1],["phone","Số điện thoại","tel",1],["website","Website","text"],["contact","Tên người liên hệ","text",1],["contactPhone","SĐT người liên hệ","tel",1],["contactEmail","Email người liên hệ","email"]]}
};
function mdmSafe(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
async function renderMdmPage(page){
 const cfg=mdmConfig[page],rows=mdmData[page],isQuote=page==="mdm-quotes";
 const cols=isQuote?[["id","ID"],["customer","Tên Khách Hàng"],["list","Tên List"],["route","Tên Cung Đường / Mã Cung Đường"],["price","Giá Tiền"],["vehicles","Danh Sách Xe"]]:cfg.cols;
 const table=rows.length?`<div class="table-wrap mdm-table-wrap"><table class="data-table"><thead><tr>${cols.map(c=>`<th>${c[1]}</th>`).join("")}<th>Thao tác</th></tr></thead><tbody id="mdmRows">${rows.map((r,i)=>`<tr>${cols.map(c=>`<td>${mdmSafe(r[c[0]])}</td>`).join("")}<td><button class="row-action" data-mdm-delete="${i}">Xóa</button></td></tr>`).join("")}</tbody></table></div>`:`<div class="mdm-empty"><b>Chưa có báo giá</b><span>Snapshot quan sát tại thời điểm khảo sát là 0 dòng; demo không suy rộng thành trạng thái production.</span></div>`;
 const fields=cfg?.fields||[];
 const basicFields=fields.filter(f=>!(page==="vehicles"&&["docName","issue","expiry"].includes(f[0]))&&!(page==="customers"&&f[0]==="lists"));
 const inputFields=basicFields.map(f=>page==="mdm-drivers"&&f[0]==="plate"?`<label class="field"><span>${f[1]}</span><select name="plate"><option value="">Chọn biển số xe</option>${mdmData.vehicles.map(v=>`<option value="${mdmSafe(v.plate)}">${mdmSafe(v.plate)}</option>`).join("")}</select></label>`:`<label class="field"><span>${f[1]}${f[3]?" *":""}</span><input name="${f[0]}" type="${f[2]}" ${f[3]?"required":""} ${f[2]==="number"?'min="0" step="any"':""}></label>`).join("");
 const repeater=page==="vehicles"?`<div class="mdm-subsection mdm-repeater"><h3>Danh sách giấy tờ</h3><div id="vehicleDocs"><div class="mdm-repeat-row"><input name="docName[]" placeholder="Tên List / giấy tờ" required><input name="docIssue[]" type="date" aria-label="Ngày cấp" required><input name="docExpiry[]" type="date" aria-label="Ngày hết hạn" required><button type="button" class="btn btn-ghost" data-remove-repeat disabled>−</button></div></div><button type="button" class="btn" id="addVehicleDoc">+ Thêm giấy tờ</button><p class="muted">Nhóm giấy phép lưu hành đặc biệt và đăng kiểm có trường ngày cấp/hết hạn riêng ở phía trên.</p></div>`:page==="customers"?`<div class="mdm-subsection mdm-repeater"><h3>Thông tin List Model Xe</h3><div id="customerLists"><div class="mdm-repeat-row"><input name="modelList[]" placeholder="Tên List" required><button type="button" class="btn btn-ghost" data-remove-repeat disabled>−</button></div></div><button type="button" class="btn" id="addCustomerList">+ Thêm List</button></div>`:"";
 const form=`<form id="mdmForm" class="mdm-form"><div class="mdm-form-grid">${inputFields}</div>${repeater}<div class="mdm-form-actions"><button class="btn btn-primary" type="submit">Thêm vào demo</button><button class="btn btn-ghost" type="reset">Xóa nội dung</button></div></form>`;
 let extra="";
 if(page==="vehicles")extra=`<div class="mdm-subsection"><h3>Hồ sơ giấy tờ phương tiện</h3><p>Danh sách giấy tờ theo tên và ngày cấp/hết hạn; có nhóm giấy phép lưu hành đặc biệt và đăng kiểm.</p></div>`;
 if(page==="customers")extra=`<div class="mdm-subsection"><h3>Thông tin list model xe</h3><p>Có thể nhập nhiều tên list trong demo. Quan hệ dữ liệu thực tế chưa được xác minh.</p></div>`;
 if(isQuote)extra=`<div class="mdm-subsection"><h3>1. Upload báo giá</h3><div class="mdm-upload"><input id="quoteFile" type="file" accept=".xlsx,.xls,.csv,.pdf"><button type="button" class="btn" id="quoteUpload">Upload</button><span id="quoteFileName">Chưa chọn tệp</span></div><p class="muted">Chỉ chọn tệp ở frontend, không upload máy chủ.</p></div><div class="mdm-subsection"><h3>2. Chọn khách hàng / list model xe</h3><input class="mdm-search" id="quoteTìm kiếm" placeholder="Tìm khách hàng"><div class="mdm-pick-list">${mdmData.customers.map((r,i)=>`<label class="mdm-pick-row"><input type="checkbox" name="quoteCustomer" value="${i}"><span><b>${mdmSafe(r.customer)}</b><small>${mdmSafe(r.lists)}</small></span></label>`).join("")}</div></div><div class="mdm-subsection"><h3>3. Giá và cung đường</h3><form id="quoteForm" class="mdm-form"><div class="mdm-form-grid"><label class="field"><span>Giá Tiền *</span><input name="price" type="number" min="0" required></label><label class="field"><span>Mã Cung Đường *</span><input name="route" required></label></div><div class="mdm-form-actions"><button class="btn btn-primary">Tạo báo giá demo</button><button class="btn" type="button" id="quoteExport">Export báo giá</button></div></form><p class="muted">Không suy diễn công thức giá hoặc quan hệ nghiệp vụ chưa được xác minh.</p></div>`;
 const modalContent=isQuote?extra:`${extra}${form}`;
 const template=await loadPageTemplate("catalog/mdm-page");
 const pageHtml=template.replace("{{rowCount}}",String(rows.length)).replace("{{table}}",table).replace("{{modalTitle}}",`${isQuote?"Lập báo giá":"Thêm thông tin"} · ${isQuote?"Báo giá":cfg.title}`).replace("{{modalContent}}",modalContent);
 $("#content").innerHTML=heading(isQuote?"Báo giá":cfg.title,isQuote?"Chọn khách hàng/list model, cung đường và giá theo cấu trúc màn hình đã khảo sát.":cfg.desc,`<span class="demo-pill"><i></i> DỮ LIỆU MẪU</span><button class="btn btn-primary" id="openMdmModal" type="button">${isQuote?"+ Tạo báo giá":"+ Thêm thông tin"}</button>`)+pageHtml; const modal=$("#mdmModal");const openModal=()=>{modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");document.body.classList.add("mdm-modal-open");const first=modal.querySelector("input:not([type=file]),select,button");if(first)first.focus();};const closeModal=()=>{modal.classList.remove("is-open");modal.setAttribute("aria-hidden","true");document.body.classList.remove("mdm-modal-open");};
 $("#openMdmModal").onclick=openModal;$("#closeMdmModal").onclick=closeModal;modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});document.onkeydown=e=>{if(e.key==="Escape"&&modal.classList.contains("is-open"))closeModal();};
 const search=$("#mdmTìm kiếm");if(search)search.oninput=()=>{const q=search.value.toLocaleLowerCase("vi");document.querySelectorAll("#mdmRows tr").forEach(tr=>tr.hidden=!tr.textContent.toLocaleLowerCase("vi").includes(q));};
 document.querySelectorAll("[data-mdm-delete]").forEach(b=>b.onclick=()=>{rows.splice(Number(b.dataset.mdmXóa),1);renderMdmPage(page);toast("Đã xóa bản ghi mock");});
 const wireRepeatRemovers=root=>root.querySelectorAll("[data-remove-repeat]").forEach(b=>{if(b.dataset.removeBound)return;b.dataset.removeBound="1";b.onclick=()=>{const group=b.parentElement.parentElement;b.parentElement.remove();group.querySelectorAll("[data-remove-repeat]").forEach(x=>x.disabled=group.children.length===1);};});
 const addRepeater=(containerId,html)=>{const root=$("#"+containerId);root.insertAdjacentHTML("beforeend",html);root.querySelectorAll("[data-remove-repeat]").forEach(b=>b.disabled=root.children.length===1);wireRepeatRemovers(root);};
 if($("#addVehicleDoc"))$("#addVehicleDoc").onclick=()=>addRepeater("vehicleDocs",`<div class="mdm-repeat-row"><input name="docName[]" placeholder="Tên List / giấy tờ" required><input name="docIssue[]" type="date" aria-label="Ngày cấp" required><input name="docExpiry[]" type="date" aria-label="Ngày hết hạn" required><button type="button" class="btn btn-ghost" data-remove-repeat>−</button></div>`);
 if($("#addCustomerList"))$("#addCustomerList").onclick=()=>addRepeater("customerLists",`<div class="mdm-repeat-row"><input name="modelList[]" placeholder="Tên List" required><button type="button" class="btn btn-ghost" data-remove-repeat>−</button></div>`);
 document.querySelectorAll(".mdm-repeater").forEach(wireRepeatRemovers);
 const f=$("#mdmForm");if(f)f.onsubmit=e=>{e.preventDefault();const fd=new FormData(f),r={};for(const [k,v] of fd.entries()){if(k.endsWith("[]")){const key=k.slice(0,-2);r[key]=(r[key]||[]).concat(v);}else r[k]=v;}if(page==="customers")r.lists=(r.modelList||[]).join(", ");if(page==="vehicles")r.paperwork=(r.docName||[]).map((name,i)=>({name,issue:r.docIssue[i],expiry:r.docExpiry[i]}));r.id=`DEMO-${String(Date.now()).slice(-6)}`;rows.unshift(r);renderMdmPage(page);toast("Đã thêm bản ghi mock");};
 if(isQuote){const file=$("#quoteFile");$("#quoteUpload").onclick=()=>{$("#quoteFileName").textContent=file.files[0]?.name||"Chưa chọn tệp";toast("Không upload tệp lên máy chủ trong demo");};$("#quoteTìm kiếm").oninput=e=>{const q=e.target.value.toLocaleLowerCase("vi");document.querySelectorAll(".mdm-pick-row").forEach(r=>r.hidden=!r.textContent.toLocaleLowerCase("vi").includes(q));};$("#quoteForm").onsubmit=e=>{e.preventDefault();const selected=[...document.querySelectorAll('[name="quoteCustomer"]:checked')];if(!selected.length){toast("Hãy chọn khách hàng/list model");return;}const v=Object.fromEntries(new FormData(e.currentTarget).entries());rows.push({id:`BG-${String(Date.now()).slice(-6)}`,customer:selected.map(x=>mdmData.customers[+x.value].customer).join(", "),list:"Theo lựa chọn",route:v.route,price:v.price,vehicles:"Theo danh sách model"});renderMdmPage(page);toast("Đã tạo báo giá mock");};$("#quoteExport").onclick=()=>{const csv=["ID,Khách hàng,List,Cung đường,Giá tiền",...rows.map(r=>[r.id,r.customer,r.list,r.route,r.price].join(","))].join("\n"),a=document.createElement("a"),u=URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}));a.href=u;a.download="bao-gia-demo.csv";a.click();URL.revokeObjectURL(u);};}
}

const warehouseItems = [
    { code: "VT-001", name: "L\u1ed1p xe t\u1ea3i 11R22.5", unit: "C\u00e1i", min: 8, price: 3200000, vat: 10 },
    { code: "VT-002", name: "D\u1ea7u \u0111\u1ed9ng c\u01a1 15W-40", unit: "Can", min: 10, price: 850000, vat: 10 },
    { code: "VT-003", name: "L\u1ecdc d\u1ea7u \u0111\u1ed9ng c\u01a1", unit: "C\u00e1i", min: 12, price: 185000, vat: 10 },
    { code: "VT-004", name: "D\u00e2y curoa", unit: "S\u1ee3i", min: 8, price: 420000, vat: 10 },
    { code: "VT-005", name: "M\u00e1 phanh xe t\u1ea3i", unit: "B\u1ed9", min: 6, price: 1250000, vat: 10 },
    { code: "VT-006", name: "\u1eaec quy 12V", unit: "B\u00ecnh", min: 5, price: 2150000, vat: 10 },
    { code: "VT-007", name: "B\u00f3ng \u0111\u00e8n pha", unit: "C\u00e1i", min: 10, price: 160000, vat: 8 },
    { code: "VT-008", name: "D\u00e2y t\u0103ng \u0111\u01a1", unit: "B\u1ed9", min: 12, price: 95000, vat: 8 }
];
const stockInRows = [
    { id: "NK-DEMO-001", code: "VT-001", name: "L\u1ed1p xe t\u1ea3i 11R22.5", quantity: 20, supplier: "C\u00f4ng ty L\u1ed1p Vi\u1ec7t", receiver: "Tr\u1ea7n V\u0103n Th\u1eafng", date: "2026-12-03", note: "Nh\u1eadp b\u1ed5 sung", price: 3200000, vat: 10 },
    { id: "NK-DEMO-002", code: "VT-002", name: "D\u1ea7u \u0111\u1ed9ng c\u01a1 15W-40", quantity: 30, supplier: "Ph\u1ee5 t\u00f9ng Minh Ph\u00e1t", receiver: "Nguy\u1ec5n H\u1eefu T\u00e0i", date: "2026-12-04", note: "Nh\u1eadp kho \u0111\u1ecbnh k\u1ef3", price: 850000, vat: 10 },
    { id: "NK-DEMO-003", code: "VT-003", name: "L\u1ecdc d\u1ea7u \u0111\u1ed9ng c\u01a1", quantity: 40, supplier: "Ph\u1ee5 t\u00f9ng Minh Ph\u00e1t", receiver: "Nguy\u1ec5n H\u1eefu T\u00e0i", date: "2026-12-05", note: "V\u1eadt t\u01b0 b\u1ea3o d\u01b0\u1ee1ng", price: 185000, vat: 10 },
    { id: "NK-DEMO-004", code: "VT-004", name: "D\u00e2y curoa", quantity: 15, supplier: "C\u01a1 kh\u00ed H\u00f2a B\u00ecnh", receiver: "Tr\u1ea7n V\u0103n Th\u1eafng", date: "2026-12-06", note: "Nh\u1eadp theo k\u1ebf ho\u1ea1ch", price: 420000, vat: 10 },
    { id: "NK-DEMO-005", code: "VT-005", name: "M\u00e1 phanh xe t\u1ea3i", quantity: 12, supplier: "C\u00f4ng ty C\u01a1 kh\u00ed An Ph\u00fa", receiver: "L\u00ea Quang H\u00f9ng", date: "2026-12-07", note: "B\u1ed9 m\u00e1 phanh", price: 1250000, vat: 10 },
    { id: "NK-DEMO-006", code: "VT-006", name: "\u1eaec quy 12V", quantity: 8, supplier: "\u0110i\u1ec7n \u00f4 t\u00f4 Th\u00e0nh C\u00f4ng", receiver: "L\u00ea Quang H\u00f9ng", date: "2026-12-08", note: "\u1eaec quy thay th\u1ebf", price: 2150000, vat: 10 },
    { id: "NK-DEMO-007", code: "VT-007", name: "B\u00f3ng \u0111\u00e8n pha", quantity: 25, supplier: "Thi\u1ebft b\u1ecb xe Vi\u1ec7t", receiver: "Nguy\u1ec5n H\u1eefu T\u00e0i", date: "2026-12-09", note: "B\u00f3ng \u0111\u00e8n 24V", price: 160000, vat: 8 },
    { id: "NK-DEMO-008", code: "VT-008", name: "D\u00e2y t\u0103ng \u0111\u01a1", quantity: 50, supplier: "V\u1eadt t\u01b0 v\u1eadn t\u1ea3i Mi\u1ec1n Nam", receiver: "Tr\u1ea7n V\u0103n Th\u1eafng", date: "2026-12-10", note: "Nh\u1eadp l\u00f4 d\u00e2y t\u0103ng \u0111\u01a1", price: 95000, vat: 8 }
];
const stockOutRows = [
    { id: "XK-DEMO-001", code: "VT-001", name: "L\u1ed1p xe t\u1ea3i 11R22.5", quantity: 5, handover: "Tr\u1ea7n V\u0103n Th\u1eafng", recipient: "T\u1ed5 b\u1ea3o d\u01b0\u1ee1ng", plate: "51D-128.45", date: "2026-12-05", note: "Thay l\u1ed1p xe" },
    { id: "XK-DEMO-002", code: "VT-002", name: "D\u1ea7u \u0111\u1ed9ng c\u01a1 15W-40", quantity: 8, handover: "Nguy\u1ec5n H\u1eefu T\u00e0i", recipient: "T\u1ed5 b\u1ea3o d\u01b0\u1ee1ng", plate: "51D-236.18", date: "2026-12-06", note: "B\u1ea3o d\u01b0\u1ee1ng \u0111\u1ecbnh k\u1ef3" },
    { id: "XK-DEMO-003", code: "VT-003", name: "L\u1ecdc d\u1ea7u \u0111\u1ed9ng c\u01a1", quantity: 12, handover: "Nguy\u1ec5n H\u1eefu T\u00e0i", recipient: "L\u00ea Quang H\u00f9ng", plate: "50H-091.27", date: "2026-12-07", note: "Thay l\u1ecdc d\u1ea7u" },
    { id: "XK-DEMO-004", code: "VT-004", name: "D\u00e2y curoa", quantity: 4, handover: "Tr\u1ea7n V\u0103n Th\u1eafng", recipient: "T\u1ed5 s\u1eeda ch\u1eefa", plate: "51C-456.72", date: "2026-12-08", note: "Thay d\u00e2y curoa" },
    { id: "XK-DEMO-005", code: "VT-005", name: "M\u00e1 phanh xe t\u1ea3i", quantity: 2, handover: "L\u00ea Quang H\u00f9ng", recipient: "T\u1ed5 s\u1eeda ch\u1eefa", plate: "51D-802.11", date: "2026-12-09", note: "Ki\u1ec3m tra h\u1ec7 th\u1ed1ng phanh" },
    { id: "XK-DEMO-006", code: "VT-006", name: "\u1eaec quy 12V", quantity: 2, handover: "L\u00ea Quang H\u00f9ng", recipient: "T\u1ed5 s\u1eeda ch\u1eefa", plate: "50H-773.20", date: "2026-12-10", note: "Thay \u1eafc quy" },
    { id: "XK-DEMO-007", code: "VT-007", name: "B\u00f3ng \u0111\u00e8n pha", quantity: 6, handover: "Nguy\u1ec5n H\u1eefu T\u00e0i", recipient: "T\u1ed5 \u0111i\u1ec7n", plate: "51C-620.33", date: "2026-12-11", note: "Thay b\u00f3ng \u0111\u00e8n" },
    { id: "XK-DEMO-008", code: "VT-008", name: "D\u00e2y t\u0103ng \u0111\u01a1", quantity: 10, handover: "Tr\u1ea7n V\u0103n Th\u1eafng", recipient: "T\u1ed5 v\u1eadn t\u1ea3i", plate: "74C-042.44", date: "2026-12-12", note: "C\u1ea5p d\u00e2y t\u0103ng \u0111\u01a1" }
];
let selectedStockOutItem = "";
let editingStockInId = "";
const uploadFileRows = [
    { file: "Mau_don_hang_demo.xlsx", batch: "BATCH-DEMO-001" },
    { file: "Danh_sach_don_demo.xlsx", batch: "BATCH-DEMO-002" }
];
const excelImportFiles = [
    { file: "Excel_2020_model_demo.xlsx", batch: "EX20-DEMO-001", created: "2026-12-10", format: "Excel 2020" },
    { file: "Excel_2019_revenue_demo.xlsx", batch: "EX19-DEMO-001", created: "2026-12-11", format: "Excel 2019" }
];

const maintenanceRows = [
    { id:"BD-0001", date:"2026-12-02", tractor:"51D-128.45", plate:"51D-128.45", purpose:"Bảo dưỡng", item:"Lọc dầu động cơ", itemCode:"VT-002", km:125000, content:"Thay lọc dầu và kiểm tra hệ thống phanh", note:"Vật tư minh họa", quantity:1, price:450000, vat:10, total:495000, recall:"2027-03-02", totalKm:5000, supplier:"Nhà cung cấp mẫu A", repairShop:"Gara mẫu 1" },
    { id:"BD-0002", date:"2026-11-18", tractor:"51D-236.18", plate:"51D-236.18", purpose:"Sửa chữa", item:"Dây curoa", itemCode:"VT-014", km:98200, content:"Kiểm tra và thay dây curoa", note:"Vật tư thay thế", quantity:1, price:780000, vat:10, total:858000, recall:"2027-05-18", totalKm:8000, supplier:"Nhà cung cấp mẫu B", repairShop:"Cơ sở sửa chữa mẫu" },
    { id:"BD-0003", date:"2026-10-29", tractor:"50H-091.27", plate:"50H-091.27", purpose:"Thay thế", item:"Bóng đèn pha", itemCode:"VT-021", km:76500, content:"Thay bóng đèn pha bên trái", note:"Vật tư minh họa", quantity:2, price:160000, vat:8, total:345600, recall:"2027-04-29", totalKm:6000, supplier:"Nhà cung cấp mẫu C", repairShop:"Gara mẫu 2" }
];

async function renderExcelImport() {
    const orderColumns = ["id_excel", "id_don_tong", "id_don_hang", "cung_duong", "bien_so_xe", "ma_lenh", "muc_dich_chuyen_di", "ten_khach_hang", "loai_khach_hang", "ngay_du_kien_lay_hang", "tong_doanh_thu", "tong_phu_phi", "tien_lai", "tien_hoa_hong", "tien_vat", "ten_thau_phu", "loai_don"];
    const fileRows = excelImportFiles.map(r => `<tr><td>${mdmSafe(r.file)}</td><td>${mdmSafe(r.batch)}</td><td>${mdmSafe(r.created)}</td></tr>`).join("");
    const template = await loadPageTemplate("input-system/excel-import");
    const orderHeaders = orderColumns.map(column => `<th>${column}</th>`).join("");
    const page = template.replace("{{fileCount}}", String(excelImportFiles.length)).replace("{{fileRows}}", fileRows || '<tr><td colspan="3" class="empty-cell">Chưa có file</td></tr>').replace("{{orderColumns}}", orderHeaders);
    $("#content").innerHTML = heading("Hệ thống nhập liệu", "Tiếp nhận bảng tính theo hai định dạng doanh thu và model xe.", `<span class="demo-pill"><i></i> DEMO · MOCK</span>`) + page;    for (const year of ["2020", "2019"]) {
        const input = $(`#excel${year}File`);
        input.onchange = () => $(`#excel${year}Status`).textContent = input.files[0]?.name || "Chưa chọn tệp.";
        document.querySelector(`[data-excel-upload="${year}"]`).onclick = () => {
            if (!input.files[0]) { toast("Hãy chọn tệp Excel trước"); return; }
            excelImportFiles.unshift({ file: input.files[0].name, batch: `EX${year}-DEMO-${String(excelImportFiles.length + 1).padStart(3,"0")}`, created: new Date().toISOString().slice(0,10), format: `Excel ${year}` });
            renderExcelImport(); toast(`Đã ghi nhận file ${year} trong demo; chưa upload máy chủ`);
        };
    }
    $("#excelFileTìm kiếm").oninput=e=>{const q=e.target.value.toLocaleLowerCase("vi");document.querySelectorAll("#excelFileRows tr").forEach(r=>r.hidden=!r.textContent.toLocaleLowerCase("vi").includes(q));};
    $("#excelOrderTìm kiếm").oninput=e=>{const q=e.target.value.toLocaleLowerCase("vi");document.querySelectorAll("#excelOrderRows tr").forEach(r=>r.hidden=!r.textContent.toLocaleLowerCase("vi").includes(q));};
}

async function renderUploadModule() {
    const orderColumns = ["id_excel", "id_don_tong", "id_don_hang", "cung_duong", "bien_so_xe", "ma_lenh", "muc_dich_chuyen_di", "ten_khach_hang", "loai_khach_hang", "ngay_du_kien_lay_hang", "tong_doanh_thu", "tong_phu_phi", "tien_lai", "tien_hoa_hong", "tien_vat", "ten_thau_phu", "loai_don"];
    const fileRows = uploadFileRows.map(r => `<tr><td>${mdmSafe(r.file)}</td><td>${mdmSafe(r.batch)}</td></tr>`).join("");
    const template = await loadPageTemplate("logistics/upload-module");
    const orderHeaders = orderColumns.map(column => `<th>${column}</th>`).join("");
    const page = template.replace("{{fileCount}}", String(uploadFileRows.length)).replace("{{fileRows}}", fileRows || '<tr><td colspan="2" class="empty-cell">Chưa có file</td></tr>').replace("{{orderColumns}}", orderHeaders);
    $("#content").innerHTML = heading("Upload và gán đơn hàng", "Nhập dữ liệu đơn hàng theo tệp Excel, theo dõi batch đã tải và danh sách đơn được nhận diện.", `<span class="demo-pill"><i></i> DEMO · MOCK</span>`) + page;    const file = $("#orderUploadFile");
    file.onchange = () => $("#orderUploadStatus").textContent = file.files[0]?.name || "Chưa chọn tệp.";
    $("#orderUploadAction").onclick = () => {
        if (!file.files[0]) { toast("Hãy chọn tệp Excel trước"); return; }
        uploadFileRows.unshift({ file: file.files[0].name, batch: `BATCH-DEMO-${String(uploadFileRows.length + 1).padStart(3, "0")}` });
        renderUploadModule(); toast("Đã ghi nhận metadata file trong demo; chưa upload máy chủ");
    };
    $("#orderTemplateAction").onclick = () => {
        const csv = "id_excel,id_don_tong,id_don_hang,cung_duong,bien_so_xe,ma_lenh,muc_dich_chuyen_di,ten_khach_hang,loai_khach_hang,ngay_du_kien_lay_hang,tong_doanh_thu,tong_phu_phi,tien_lai,tien_hoa_hong,tien_vat,ten_thau_phu,loai_don\n";
        const a = document.createElement("a"), url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" })); a.href = url; a.download = "matarstars-order-template-demo.csv"; a.click(); URL.revokeObjectURL(url); toast("Đã tạo file mẫu CSV demo");
    };
    $("#uploadFileTìm kiếm").oninput = e => { const q = e.target.value.toLocaleLowerCase("vi"); document.querySelectorAll("#uploadFileRows tr").forEach(r => r.hidden = !r.textContent.toLocaleLowerCase("vi").includes(q)); };
    $("#uploadOrderTìm kiếm").oninput = e => { const q = e.target.value.toLocaleLowerCase("vi"); document.querySelectorAll("#uploadOrderRows tr").forEach(r => r.hidden = !r.textContent.toLocaleLowerCase("vi").includes(q)); };
}


async function renderMaintenance() {
    const columns = [["id","Mã bảo dưỡng"],["date","Ngày"],["tractor","Mã đầu kéo"],["plate","Biển số xe (nhãn gốc chưa rõ)"],["purpose","Mục đích"],["item","Tên vật tư"],["itemCode","Mã số vật tư"],["km","Số KM"],["content","Nội dung"],["note","Ghi chú vật tư"],["purpose","Mục đích (cột lặp trên giao diện gốc)"],["quantity","Số lượng"],["price","Đơn giá"],["vat","VAT (%)"],["recall","Ngày thu hồi/thay thế"],["totalKm","Tổng số KM sử dụng"],["supplier","Nhà cung cấp"],["repairShop","Nơi sửa chữa"]];
    const template = await loadPageTemplate("fleet/maintenance");
    $("#content").innerHTML = heading("Bảo dưỡng sửa chữa", "Theo dõi lịch sử bảo dưỡng, sử dụng phương tiện, vật tư và chi phí sửa chữa.", `<span class="demo-pill"><i></i> DỮ LIỆU DEMO</span>`) + template;
    $("#maintenanceCount").textContent = maintenanceRows.length;
    $("#maintenanceHeaders").innerHTML = columns.map(([,label])=>`<th>${label}</th>`).join("") + "<th>Thao tác</th>";
    const renderRows = () => {
        const rows = maintenanceRows.map((r,i)=>`<tr>${columns.map(([k])=>`<td>${k==="price"||k==="total"?Number(r[k]).toLocaleString("vi-VN"):mdmSafe(r[k])}</td>`).join("")}<td><button class="row-action" data-maint-view="${i}">Xem</button><button class="row-action" data-maint-delete="${i}">Xóa</button></td></tr>`).join("");
        $("#maintenanceRows").innerHTML = rows || `<tr><td colspan="${columns.length+1}" class="empty-cell">Không có dữ liệu</td></tr>`;
        $("#maintenanceCount").textContent = maintenanceRows.length;
        document.querySelectorAll("[data-maint-view]").forEach(b=>b.onclick=()=>{const r=maintenanceRows[Number(b.dataset.maintView)];toast(`${r.id}: ${r.plate} | ${r.purpose} | ${r.content}`)});
        document.querySelectorAll("[data-maint-delete]").forEach(b=>b.onclick=()=>{maintenanceRows.splice(Number(b.dataset.maintDelete),1);renderRows();toast("Đã xóa bản ghi mẫu")});
    };
    $("#maintenanceVehicles").innerHTML = [...new Set(drivers.map(d=>d.vehicle))].map(v=>`<option value="${mdmSafe(v)}">`).join("");
    renderRows();
    const updateTotal=()=>{const f=$("#maintenanceForm");const q=Number(f.elements.quantity.value||0),p=Number(f.elements.price.value||0),v=Number(f.elements.vat.value||0);$("#maintenanceTotal").value=Math.round(q*p*(1+v/100)).toLocaleString("vi-VN")};
    ["#maintenancePrice","#maintenanceVat"].forEach(sel=>$(sel).oninput=updateTotal);$("#maintenanceForm").elements.quantity.oninput=updateTotal;
    $("#maintenanceTìm kiếm").oninput=e=>{const q=e.target.value.toLocaleLowerCase("vi");document.querySelectorAll("#maintenanceRows tr").forEach(tr=>tr.hidden=!tr.textContent.toLocaleLowerCase("vi").includes(q))};
    $("#maintenanceForm").onsubmit=e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;const d=Object.fromEntries(new FormData(e.currentTarget).entries());const q=Number(d.quantity),p=Number(d.price),v=Number(d.vat);maintenanceRows.unshift({id:`BD-${String(maintenanceRows.length+1).padStart(4,"0")}`,date:d.date,tractor:d.tractor,plate:d.tractor,purpose:d.purpose,item:d.item,itemCode:d.itemCode,km:Number(d.km),content:d.content,note:d.note,quantity:q,price:p,vat:v,total:Math.round(q*p*(1+v/100)),recall:d.recall,totalKm:Number(d.totalKm),supplier:d.supplier,repairShop:d.repairShop});renderRows();e.currentTarget.reset();updateTotal();toast("Đã tạo bản ghi bảo dưỡng mẫu")};
}

async function renderMaintenanceReport() {
    const reportTypes=[{id:"all",title:"Xuất Excel toàn bộ dữ liệu bảo dưỡng",fields:[]},{id:"plate",title:"Xuất báo cáo theo biển số xe",fields:["plate"]},{id:"purpose",title:"Xuất báo cáo theo mục đích",fields:["purpose"]},{id:"both",title:"Xuất báo cáo theo mục đích và biển số xe",fields:["purpose","plate"]}];
    const dates=()=>`<label class="online-entry-field"><span>Từ ngày *</span><input type="date" name="start" required></label><label class="online-entry-field"><span>Đến ngày *</span><input type="date" name="end" required></label>`;
    const extra=(fields)=>fields.map(f=>f==="plate"?`<label class="online-entry-field"><span>Biển số xe</span><input name="plate" list="reportVehicles" placeholder="Chọn hoặc nhập biển số xe"></label>`:`<label class="online-entry-field"><span>Mục đích</span><select name="purpose"><option value="">Tất cả mục đích</option><option>Bảo dưỡng</option><option>Sửa chữa</option><option>Thay thế</option></select></label>`).join("");
    const template = await loadPageTemplate("fleet/maintenance-report");
    const tableHeaders = ["Mã bảo dưỡng","Ngày","Mã đầu kéo","Biển số xe (nhãn gốc chưa rõ)","Mục đích","Tên vật tư","Mã số vật tư","Số KM","Nội dung","Ghi chú vật tư","Mục đích (cột lặp)","Số lượng","Đơn giá","VAT","Thành tiền"].map(h=>`<th>${h}</th>`).join("");
    const reportCards = reportTypes.map(t=>`<section class="panel maintenance-report-card"><div class="panel-head"><div><h2 class="panel-title">${t.title}</h2><p class="panel-subtitle">Bắt buộc nhập Từ ngày và Đến ngày.</p></div></div><form class="online-entry-form" data-maint-report="${t.id}"><div class="online-entry-grid">${dates()}${extra(t.fields)}</div><div class="online-entry-actions"><button class="btn primary" type="submit">XUẤT CSV (DEMO)</button></div></form></section>`).join("");
    const page = template
        .replace("{{vehicleOptions}}", [...new Set(drivers.map(d=>d.vehicle))].map(v=>`<option value="${mdmSafe(v)}">`).join(""))
        .replace("{{tableHeaders}}", tableHeaders)
        .replace("{{reportCards}}", reportCards);
    $("#content").innerHTML=heading("Báo cáo bảo dưỡng sửa chữa","Tra cứu bản ghi và xuất báo cáo theo khoảng ngày, biển số xe và mục đích.",`<span class="demo-pill"><i></i> DỮ LIỆU DEMO</span>`)+page;
    const renderRows=(q="")=>{const filtered=maintenanceRows.filter(r=>!q||Object.values(r).join(" ").toLocaleLowerCase("vi").includes(q));$("#maintenanceReportRows").innerHTML=filtered.map(r=>`<tr>${[r.id,r.date,r.tractor,r.plate,r.purpose,r.item,r.itemCode,r.km,r.content,r.note,r.purpose,r.quantity,r.price,r.vat,r.total].map(v=>`<td>${mdmSafe(v)}</td>`).join("")}</tr>`).join("")||`<tr><td colspan="15" class="empty-cell">Không tìm thấy bản ghi phù hợp</td></tr>`};
    renderRows();$("#maintenanceReportSearch").oninput=e=>renderRows(e.target.value.toLocaleLowerCase("vi"));
    document.querySelectorAll("[data-maint-report]").forEach(form=>form.onsubmit=e=>{e.preventDefault();if(!form.reportValidity())return;const d=Object.fromEntries(new FormData(form).entries());if(d.start>d.end){toast("Ngày bắt đầu không được sau ngày kết thúc");return}const subset=maintenanceRows.filter(r=>r.date>=d.start&&r.date<=d.end&&(!d.plate||r.plate===d.plate)&&(!d.purpose||r.purpose===d.purpose));const headers=["Mã bảo dưỡng","date","Mã đầu kéo","vehicle_plate","purpose","Tên vật tư","Mã số vật tư","km","Nội dung","Ghi chú vật tư","quantity","Đơn giá","vat","amount"];const csv=[headers.join(","),...subset.map(r=>headers.map(k=>`"${String(r[k]??"").replace(/"/g,'""')}"`).join(","))].join("\r\n");const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`bao-cao-bao-duong-${d.start}-${d.end}.csv`;a.click();URL.revokeObjectURL(url);toast(`Đã tạo CSV demo: ${subset.length} bản ghi`) });
}

function stockBalanceForCode(code) {
    const incoming = stockInRows.filter(r => r.code === code).reduce((sum, r) => sum + Number(r.quantity || 0), 0);
    const outgoing = stockOutRows.filter(r => r.code === code).reduce((sum, r) => sum + Number(r.quantity || 0), 0);
    return incoming - outgoing;
}
function getWarehouseBalanceRows() {
    return warehouseItems.map((item, index) => {
        const inbound = stockInRows.filter(r => r.code === item.code).sort((a,b) => b.date.localeCompare(a.date))[0];
        return { id: "WH-" + String(index + 1).padStart(3,"0"), code: item.code, name: item.name, quantity: stockBalanceForCode(item.code), supplier: inbound ? inbound.supplier : "-", receiver: inbound ? inbound.receiver : "-", date: inbound ? inbound.date : "-", note: inbound ? inbound.note : "-", price: inbound ? Number(inbound.price) : Number(item.price), vat: inbound ? Number(inbound.vat) : Number(item.vat), unit: item.unit, min: item.min };
    });
}
async function renderStockIn() {
    const cols = [["id","ID"],["code","M\u00e3 v\u1eadt t\u01b0"],["name","T\u00ean v\u1eadt t\u01b0"],["quantity","S\u1ed1 l\u01b0\u1ee3ng"],["supplier","Nh\u00e0 cung c\u1ea5p"],["receiver","Ng\u01b0\u1eddi nh\u1eadp h\u00e0ng"],["date","Ng\u00e0y nh\u1eadp kho"],["note","Ghi ch\u00fa"],["price","Gi\u00e1 ti\u1ec1n"],["vat","VAT"]];
    const rows = stockInRows.map(r => `<tr><td><button class="row-action edit-action" data-stockin-edit="${mdmSafe(r.id)}" aria-label="Sửa" title="Sửa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></svg></button><button class="row-action delete-action" data-stockin-delete="${mdmSafe(r.id)}" aria-label="Xóa" title="Xóa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v7m6-7v7"/></svg></button></td>` + cols.map(([k]) => "<td>" + mdmSafe(k === "price" ? money(r[k]) : r[k]) + "</td>").join("") + "</tr>").join("");
    const current = stockInRows.find(r => r.id === editingStockInId) || null;
    const val = k => current ? mdmSafe(current[k]) : "";
    const template = await loadPageTemplate("warehouse/stock-in");
    const page = template
      .replace("{{recordCount}}", String(stockInRows.length))
      .replace("{{columns}}", cols.map(c => "<th>"+c[1]+"</th>").join(""))
      .replace("{{rows}}", rows || "<tr><td colspan=\"11\" class=\"empty-cell\">Chưa có dữ liệu</td></tr>")
      .replace("{{formTitle}}", current ? "Sửa phiếu nhập kho" : "Thêm linh kiện")
      .replace("{{code}}", val("code")).replace("{{name}}", val("name"))
      .replace("{{quantity}}", val("quantity")).replace("{{supplier}}", val("supplier"))
      .replace("{{receiver}}", val("receiver")).replace("{{date}}", val("date"))
      .replace("{{price}}", val("price")).replace("{{vat}}", val("vat"))
      .replace("{{note}}", val("note"))
      .replace("{{submitLabel}}", current ? "LƯU THAY ĐỔI MOCK" : "THÊM");
    $("#content").innerHTML = heading("Nhập kho hàng", "Ghi nhận vật tư nhập kho, nhà cung cấp, người nhập và giá trị vật tư.", "<span class=\"demo-pill\"><i></i> DỮ LIỆU MOCK</span>") + page;
    $("#stockInSearch").oninput = e => { const q = e.target.value.toLocaleLowerCase("vi"); document.querySelectorAll("#stockInTable tr").forEach(tr => tr.hidden = !tr.textContent.toLocaleLowerCase("vi").includes(q)); };
    document.querySelectorAll("[data-stockin-edit]").forEach(b => b.onclick = () => { editingStockInId = b.dataset.stockinEdit; renderStockIn(); });
    document.querySelectorAll("[data-stockin-delete]").forEach(b => b.onclick = () => { const r = stockInRows.find(x => x.id === b.dataset.stockinDelete); if (!r) return; if (stockBalanceForCode(r.code) < Number(r.quantity)) { toast("Kh\u00f4ng th\u1ec3 x\u00f3a phi\u1ebfu v\u00ec s\u1ebd l\u00e0m t\u1ed3n kho \u00e2m trong demo"); return; } stockInRows.splice(stockInRows.indexOf(r),1); renderStockIn(); toast("\u0110\u00e3 x\u00f3a phi\u1ebfu nh\u1eadp mock"); });
    $("#stockInReset").onclick = () => { editingStockInId = ""; setTimeout(renderStockIn,0); };
    $("#stockInForm").onsubmit = e => { e.preventDefault(); if (!e.currentTarget.reportValidity()) return; const d = Object.fromEntries(new FormData(e.currentTarget).entries()); const record = { id: editingStockInId || "NK-DEMO-" + String(Date.now()).slice(-6), code: d.code.trim(), name: d.name.trim(), quantity: Number(d.quantity), supplier: d.supplier.trim(), receiver: d.receiver.trim(), date: d.date, note: d.note.trim(), price: Number(d.price), vat: Number(d.vat) }; if (editingStockInId) { const i = stockInRows.findIndex(x => x.id === editingStockInId); if (i >= 0) stockInRows[i] = record; } else stockInRows.unshift(record); if (!warehouseItems.some(x => x.code === record.code)) warehouseItems.push({ code: record.code, name: record.name, unit: "\u0110\u01a1n v\u1ecb", min: 0, price: record.price, vat: record.vat }); editingStockInId = ""; renderStockIn(); toast("\u0110\u00e3 l\u01b0u phi\u1ebfu nh\u1eadp mock"); };
}
async function renderStockOut() {
    const outCols = [["id","ID"],["code","M\u00e3 v\u1eadt t\u01b0"],["name","T\u00ean v\u1eadt t\u01b0"],["quantity","S\u1ed1 l\u01b0\u1ee3ng"],["handover","Ng\u01b0\u1eddi b\u00e0n giao"],["recipient","Ng\u01b0\u1eddi nh\u1eadn"],["plate","Bi\u1ec3n s\u1ed1 xe"],["date","Ng\u00e0y xuất kho"],["note","Ghi ch\u00fa"]];
    const stockCols = [["code","M\u00e3 v\u1eadt t\u01b0"],["name","T\u00ean v\u1eadt t\u01b0"],["quantity","S\u1ed1 l\u01b0\u1ee3ng c\u00f2n lại"],["supplier","Nh\u00e0 cung c\u1ea5p"],["receiver","Ng\u01b0\u1eddi nh\u1eadp h\u00e0ng"],["date","Ng\u00e0y nh\u1eadp kho"],["note","Ghi ch\u00fa"],["price","Gi\u00e1 ti\u1ec1n"],["vat","VAT"]];
    const outRows = stockOutRows.map(r => `<tr><td><button class="row-action delete-action" data-stockout-delete="${mdmSafe(r.id)}" aria-label="Xóa" title="Xóa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v7m6-7v7"/></svg></button></td>` + outCols.map(([k]) => "<td>" + mdmSafe(r[k]) + "</td>").join("") + "</tr>").join("");
    const available = getWarehouseBalanceRows().filter(r => r.quantity > 0);
    const stockRows = available.map(r => "<tr><td><input type=\"checkbox\" name=\"stockOutItem\" value=\"" + mdmSafe(r.code) + "\" " + (selectedStockOutItem === r.code ? "checked" : "") + "></td>" + stockCols.map(([k]) => "<td>" + mdmSafe(k === "price" ? money(r[k]) : r[k]) + "</td>").join("") + "</tr>").join("");
    const template = await loadPageTemplate("warehouse/stock-out");
    const page = template
      .replace("{{outCount}}", String(stockOutRows.length))
      .replace("{{outColumns}}", outCols.map(c => "<th>"+c[1]+"</th>").join(""))
      .replace("{{outRows}}", outRows || "<tr><td colspan=\"10\" class=\"empty-cell\">Chưa có dữ liệu</td></tr>")
      .replace("{{stockColumns}}", stockCols.map(c => "<th>"+c[1]+"</th>").join(""))
      .replace("{{stockRows}}", stockRows || "<tr><td colspan=\"10\" class=\"empty-cell\">Không có vật tư còn tồn</td></tr>")
      .replace("{{vehicleOptions}}", "<option value=\"\">Chọn biển số xe</option>" + [...new Set(drivers.map(d => d.vehicle))].map(v => "<option value=\""+mdmSafe(v)+"\">"+mdmSafe(v)+"</option>").join(""));
    $("#content").innerHTML = heading("Xuất kho hàng", "Chọn vật tư trong danh sách nhập kho và ghi nhận thông tin bàn giao.", "<span class=\"demo-pill\"><i></i> DỮ LIỆU MOCK</span>") + page;
    $("#stockOutSearch").oninput = e => { const q = e.target.value.toLocaleLowerCase("vi"); document.querySelectorAll("#stockOutTable tr").forEach(tr => tr.hidden = !tr.textContent.toLocaleLowerCase("vi").includes(q)); };
    $("#stockChoiceSearch").oninput = e => { const q = e.target.value.toLocaleLowerCase("vi"); document.querySelectorAll("#stockChoiceRows tr").forEach(tr => tr.hidden = !tr.textContent.toLocaleLowerCase("vi").includes(q)); };
    document.querySelectorAll('input[name="stockOutItem"]').forEach(x => x.onchange = () => { selectedStockOutItem = x.checked ? x.value : ""; updateSelection(); });
    document.querySelectorAll("[data-stockout-delete]").forEach(b => b.onclick = () => { const i = stockOutRows.findIndex(x => x.id === b.dataset.stockoutDelete); if (i >= 0) stockOutRows.splice(i,1); renderStockOut(); toast("\u0110\u00e3 x\u00f3a phi\u1ebfu xu\u1ea5t mock"); });
    updateSelection();
    $("#stockOutForm").onsubmit = e => { e.preventDefault(); if (!e.currentTarget.reportValidity()) return; const item = getWarehouseBalanceRows().find(r => r.code === selectedStockOutItem); if (!item) { toast("H\u00e3y ch\u1ecdn m\u1ed9t v\u1eadt t\u01b0 trong danh s\u00e1ch nh\u1eadp kho"); return; } const d = Object.fromEntries(new FormData(e.currentTarget).entries()); const quantity = Number(d.quantity); if (!Number.isInteger(quantity) || quantity < 1 || quantity > item.quantity) { toast("Số lượng xuất phải từ 1 đến số lượng còn lại"); return; } stockOutRows.unshift({ id: "XK-DEMO-" + String(Date.now()).slice(-6), code: item.code, name: item.name, quantity: quantity, handover: d.handover, recipient: d.recipient, plate: d.plate || "-", date: d.date, note: d.note }); selectedStockOutItem = ""; renderStockOut(); toast("\u0110\u00e3 t\u1ea1o phi\u1ebfu xu\u1ea5t mock v\u00e0 c\u1eadp nh\u1eadt t\u1ed3n demo"); };
}
async function renderInventory() {
    const rows = getWarehouseBalanceRows();
    const totalQty = rows.reduce((sum, r) => sum + r.quantity, 0);
    const lowQty = rows.filter(r => r.quantity <= r.min).length;
    const body = rows.map(r => "<tr>" + [r.id,r.code,r.name,r.quantity,r.supplier,r.receiver,r.date,r.note,money(r.price),r.vat + "%"].map(v => "<td>" + mdmSafe(v) + "</td>").join("") + "</tr>").join("");
    const template = await loadPageTemplate("warehouse/inventory");
    const columns = ["ID","Mã vật tư","Tên vật tư","Số lượng","Nhà cung cấp","Người nhập hàng","Ngày nhập kho","Ghi chú","Giá tiền","VAT"].map(x => "<th>"+x+"</th>").join("");
    const page = template.replaceAll("{{itemCount}}", String(rows.length)).replace("{{totalQty}}", String(totalQty)).replace("{{lowQty}}", String(lowQty)).replace("{{columns}}", columns).replace("{{rows}}", body);
    $("#content").innerHTML = heading("Tồn kho hàng", "Tra cứu số lượng vật tư còn lại sau các phiếu nhập và xuất trong bộ dữ liệu demo.", "<span class=\"demo-pill\"><i></i> DỮ LIỆU MOCK</span>") + page;
    $("#stockBalanceSearch").oninput = e => { const q = e.target.value.toLocaleLowerCase("vi"); document.querySelectorAll("#stockBalanceRows tr").forEach(tr => tr.hidden = !tr.textContent.toLocaleLowerCase("vi").includes(q)); };
}
async function renderStockReport() {
    const inbound = stockInRows.reduce((sum,r) => sum + Number(r.quantity || 0),0);
    const outbound = stockOutRows.reduce((sum,r) => sum + Number(r.quantity || 0),0);
    const movements = stockInRows.map(r => ({date:r.date,type:"Nh\u1eadp kho",id:r.id,code:r.code,name:r.name,quantity:r.quantity,party:r.supplier,person:r.receiver,plate:"-",note:r.note})).concat(stockOutRows.map(r => ({date:r.date,type:"Xu\u1ea5t kho",id:r.id,code:r.code,name:r.name,quantity:r.quantity,party:r.recipient,person:r.handover,plate:r.plate,note:r.note}))).sort((a,b) => b.date.localeCompare(a.date));
    const body = movements.map(r => "<tr>" + [r.date,r.type,r.id,r.code,r.name,r.quantity,r.party,r.person,r.plate,r.note].map(v => "<td>" + mdmSafe(v) + "</td>").join("") + "</tr>").join("");
    const template = await loadPageTemplate("warehouse/stock-report");
    const columns = ["Ngày","Loại giao dịch","ID phiếu","Mã vật tư","Tên vật tư","Số lượng","Đối tác","Người thực hiện","Biển số xe","Ghi chú"].map(x => "<th>"+x+"</th>").join("");
    const page = template.replace("{{inbound}}", String(inbound)).replace("{{inCount}}", String(stockInRows.length)).replace("{{outbound}}", String(outbound)).replace("{{outCount}}", String(stockOutRows.length)).replace("{{balance}}", String(inbound-outbound)).replace("{{movementCount}}", String(movements.length)).replace("{{columns}}", columns).replace("{{rows}}", body || "<tr><td colspan=\"10\" class=\"empty-cell\">Chưa có giao dịch</td></tr>");
    $("#content").innerHTML = heading("Báo cáo xuất nhập kho", "Tổng hợp các giao dịch nhập và xuất kho trong bộ dữ liệu demo.", "<span class=\"demo-pill\"><i></i> DỮ LIỆU MOCK</span>") + page;
    $("#stockReportExport").onclick = () => { const headers = ["date","movement_type","document_id","item_code","item_name","quantity","counterparty","operator","vehicle_plate","note"]; const csv = [headers.join(",")].concat(movements.map(r => headers.map(k => '"' + String(({date:r.date,movement_type:r.type,document_id:r.id,item_code:r.code,item_name:r.name,quantity:r.quantity,counterparty:r.party,operator:r.person,vehicle_plate:r.plate,note:r.note})[k] ?? "").replace(/"/g,'""') + '"').join(","))).join("\r\n"); const blob = new Blob(["\ufeff" + csv],{type:"text/csv;charset=utf-8"}); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "bao-cao-xuat-nhap-kho-demo.csv"; a.click(); URL.revokeObjectURL(url); toast("\u0110\u00e3 t\u1ea1o CSV b\u00e1o c\u00e1o mock"); };
}
async function renderPage() {
    const page = state.page; $("#crumbCurrent").textContent = labels[page] || "Tổng quan"; let html = "";
    if (mdmConfig[page] || page === "mdm-quotes") { renderMdmPage(page); return; }
    if (page === "upload") { renderUploadModule(); return; }
    if (page === "input-system") { renderExcelImport(); return; }
    if (page === "stockin") { renderStockIn(); return; }
    if (page === "stockout") { renderStockOut(); return; }
    if (page === "inventory") { renderInventory(); return; }
    if (page === "stockreport") { renderStockReport(); return; }
    if (page === "maintenance") { renderMaintenance(); return; }
    if (page === "maintenance-report") { renderMaintenanceReport(); return; }
    if (page === "tracking") { renderTracking(); return; }
    if (page === "dashboard") { html = await dashboard(); $("#content").innerHTML = html; const sel = $("#chartRange"); sel.onchange = () => { state.chartRange = Number(sel.value); renderPage() }; return }
    if (page === "orders") { renderTripManagement(); return }
    if (page === "online") { renderOnlineEntry(); return }
    if (page === "reports" || page === "debt") { renderReports(page); return }
    let rows, columns, statusOptions = [], filters = false, title, subtitle;
    if (page === "vehicles" || page === "customers") { title = page === "vehicles" ? "Danh sách phương tiện" : "Danh sách khách hàng"; subtitle = "Tra cứu, sắp xếp và lọc danh sách bằng dữ liệu mẫu."; rows = drivers; columns = [{ key: "id", label: "Mã bản ghi" }, { key: "name", label: "Tên" }, { key: "phone", label: "Điện thoại" }, { key: "vehicle", label: "Phương tiện" }, { key: "type", label: "Loại" }, { key: "status", label: "Trạng thái" }]; statusOptions = ["Đang hoạt động", "Tạm nghỉ", "Chờ xác nhận"] }
    else { title = page === "reports" ? "Báo cáo doanh thu" : page === "debt" ? "Báo cáo công nợ" : page === "maintenance" ? "Danh sách bảo dưỡng" : page === "tracking" ? "Theo dõi đơn hàng" : page === "online" ? "Nhập đơn online" : page === "contracts" ? "Đơn công ty" : "Danh sách chuyến đi"; subtitle = "Lọc theo thời gian và trạng thái, kết quả cập nhật ngay trên bảng."; rows = orders; columns = [{ key: "id", label: "Mã đơn" }, { key: "customer", label: "Khách hàng" }, { key: "route", label: "Tuyến đường" }, { key: "driver", label: "Lái xe" }, { key: "date", label: "Ngày" }, { key: "amount", label: "Giá trị" }, { key: "status", label: "Trạng thái" }]; statusOptions = ["Đang thực hiện", "Hoàn thành", "Chờ điều phối", "Đã hủy"]; filters = true }
    $("#content").innerHTML = await tablePage({ title, subtitle, rows, columns, statusOptions, filters }); wireTable(rows, columns);
}
async function renderOnlineEntry() {
    const types = ["Đơn CTY", "Khách lẻ", "Cứu hộ", "Đơn phụ"];
    const type = state.onlineOrderType || types[0];
    const tabs = types.map(t => `<button type="button" role="tab" aria-selected="${type === t}" class="trip-order-tab ${type === t ? "active" : ""}" data-online-type="${t}">${t}</button>`).join("");
    const pageTemplate = await loadPageTemplate("orders/online-entry");
    $("#content").innerHTML = heading("Nhập đơn online", "Chọn loại đơn cần nhập. Các đơn CTY, khách lẻ và cứu hộ dùng quy trình 3 bước như bản gốc.") + pageTemplate.replace("{{tabs}}", tabs);
    if (type === "Đơn phụ") {
        $("#content").innerHTML = heading("Nhập đơn online", "Chọn loại đơn cần nhập. Các đơn CTY, khách lẻ và cứu hộ dùng quy trình 3 bước như bản gốc.") + `<div class="trip-order-tabs online-order-tabs" role="tablist" aria-label="Loại đơn nhập online">${tabs}</div><div id="subOrderPage"></div>`;
        document.querySelectorAll("[data-online-type]").forEach(button => button.onclick = () => { state.onlineOrderType = button.dataset.onlineType; state.onlineWizardStep = 0; state.onlineSelectedDrivers = []; state.onlineSelectedVehicle = ""; state.subOrderFormOpen = false; renderOnlineEntry(); });
        renderSubOrderEntry();
        return;
    }

    const isCompany = type === "Đơn CTY", isRetail = type === "Khách lẻ";
    const customerType = isCompany ? "CTY" : isRetail ? "Khach Le" : "Cuu Ho";
    const purpose = isCompany || isRetail ? "Cho Hang" : "Cuu Ho";
    const step = Math.max(0, Math.min(2, state.onlineWizardStep || 0));
    const vehicles = [...new Set(drivers.map(d => d.vehicle))];
    const orderId = state.onlineOrderId || (state.onlineOrderId = `DH-${String(Date.now()).slice(-8)}`);
    const stepLabels = ["Lựa chọn lái xe", "Lựa chọn phương tiện", "Nhập thông tin đơn hàng"];
    const stepper = `<div class="online-stepper">${stepLabels.map((s,i)=>`<div class="online-step ${i===step?"current":i<step?"done":""}"><span>${i<step?"✓":i+1}</span><b>${s}</b></div>`).join("")}</div>`;
    const baseInfo = `<div class="online-base-fields"><label class="online-entry-field"><span>Mã ID đơn hàng <em>*</em></span><input id="onlineOrderId" value="${orderId}" required></label><label class="online-entry-field"><span>Loại khách hàng <em>*</em></span><input value="${customerType}" readonly></label><label class="online-entry-field"><span>Mục đích đơn hàng <em>*</em></span><input value="${purpose}" readonly></label><label class="online-check-field"><input id="onlineShowCar" type="checkbox" ${state.onlineShowCar?"checked":""}><span>Hiển thị thông tin xe (show_car)</span></label></div>`;
    let stepContent = "";
    if (step === 0) {
        const activeDrivers = drivers.filter(d=>d.status==="Đang hoạt động");
        stepContent = `<div class="online-step-heading"><h3>Bước 1: Lựa chọn lái xe</h3><p>Tìm kiếm và chọn tối đa 3 lái xe. Có thể chọn nhiều dòng trong bảng.</p></div><div class="online-table-toolbar"><input id="driverTìm kiếm" type="search" placeholder="Tìm theo mã, tên, số điện thoại, biển số..." aria-label="Tìm lái xe"><span class="online-selection-count" id="driverCount">Đã chọn ${state.onlineSelectedDrivers.length}/3 lái xe</span></div><div class="table-scroll online-select-table-wrap"><table class="online-select-table"><thead><tr><th>Chọn</th><th>Mã lái xe</th><th>Họ và tên</th><th>Số điện thoại</th><th>Biển số xe</th><th>Loại xe</th><th>Trạng thái</th></tr></thead><tbody id="driverSelectRows">${activeDrivers.map(d=>`<tr data-search="${[d.id,d.name,d.phone,d.vehicle,d.type,d.status].join(" ").toLowerCase()}"><td><input type="checkbox" name="onlineDriver" value="${d.id}" aria-label="Chọn ${d.name}" ${state.onlineSelectedDrivers.includes(d.id)?"checked":""}></td><td>${d.id}</td><td><strong>${d.name}</strong></td><td>${d.phone}</td><td>${d.vehicle}</td><td>${d.type}</td><td><span class="status-pill status-active">${d.status}</span></td></tr>`).join("")||'<tr><td colspan="7" class="empty-cell">Không có lái xe đang hoạt động</td></tr>'}</tbody></table></div>`;
    } else if (step === 1) {
        stepContent = `<div class="online-step-heading"><h3>Bước 2: Lựa chọn phương tiện</h3><p>Tìm kiếm phương tiện và chọn một dòng trong bảng.</p></div><div class="online-table-toolbar"><input id="vehicleTìm kiếm" type="search" placeholder="Tìm theo biển số hoặc loại xe..." aria-label="Tìm phương tiện"><span class="online-selection-count" id="vehicleSelectedLabel">${state.onlineSelectedVehicle?`Đã chọn: ${state.onlineSelectedVehicle}`:"Chưa chọn phương tiện"}</span></div><div class="table-scroll online-select-table-wrap"><table class="online-select-table"><thead><tr><th>Chọn</th><th>Biển số xe</th><th>Loại phương tiện</th><th>Lái xe đang phụ trách</th></tr></thead><tbody id="vehicleSelectRows">${vehicles.map(v=>{const assigned=drivers.filter(d=>d.vehicle===v);return `<tr data-search="${[v,...assigned.map(d=>d.type),...assigned.map(d=>d.name)].join(" ").toLowerCase()}"><td><input type="radio" name="onlineVehicle" value="${v}" aria-label="Chọn xe ${v}" ${state.onlineSelectedVehicle===v?"checked":""}></td><td><strong>${v}</strong></td><td>${assigned[0]?.type||"Phương tiện"}</td><td>${assigned.map(d=>d.name).join(", ")||"Chưa phân công"}</td></tr>`}).join("")}</tbody></table></div>`;
    } else {
        const common = [["Mã lệnh","text","Nhập mã lệnh"],["Ngày dự kiến lấy hàng","date",""],["Nơi lấy hàng","text","Nhập địa chỉ lấy hàng"],["Nơi trả hàng","text","Nhập địa chỉ trả hàng"],["Cung đường","text","Nhập cung đường"]];
        const specific = isCompany
            ? [["Tên khách hàng công ty","text","Nhập tên công ty"],["Người liên hệ","text","Nhập người liên hệ"],["Số điện thoại liên hệ","tel","Nhập số điện thoại"]]
            : isRetail
                ? [["Tên khách hàng","text","Nhập tên khách hàng"],["Số điện thoại","tel","Nhập số điện thoại"],["Nhóm khách lẻ","select",["Khách lẻ","Khách lẻ thường xuyên"]]]
                : [["Tên người yêu cầu","text","Nhập tên người yêu cầu"],["Số điện thoại","tel","Nhập số điện thoại"],["Biển số xe cần cứu hộ","text","Nhập biển số xe"],["Loại sự cố","text","Mô tả tình trạng xe"]];
        const fields = [...specific,...common];
        stepContent = `<div class="online-step-heading"><h3>Bước 3: Nhập thông tin đơn hàng</h3><p>Nhập thông tin khách hàng và thông tin vận chuyển tương ứng với loại đơn.</p></div><div class="online-entry-grid">${fields.map(([label,inputType,placeholder])=>`<label class="online-entry-field"><span>${label}${["Tên khách hàng công ty","Tên khách hàng","Tên người yêu cầu","Ngày dự kiến lấy hàng","Nơi lấy hàng"].includes(label)?" *":""}</span>${inputType==="select"?`<select name="${label}">${placeholder.map(v=>`<option>${v}</option>`).join("")}</select>`:`<input name="${label}" type="${inputType}" ${placeholder?`placeholder="${placeholder}"`:""} ${["Tên khách hàng công ty","Tên khách hàng","Tên người yêu cầu","Ngày dự kiến lấy hàng","Nơi lấy hàng"].includes(label)?"required":""}>`}</label>`).join("")}<label class="online-entry-field online-entry-wide"><span>Ghi chú</span><textarea name="Ghi chú" rows="3" placeholder="Thông tin bổ sung (nếu có)"></textarea></label></div>`;
    }
    const backButton = step > 0 ? '<button type="button" class="btn" id="onlineBack">Quay lại</button>' : "";
    const nextButton = step < 2 ? '<button type="button" class="btn primary" id="onlineNext">Tiếp tục →</button>' : '<button type="submit" class="btn primary">＋ Tạo đơn</button>';
    const orderPage = pageTemplate.replace("{{tabs}}", tabs).replace("{{type}}", type).replace("{{baseInfo}}", baseInfo).replace("{{stepper}}", stepper).replace("{{stepContent}}", stepContent).replace("{{backButton}}", backButton).replace("{{nextButton}}", nextButton);
    $("#content").innerHTML = heading("Nhập đơn online", "Chọn loại đơn cần nhập. Các đơn CTY, khách lẻ và cứu hộ dùng quy trình 3 bước như bản gốc.") + orderPage;
    document.querySelectorAll("[data-online-type]").forEach(button => button.onclick = () => {
        state.onlineOrderType = button.dataset.onlineType;
        state.onlineWizardStep = 0;
        state.onlineSelectedDrivers = [];
        state.onlineSelectedVehicle = "";
        state.subOrderFormOpen = false;
        renderOnlineEntry();
    });
    $("#onlineOrderId").onchange = e => state.onlineOrderId = e.target.value;
    $("#onlineShowCar").onchange = e => state.onlineShowCar = e.target.checked;
    const filterSelectRows = (inputId, rowsId) => { const input=$("#"+inputId); if(!input)return; input.oninput=()=>{const q=input.value.trim().toLocaleLowerCase("vi"); $("#"+rowsId)?.querySelectorAll("tr[data-search]").forEach(row=>row.hidden=!row.dataset.search.includes(q));}; };
    filterSelectRows("driverTìm kiếm","driverSelectRows");
    filterSelectRows("vehicleTìm kiếm","vehicleSelectRows");
    document.querySelectorAll('input[name="onlineDriver"]').forEach(input=>input.onchange=()=>{
        const selected=[...document.querySelectorAll('input[name="onlineDriver"]:checked')].map(x=>x.value);
        if(selected.length>3){input.checked=false;toast("Chỉ được chọn tối đa 3 lái xe");return;}
        state.onlineSelectedDrivers=selected;
        $("#driverCount").textContent=`Đã chọn ${selected.length}/3 lái xe`;
    });
    document.querySelectorAll('input[name="onlineVehicle"]').forEach(input=>input.onchange=()=>{state.onlineSelectedVehicle=input.value; const label=$("#vehicleSelectedLabel"); if(label)label.textContent=`Đã chọn: ${input.value}`;});
    $("#onlineBack")?.addEventListener("click",()=>{state.onlineWizardStep=step-1;renderOnlineEntry()});
    $("#onlineNext")?.addEventListener("click",()=>{
        if(step===0) state.onlineOrderId=$("#onlineOrderId").value.trim();
        if(!state.onlineOrderId){toast("Vui lòng nhập mã ID đơn hàng");return;}
        if(step===1&&!state.onlineSelectedVehicle){toast("Vui lòng lựa chọn phương tiện");return;}
        state.onlineWizardStep=step+1;renderOnlineEntry();
    });
    $("#onlineOrderForm").onsubmit=event=>{event.preventDefault();if(!event.currentTarget.reportValidity())return;toast(`Đã ghi nhận tạo ${type} ${state.onlineOrderId} (demo)`);state.onlineWizardStep=0;state.onlineSelectedDrivers=[];state.onlineSelectedVehicle="";};
}
async function renderSubOrderEntry() {
    const codes=["Toàn Bộ","CTY","KL","KLTX","TPCTY","TPKL","TPKLTX","XCB1","XCB2","XCB3"];
    const rows=state.subOrders||[];
    const from=state.subOrderFrom||"",to=state.subOrderTo||"",code=state.subOrderCode||"Toàn Bộ";
    const visible=rows.filter(r=>(!from||r.date>=from)&&(!to||r.date<=to)&&(code==="Toàn Bộ"||r.type===code));
    const form=state.subOrderFormOpen?`<form id="subOrderForm" class="online-entry-form sub-order-form"><div class="panel-head"><div><h3 class="panel-title">Thêm Đơn Phụ</h3><p class="panel-subtitle">Chọn đơn hàng tổng làm căn cứ, sau đó nhập thông tin đơn phụ.</p></div></div><div class="online-entry-grid"><label class="online-entry-field"><span>Mã đơn hàng tổng *</span><select name="parent" required><option value="">Chọn đơn hàng tổng</option>${tripMockOrders.slice(0,20).map(o=>`<option value="${o.id}">${o.id} · ${o.customer}</option>`).join("")}</select></label><label class="online-entry-field"><span>Loại đơn *</span><select name="type" required>${codes.slice(1).map(c=>`<option>${c}</option>`).join("")}</select></label><label class="online-entry-field"><span>Biển số xe</span><select name="plate"><option value="">Chọn biển số xe</option>${[...new Set(drivers.map(d=>d.vehicle))].map(v=>`<option>${v}</option>`).join("")}</select></label><label class="online-entry-field"><span>Ngày dự kiến lấy hàng *</span><input type="date" name="date" required></label><label class="online-entry-field"><span>Khách hàng</span><input name="customer" placeholder="Mã khách hàng"></label><label class="online-entry-field"><span>Tên khách hàng</span><input name="customerName" placeholder="Tên khách hàng"></label><label class="online-entry-field"><span>Mã lệnh</span><input name="command" placeholder="Mã lệnh"></label><label class="online-entry-field"><span>Nơi lấy hàng</span><input name="pickup" placeholder="Địa điểm lấy hàng"></label><label class="online-entry-field"><span>Nơi trả hàng</span><input name="dropoff" placeholder="Địa điểm trả hàng"></label><label class="online-entry-field"><span>Cung đường</span><input name="route" placeholder="Cung đường"></label></div><div class="online-entry-actions"><button type="button" class="btn" id="cancelSubOrder">Hủy</button><button type="submit" class="btn primary">＋ Thêm đơn phụ</button></div></form>`:"";
    const pageTemplate = await loadPageTemplate("orders/sub-order-entry");
    const codeOptions = codes.map(c => `<option ${c === code ? "selected" : ""}>${c}</option>`).join("");
    const visibleRows = visible.map(r => `<tr><td>${r.id}</td><td>${r.plate || "—"}</td><td>${r.customer || "—"}</td><td>${r.customerName || "—"}</td><td>${r.command || "—"}</td><td>${r.date || "—"}</td><td>${r.pickup || "—"}</td><td>${r.dropoff || "—"}</td><td>${r.route || "—"}</td><td>${r.type || "—"}</td></tr>`).join("") || '<tr><td colspan="10" class="empty-cell">No records to display</td></tr>';
    const page = pageTemplate.replace("{{codeOptions}}", codeOptions).replace("{{from}}", from).replace("{{to}}", to).replace("{{form}}", form).replace("{{visibleCount}}", String(visible.length)).replace("{{visibleRows}}", visibleRows);
    $("#subOrderPage").innerHTML = page;
    $("#filterSubOrders").onclick=()=>{state.subOrderCode=$("#subOrderCode").value;state.subOrderFrom=$("#subOrderFrom").value;state.subOrderTo=$("#subOrderTo").value;if(state.subOrderFrom&&state.subOrderTo&&state.subOrderFrom>state.subOrderTo){toast("Ngày bắt đầu không được sau ngày kết thúc");return;}renderOnlineEntry()};
    $("#addSubOrder").onclick=()=>{state.subOrderFormOpen=true;renderOnlineEntry()};
    $("#cancelSubOrder")?.addEventListener("click",()=>{state.subOrderFormOpen=false;renderOnlineEntry()});
    $("#subOrderTìm kiếm").oninput=e=>{const q=e.target.value.toLocaleLowerCase("vi");document.querySelectorAll("#subOrderRows tr").forEach(row=>row.hidden=!row.textContent.toLocaleLowerCase("vi").includes(q))};
    $("#subOrderForm")?.addEventListener("submit",e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;const d=Object.fromEntries(new FormData(e.currentTarget).entries());state.subOrders=[...(state.subOrders||[]),{id:`DP-${String((state.subOrders||[]).length+1).padStart(4,"0")}`,plate:d.plate,customer:d.customer,customerName:d.customerName,command:d.command,date:d.date,pickup:d.pickup,dropoff:d.dropoff,route:d.route,type:d.type}];state.subOrderFormOpen=false;renderOnlineEntry();toast("Đã thêm đơn phụ vào dữ liệu demo")});
}
async function renderTripManagement() {
    const types = ["Đơn Hàng Tổng", "Đơn Hàng Phụ", "Đơn Hàng Cứu Hộ"];
    const orderCodes = ["Chưa Có", "Toàn Bộ", "CTY", "KL", "KLTX", "TPCTY", "TPKL", "TPKLTX", "XCB1", "XCB2", "XCB3"];
    const type = state.tripOrderType || types[0];
    const rows = tripMockOrders.map((o, i) => ({
        id: o.id, plate: drivers[i % drivers.length].vehicle,
        purpose: ["Vận chuyển hàng hóa", "Giao hàng theo hợp đồng", "Cứu hộ phương tiện"][i % 3],
        customer: `KH-${String(1001 + i).padStart(4, "0")}`, customerName: o.customer, command: `LENH-${String(26081 - i).padStart(5, "0")}`,
        pickupDate: o.date, pickup: o.route.split("  ")[0], dropoff: o.route.split("  ")[1] || "Chưa xác định",
        route: o.route, orderType: types[i % 3], orderCode: i % 10 === 0 ? "" : orderCodes[2 + (i % 9)]
    }));
    const list = rows.filter(r => r.orderType === type);
    const cols = [
        ["id", "Mã Đơn Hàng"], ["plate", "Biển số xe"], ["purpose", "Mục đích chuyến đi"],
        ["customer", "Mã khách hàng"], ["customerName", "Tên khách hàng"], ["command", "Mã lệnh"],
        ["pickupDate", "Ngày dự kiến lấy hàng"], ["pickup", "Nơi lấy hàng"], ["dropoff", "Nơi trả hàng"],
        ["route", "Cung đường"], ["orderType", "Loại đơn"]
    ];
    const q = (state.tripSearch || "").toLocaleLowerCase("vi");
    const startDate = state.tripStart || "", endDate = state.tripEnd || "", code = state.tripOrderCode || "all";
    const invalidRange = !!(startDate && endDate && startDate > endDate);
    const filtered = list.filter(r => !invalidRange && (!q || Object.values(r).join(" ").toLocaleLowerCase("vi").includes(q)) && (code === "all" || (code === "none" ? !r.orderCode : r.orderCode === code)) && (!startDate || r.pickupDate >= startDate) && (!endDate || r.pickupDate <= endDate));
    const pageSize = 5, pages = Math.max(1, Math.ceil(filtered.length / pageSize));
    state.tripPageIndex = Math.min(state.tripPageIndex || 0, pages - 1);
    const pageStart = filtered.length ? state.tripPageIndex * pageSize : 0;
    const pageRows = filtered.slice(pageStart, pageStart + pageSize);
    const pageTemplate = await loadPageTemplate("orders/trip-management");
    const tabs = types.map(t => `<button type="button" role="tab" aria-selected="${type === t}" class="trip-order-tab ${type === t ? "active" : ""}" data-order-type="${t}">${t}<span>${rows.filter(r => r.orderType === t).length}</span></button>`).join("");
    const codeOptions = orderCodes.map((v, i) => { const value = i === 0 ? "none" : i === 1 ? "all" : v; return `<option value="${value}" ${code === value ? "selected" : ""}>${v}</option>`; }).join("");
    const headers = cols.map(([k, label]) => `<th>${label}</th>`).join("");
    const tableRows = pageRows.map(r => `<tr>${cols.map(([k]) => `<td>${k === "id" ? `<span class="primary-cell">${r[k]}</span>` : escapeHtml(r[k] || "-")}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="11"><div class="empty-state"><b>${invalidRange ? "Khoảng ngày không hợp lệ" : "Không tìm thấy chuyến đi"}</b><p>Thử thay đổi điều kiện lọc.</p></div></td></tr>`;
    const paginationRange = filtered.length ? `${pageStart + 1}–${Math.min(pageStart + pageSize, filtered.length)} / ${filtered.length}` : "0–0 / 0";
    const disabled = value => value ? "disabled" : "";
    const page = pageTemplate.replace("{{tabs}}", tabs).replace("{{codeOptions}}", codeOptions).replace("{{startDate}}", startDate).replace("{{endDate}}", endDate)
        .replace("{{filterError}}", invalidRange ? '<div class="trip-filter-error">Ngày bắt đầu phải nhỏ hơn hoặc bằng ngày kết thúc.</div>' : "")
        .replace("{{typeLabel}}", type.toLocaleLowerCase("vi")).replace("{{resultCount}}", String(filtered.length)).replace("{{searchValue}}", escapeHtml(state.tripSearch || ""))
        .replace("{{headers}}", headers).replace("{{rows}}", tableRows).replace("{{paginationRange}}", paginationRange)
        .replace("{{currentPage}}", String(state.tripPageIndex + 1)).replace("{{pageCount}}", String(pages))
        .replace("{{firstDisabled}}", disabled(state.tripPageIndex === 0)).replace("{{prevDisabled}}", disabled(state.tripPageIndex === 0))
        .replace("{{nextDisabled}}", disabled(state.tripPageIndex >= pages - 1)).replace("{{lastDisabled}}", disabled(state.tripPageIndex >= pages - 1));
    $("#content").innerHTML = heading("Quản lý chuyến đi", "Theo dõi và tra cứu chuyến đi theo từng loại đơn hàng.") + page;
    // Header occupies 20% of the table viewport; the five data rows share the remaining 80% equally.
    if (state.tripRowsResizeObserver) state.tripRowsResizeObserver.disconnect();
    const tripScroll = document.querySelector(".trip-table-card>.table-scroll");
    const tripTable = tripScroll?.querySelector(".trip-table");
    const sizeTripRows = () => {
        if (!tripScroll || !tripTable) return;
        const tableHeight = tripScroll.clientHeight;
        const headHeight = Math.max(1, Math.floor(tableHeight * 0.2));
        const headRow = tripTable.tHead?.rows?.[0];
        if (tripTable.tHead) tripTable.tHead.style.height = `${headHeight}px`;
        if (headRow) headRow.style.height = `${headHeight}px`;
        headRow?.querySelectorAll("th").forEach(cell => { cell.style.height = `${headHeight}px`; });
        const rowHeight = Math.max(1, Math.floor((tableHeight - headHeight) / 5));
        tripTable.querySelectorAll("tbody tr").forEach(row => { row.style.height = `${rowHeight}px`; });
    };
    sizeTripRows();
    if (tripScroll && typeof ResizeObserver !== "undefined") {
        state.tripRowsResizeObserver = new ResizeObserver(sizeTripRows);
        state.tripRowsResizeObserver.observe(tripScroll);
    }
    document.querySelectorAll("[data-order-type]").forEach(b => b.onclick = () => { state.tripOrderType = b.dataset.orderType; state.tripPageIndex = 0; renderTripManagement() });
    $("#applyTripFilters").onclick = () => { state.tripOrderCode = $("#tripOrderCode").value; state.tripStart = $("#tripStart").value; state.tripEnd = $("#tripEnd").value; state.tripPageIndex = 0; renderTripManagement() };
    $("#resetTripFilters").onclick = () => { state.tripOrderCode = "all"; state.tripStart = ""; state.tripEnd = ""; state.tripPageIndex = 0; renderTripManagement() };
    $("#tripSearch").oninput = e => { state.tripSearch = e.target.value; state.tripPageIndex = 0; const pos = e.target.selectionStart; renderTripManagement(); const input = $("#tripSearch"); input.focus(); input.setSelectionRange(pos, pos) };
    $("#tripFirstPage").onclick = () => { state.tripPageIndex = 0; renderTripManagement() };
    $("#tripPrevPage").onclick = () => { state.tripPageIndex = Math.max(0, state.tripPageIndex - 1); renderTripManagement() };
    $("#tripNextPage").onclick = () => { state.tripPageIndex = Math.min(pages - 1, state.tripPageIndex + 1); renderTripManagement() };
    $("#tripLastPage").onclick = () => { state.tripPageIndex = pages - 1; renderTripManagement() };
}
async function renderTracking() {
    const active = orders.filter(o => o.status === "Đang thực hiện" || o.status === "Chờ điều phối");
    const template = await loadPageTemplate("logistics/tracking");
    const page = template.replace("{{inTransitCount}}", String(active.filter(x => x.status === "Đang thực hiện").length)).replace("{{waitingCount}}", String(active.filter(x => x.status === "Chờ điều phối").length));
    $("#content").innerHTML = heading("Theo dõi đơn hàng & lái xe", "Theo dõi tiến độ chuyến, tài xế và các mốc vận hành bằng dữ liệu mẫu.") + page;
    const draw = () => {
        const status = $("#trackingStatus").value;
        const list = active.filter(o => status === "all" || o.status === status);
        $("#trackingRows").innerHTML = list.map(o => `<tr><td><span class="primary-cell">${o.id}</span></td><td>${o.customer}</td><td>${o.route}</td><td>${o.driver}</td><td>${o.date}</td><td><span class="status ${statusClass(o.status)}">${o.status}</span></td><td><button class="btn small" data-track="${o.id}">Xem tiến độ</button></td></tr>`).join("") || `<tr><td colspan="7">Không có chuyến phù hợp.</td></tr>`;
        document.querySelectorAll("[data-track]").forEach(b => b.onclick = () => showTrackingDetail(orders.find(o => o.id === b.dataset.track)));
    };
    $("#trackingStatus").onchange = draw;
    draw();
    if (active[0]) showTrackingDetail(active[0]);
}
async function showTrackingDetail(o) {
    const steps = ["Tiếp nhận đơn", "Chờ điều phối", "Đã phân công lái xe", "Đang vận chuyển", "Giao hàng hoàn tất"];
    const current = o.status === "Chờ điều phối" ? 1 : 3;
    const stepMarkup = steps.map((step, index) => `<div class="timeline-step ${index <= current ? "complete" : ""}"><span class="timeline-dot">${index < current ? "✓" : index + 1}</span><div><b>${step}</b><small>${index < current ? "Đã hoàn tất" : index === current ? "Đang ở bước này" : "Chưa thực hiện"}</small></div></div>`).join("");
    const template = await loadPageTemplate("logistics/tracking-detail", { activateStylesheet: false });
    $("#trackingDetail").innerHTML = template.replace("{{orderId}}", o.id).replace("{{route}}", o.route).replace("{{customer}}", o.customer).replace("{{driver}}", o.driver)
        .replace("{{statusClass}}", statusClass(o.status)).replace("{{status}}", o.status).replace("{{steps}}", stepMarkup)
        .replace("{{date}}", o.date).replace("{{amount}}", money(o.amount)).replace("{{driverCode}}", `DEMO-${o.id.slice(-3)}`);
}
async function renderReports(page) {
    const debt = page === "debt";
    const rows = orders;
    const total = rows.reduce((sum, order) => sum + order.amount, 0);
    const template = await loadPageTemplate("reports/reports");
    const chartBars = [42, 58, 51, 72, 64, 86].map((value, index) => `<div class="bar-wrap"><div class="bar" style="height:${value}%"></div><span class="bar-label">T${index + 1}</span></div>`).join("");
    const tableRows = rows.map(order => `<tr><td><span class="primary-cell">${order.id}</span></td><td>${order.customer}</td><td>${order.date}</td><td>${money(order.amount)}</td><td><span class="status ${statusClass(order.status)}">${order.status}</span></td></tr>`).join("");
    const pageHtml = template.replace("{{totalTitle}}", debt ? "Tổng công nợ" : "Tổng doanh thu").replace("{{totalValue}}", money(debt ? total * .28 : total))
        .replace("{{orderCount}}", String(rows.length)).replace("{{thirdTitle}}", debt ? "Đã thu" : "Đơn hoàn thành")
        .replace("{{thirdValue}}", debt ? money(total * .72) : String(rows.filter(order => order.status === "Hoàn thành").length))
        .replace("{{fourthTitle}}", debt ? "Quá hạn" : "Giá trị trung bình").replace("{{fourthValue}}", debt ? money(total * .08) : money(total / rows.length))
        .replace("{{trendTitle}}", debt ? "công nợ" : "doanh thu").replace("{{chartBars}}", chartBars).replace("{{tableRows}}", tableRows);
    $("#content").innerHTML = heading(debt ? "Báo cáo công nợ" : "Báo cáo doanh thu", "Tổng hợp chỉ số và xu hướng theo kỳ báo cáo; dữ liệu hoàn toàn giả lập.") + pageHtml;
    const update = () => {
        const from = $("#reportFrom").value, to = $("#reportTo").value;
        if (from && to && from > to) { toast("Ngày bắt đầu không được sau ngày kết thúc"); return; }
        const subset = rows.filter(order => (!from || order.date >= from) && (!to || order.date <= to));
        const sum = subset.reduce((value, order) => value + order.amount, 0);
        $("#reportStats").children[0].querySelector(".stat-value").textContent = money(debt ? sum * .28 : sum);
        $("#reportStats").children[1].querySelector(".stat-value").textContent = subset.length;
        $("#reportStats").children[2].querySelector(".stat-value").textContent = debt ? money(sum * .72) : subset.filter(order => order.status === "Hoàn thành").length;
        $("#reportStats").children[3].querySelector(".stat-value").textContent = debt ? money(sum * .08) : money(subset.length ? sum / subset.length : 0);
        toast(`Đã cập nhật báo cáo: ${subset.length} đơn mẫu`);
    };
    $("#runReport").onclick = update;
    $("#resetReport").onclick = () => { $("#reportFrom").value = "2026-12-01"; $("#reportTo").value = "2026-12-13"; update(); };
}
function closeProfile() { const m = $("#profileMenu"); m.hidden = true; $("#profileTrigger").setAttribute("aria-expanded", "false") }
$("#profileTrigger").addEventListener("click", () => { const m = $("#profileMenu"); m.hidden = !m.hidden; $("#profileTrigger").setAttribute("aria-expanded", String(!m.hidden)) });
$("#brandHome").addEventListener("click", () => navigate("dashboard"));
document.addEventListener("click", e => { if (!e.target.closest(".profile-wrap")) closeProfile() });
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeProfile(); closeMobile() } });
function closeMobile() { if (window.innerWidth <= 720) { $("#sidebar").classList.remove("mobile-open"); $("#scrim").classList.remove("show") } }
$("#menuToggle").addEventListener("click", () => { if (window.innerWidth <= 720) { $("#sidebar").classList.add("mobile-open"); $("#scrim").classList.add("show") } else { document.body.classList.toggle("sidebar-collapsed"); $("#menuToggle").setAttribute("aria-expanded", String(!document.body.classList.contains("sidebar-collapsed"))) } });
$("#closeSidebar").onclick = closeMobile; $("#scrim").onclick = closeMobile;
renderNav(); renderPage();
