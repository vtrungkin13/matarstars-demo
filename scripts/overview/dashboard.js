// Extracted from the original app.js; classic-script globals are intentionally shared.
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
