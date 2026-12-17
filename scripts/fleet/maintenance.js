// Extracted from the original app.js; classic-script globals are intentionally shared.
const maintenanceRows = [
    { id:"BD-0001", date:"2026-12-02", tractor:"51D-128.45", plate:"51D-128.45", purpose:"Bảo dưỡng", item:"Lọc dầu động cơ", itemCode:"VT-002", km:125000, content:"Thay lọc dầu và kiểm tra hệ thống phanh", note:"Vật tư minh họa", quantity:1, price:450000, vat:10, total:495000, recall:"2027-03-02", totalKm:5000, supplier:"Nhà cung cấp mẫu A", repairShop:"Gara mẫu 1" },
    { id:"BD-0002", date:"2026-11-18", tractor:"51D-236.18", plate:"51D-236.18", purpose:"Sửa chữa", item:"Dây curoa", itemCode:"VT-014", km:98200, content:"Kiểm tra và thay dây curoa", note:"Vật tư thay thế", quantity:1, price:780000, vat:10, total:858000, recall:"2027-05-18", totalKm:8000, supplier:"Nhà cung cấp mẫu B", repairShop:"Cơ sở sửa chữa mẫu" },
    { id:"BD-0003", date:"2026-10-29", tractor:"50H-091.27", plate:"50H-091.27", purpose:"Thay thế", item:"Bóng đèn pha", itemCode:"VT-021", km:76500, content:"Thay bóng đèn pha bên trái", note:"Vật tư minh họa", quantity:2, price:160000, vat:8, total:345600, recall:"2027-04-29", totalKm:6000, supplier:"Nhà cung cấp mẫu C", repairShop:"Gara mẫu 2" }
];


async function renderMaintenance() {
    const columns = [["id","Mã bảo dưỡng"],["date","Ngày"],["tractor","Mã đầu kéo"],["plate","Biển số xe (nhãn gốc chưa rõ)"],["purpose","Mục đích"],["item","Tên vật tư"],["itemCode","Mã số vật tư"],["km","Số KM"],["content","Nội dung"],["note","Ghi chú vật tư"],["purpose","Mục đích (cột lặp trên giao diện gốc)"],["quantity","Số lượng"],["price","Đơn giá"],["vat","VAT (%)"],["recall","Ngày thu hồi/thay thế"],["totalKm","Tổng số KM sử dụng"],["supplier","Nhà cung cấp"],["repairShop","Nơi sửa chữa"]];
    const template = await loadPageTemplate("fleet/maintenance");
    $("#content").innerHTML = heading("Bảo dưỡng sửa chữa", "Theo dõi lịch sử bảo dưỡng, sử dụng phương tiện, vật tư và chi phí sửa chữa.", `<span class="demo-pill"><i></i> DỮ LIỆU DEMO</span>`) + template;
    $("#maintenanceCount").textContent = maintenanceRows.length;
    $("#maintenanceHeaders").innerHTML = columns.map(([,label])=>`<th>${label}</th>`).join("") + "<th>Thao tác</th>";
    const renderRows = () => {
        const rows = maintenanceRows.map((r,i)=>`<tr>${columns.map(([k])=>`<td>${k==="price"||k==="total"?Number(r[k]).toLocaleString("vi-VN"):mdmSafe(r[k])}</td>`).join("")}<td><button class="row-action" data-maint-view="${i}">Xem</button><button class="row-action" data-maint-delete="${i}">Xóa</button></td></tr>`).join("");
        $("#maintenanceRows").innerHTML = rows || `<tr><td colspan="${columns.length+1}" class="empty-cell">Không có dữ liệu</td></tr>`;
        $("#maintenanceCount").textContent = maintenanceRows.length;
        document.querySelectorAll("[data-maint-view]").forEach(b=>b.onclick=()=>{const r=maintenanceRows[Number(b.dataset.maintView)];toast(`${r.id}: ${r.plate} | ${r.purpose} | ${r.content}`)});
        document.querySelectorAll("[data-maint-delete]").forEach(b=>b.onclick=()=>{maintenanceRows.splice(Number(b.dataset.maintDelete),1);renderRows();toast("Đã xóa bản ghi mẫu")});
    };
    $("#maintenanceVehicles").innerHTML = [...new Set(drivers.map(d=>d.vehicle))].map(v=>`<option value="${mdmSafe(v)}">`).join("");
    renderRows();
    const updateTotal=()=>{const f=$("#maintenanceForm");const q=Number(f.elements.quantity.value||0),p=Number(f.elements.price.value||0),v=Number(f.elements.vat.value||0);$("#maintenanceTotal").value=Math.round(q*p*(1+v/100)).toLocaleString("vi-VN")};
    ["#maintenancePrice","#maintenanceVat"].forEach(sel=>$(sel).oninput=updateTotal);$("#maintenanceForm").elements.quantity.oninput=updateTotal;
    $("#maintenanceTìm kiếm").oninput=e=>{const q=e.target.value.toLocaleLowerCase("vi");document.querySelectorAll("#maintenanceRows tr").forEach(tr=>tr.hidden=!tr.textContent.toLocaleLowerCase("vi").includes(q))};
    $("#maintenanceForm").onsubmit=e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;const d=Object.fromEntries(new FormData(e.currentTarget).entries());const q=Number(d.quantity),p=Number(d.price),v=Number(d.vat);maintenanceRows.unshift({id:`BD-${String(maintenanceRows.length+1).padStart(4,"0")}`,date:d.date,tractor:d.tractor,plate:d.tractor,purpose:d.purpose,item:d.item,itemCode:d.itemCode,km:Number(d.km),content:d.content,note:d.note,quantity:q,price:p,vat:v,total:Math.round(q*p*(1+v/100)),recall:d.recall,totalKm:Number(d.totalKm),supplier:d.supplier,repairShop:d.repairShop});renderRows();e.currentTarget.reset();updateTotal();toast("Đã tạo bản ghi bảo dưỡng mẫu")};
}

async function renderMaintenanceReport() {
    const reportTypes=[{id:"all",title:"Xuất Excel toàn bộ dữ liệu bảo dưỡng",fields:[]},{id:"plate",title:"Xuất báo cáo theo biển số xe",fields:["plate"]},{id:"purpose",title:"Xuất báo cáo theo mục đích",fields:["purpose"]},{id:"both",title:"Xuất báo cáo theo mục đích và biển số xe",fields:["purpose","plate"]}];
    const dates=()=>`<label class="online-entry-field"><span>Từ ngày *</span><input type="date" name="start" required></label><label class="online-entry-field"><span>Đến ngày *</span><input type="date" name="end" required></label>`;
    const extra=(fields)=>fields.map(f=>f==="plate"?`<label class="online-entry-field"><span>Biển số xe</span><input name="plate" list="reportVehicles" placeholder="Chọn hoặc nhập biển số xe"></label>`:`<label class="online-entry-field"><span>Mục đích</span><select name="purpose"><option value="">Tất cả mục đích</option><option>Bảo dưỡng</option><option>Sửa chữa</option><option>Thay thế</option></select></label>`).join("");
    const template = await loadPageTemplate("fleet/maintenance-report");
    const tableHeaders = ["Mã bảo dưỡng","Ngày","Mã đầu kéo","Biển số xe (nhãn gốc chưa rõ)","Mục đích","Tên vật tư","Mã số vật tư","Số KM","Nội dung","Ghi chú vật tư","Mục đích (cột lặp)","Số lượng","Đơn giá","VAT","Thành tiền"].map(h=>`<th>${h}</th>`).join("");
    const reportCards = reportTypes.map(t=>`<section class="panel maintenance-report-card"><div class="panel-head"><div><h2 class="panel-title">${t.title}</h2><p class="panel-subtitle">Bắt buộc nhập Từ ngày và Đến ngày.</p></div></div><form class="online-entry-form" data-maint-report="${t.id}"><div class="online-entry-grid">${dates()}${extra(t.fields)}</div><div class="online-entry-actions"><button class="btn primary" type="submit">XUẤT CSV (DEMO)</button></div></form></section>`).join("");
    const page = template
        .replace("{{vehicleOptions}}", [...new Set(drivers.map(d=>d.vehicle))].map(v=>`<option value="${mdmSafe(v)}">`).join(""))
        .replace("{{tableHeaders}}", tableHeaders)
        .replace("{{reportCards}}", reportCards);
    $("#content").innerHTML=heading("Báo cáo bảo dưỡng sửa chữa","Tra cứu bản ghi và xuất báo cáo theo khoảng ngày, biển số xe và mục đích.",`<span class="demo-pill"><i></i> DỮ LIỆU DEMO</span>`)+page;
    const renderRows=(q="")=>{const filtered=maintenanceRows.filter(r=>!q||Object.values(r).join(" ").toLocaleLowerCase("vi").includes(q));$("#maintenanceReportRows").innerHTML=filtered.map(r=>`<tr>${[r.id,r.date,r.tractor,r.plate,r.purpose,r.item,r.itemCode,r.km,r.content,r.note,r.purpose,r.quantity,r.price,r.vat,r.total].map(v=>`<td>${mdmSafe(v)}</td>`).join("")}</tr>`).join("")||`<tr><td colspan="15" class="empty-cell">Không tìm thấy bản ghi phù hợp</td></tr>`};
    renderRows();$("#maintenanceReportSearch").oninput=e=>renderRows(e.target.value.toLocaleLowerCase("vi"));
    document.querySelectorAll("[data-maint-report]").forEach(form=>form.onsubmit=e=>{e.preventDefault();if(!form.reportValidity())return;const d=Object.fromEntries(new FormData(form).entries());if(d.start>d.end){toast("Ngày bắt đầu không được sau ngày kết thúc");return}const subset=maintenanceRows.filter(r=>r.date>=d.start&&r.date<=d.end&&(!d.plate||r.plate===d.plate)&&(!d.purpose||r.purpose===d.purpose));const headers=["Mã bảo dưỡng","date","Mã đầu kéo","vehicle_plate","purpose","Tên vật tư","Mã số vật tư","km","Nội dung","Ghi chú vật tư","quantity","Đơn giá","vat","amount"];const csv=[headers.join(","),...subset.map(r=>headers.map(k=>`"${String(r[k]??"").replace(/"/g,'""')}"`).join(","))].join("\r\n");const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`bao-cao-bao-duong-${d.start}-${d.end}.csv`;a.click();URL.revokeObjectURL(url);toast(`Đã tạo CSV demo: ${subset.length} bản ghi`) });
}

