// Extracted from the original app.js; classic-script globals are intentionally shared.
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
