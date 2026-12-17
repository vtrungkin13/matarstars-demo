// Extracted from the original app.js; classic-script globals are intentionally shared.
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
