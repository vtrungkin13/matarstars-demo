// Extracted from the original app.js; classic-script globals are intentionally shared.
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
