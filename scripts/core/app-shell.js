// Extracted from the original app.js; classic-script globals are intentionally shared.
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

function closeProfile() { const m = $("#profileMenu"); m.hidden = true; $("#profileTrigger").setAttribute("aria-expanded", "false") }
$("#profileTrigger").addEventListener("click", () => { const m = $("#profileMenu"); m.hidden = !m.hidden; $("#profileTrigger").setAttribute("aria-expanded", String(!m.hidden)) });
$("#brandHome").addEventListener("click", () => navigate("dashboard"));
document.addEventListener("click", e => { if (!e.target.closest(".profile-wrap")) closeProfile() });
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeProfile(); closeMobile() } });
function closeMobile() { if (window.innerWidth <= 720) { $("#sidebar").classList.remove("mobile-open"); $("#scrim").classList.remove("show") } }
$("#menuToggle").addEventListener("click", () => { if (window.innerWidth <= 720) { $("#sidebar").classList.add("mobile-open"); $("#scrim").classList.add("show") } else { document.body.classList.toggle("sidebar-collapsed"); $("#menuToggle").setAttribute("aria-expanded", String(!document.body.classList.contains("sidebar-collapsed"))) } });
$("#closeSidebar").onclick = closeMobile; $("#scrim").onclick = closeMobile;
