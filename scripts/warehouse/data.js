// Extracted from the original app.js; classic-script globals are intentionally shared.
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
