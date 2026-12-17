// Extracted from the original app.js; classic-script globals are intentionally shared.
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
