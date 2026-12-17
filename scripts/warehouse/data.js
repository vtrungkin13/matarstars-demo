// Extracted from the original app.js; classic-script globals are intentionally shared.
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
