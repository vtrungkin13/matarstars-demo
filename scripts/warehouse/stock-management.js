// Extracted from the original app.js; classic-script globals are intentionally shared.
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
function updateSelection() {
    const selectedItem = getWarehouseBalanceRows().find(r => r.code === selectedStockOutItem && r.quantity > 0);
    const summary = $("#stockOutSelectedSummary");
    const quantityInput = $("#stockOutQuantity");

    document.querySelectorAll('input[name="stockOutItem"]').forEach(input => {
        input.checked = Boolean(selectedItem && input.value === selectedItem.code);
    });

    if (!selectedItem) {
        selectedStockOutItem = "";
        summary.textContent = "Chưa chọn vật tư.";
        quantityInput.removeAttribute("max");
        quantityInput.value = "";
        return;
    }

    summary.textContent = `Đã chọn: ${selectedItem.name} (${selectedItem.code}) — số lượng còn lại: ${selectedItem.quantity}.`;
    quantityInput.max = String(selectedItem.quantity);
    if (quantityInput.value && Number(quantityInput.value) > selectedItem.quantity) {
        quantityInput.value = String(selectedItem.quantity);
    }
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
