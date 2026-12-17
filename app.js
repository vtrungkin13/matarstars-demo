// Extracted from the original app.js; classic-script globals are intentionally shared.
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

renderNav(); renderPage();
