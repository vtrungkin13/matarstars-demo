// Extracted from the original app.js; classic-script globals are intentionally shared.
async function renderOnlineEntry() {
    const types = ["Đơn CTY", "Khách lẻ", "Cứu hộ", "Đơn phụ"];
    const type = state.onlineOrderType || types[0];
    const tabs = types.map(t => `<button type="button" role="tab" aria-selected="${type === t}" class="trip-order-tab ${type === t ? "active" : ""}" data-online-type="${t}">${t}</button>`).join("");
    const pageTemplate = await loadPageTemplate("orders/online-entry");
    $("#content").innerHTML = heading("Nhập đơn online", "Chọn loại đơn cần nhập. Các đơn CTY, khách lẻ và cứu hộ dùng quy trình 3 bước như bản gốc.") + pageTemplate.replace("{{tabs}}", tabs);
    if (type === "Đơn phụ") {
        $("#content").innerHTML = heading("Nhập đơn online", "Chọn loại đơn cần nhập. Các đơn CTY, khách lẻ và cứu hộ dùng quy trình 3 bước như bản gốc.") + `<div class="trip-order-tabs online-order-tabs" role="tablist" aria-label="Loại đơn nhập online">${tabs}</div><div id="subOrderPage"></div>`;
        document.querySelectorAll("[data-online-type]").forEach(button => button.onclick = () => { state.onlineOrderType = button.dataset.onlineType; state.onlineWizardStep = 0; state.onlineSelectedDrivers = []; state.onlineSelectedVehicle = ""; state.subOrderFormOpen = false; renderOnlineEntry(); });
        renderSubOrderEntry();
        return;
    }

    const isCompany = type === "Đơn CTY", isRetail = type === "Khách lẻ";
    const customerType = isCompany ? "CTY" : isRetail ? "Khach Le" : "Cuu Ho";
    const purpose = isCompany || isRetail ? "Cho Hang" : "Cuu Ho";
    const step = Math.max(0, Math.min(2, state.onlineWizardStep || 0));
    const vehicles = [...new Set(drivers.map(d => d.vehicle))];
    const orderId = state.onlineOrderId || (state.onlineOrderId = `DH-${String(Date.now()).slice(-8)}`);
    const stepLabels = ["Lựa chọn lái xe", "Lựa chọn phương tiện", "Nhập thông tin đơn hàng"];
    const stepper = `<div class="online-stepper">${stepLabels.map((s,i)=>`<div class="online-step ${i===step?"current":i<step?"done":""}"><span>${i<step?"✓":i+1}</span><b>${s}</b></div>`).join("")}</div>`;
    const baseInfo = `<div class="online-base-fields"><label class="online-entry-field"><span>Mã ID đơn hàng <em>*</em></span><input id="onlineOrderId" value="${orderId}" required></label><label class="online-entry-field"><span>Loại khách hàng <em>*</em></span><input value="${customerType}" readonly></label><label class="online-entry-field"><span>Mục đích đơn hàng <em>*</em></span><input value="${purpose}" readonly></label><label class="online-check-field"><input id="onlineShowCar" type="checkbox" ${state.onlineShowCar?"checked":""}><span>Hiển thị thông tin xe (show_car)</span></label></div>`;
    let stepContent = "";
    if (step === 0) {
        const activeDrivers = drivers.filter(d=>d.status==="Đang hoạt động");
        stepContent = `<div class="online-step-heading"><h3>Bước 1: Lựa chọn lái xe</h3><p>Tìm kiếm và chọn tối đa 3 lái xe. Có thể chọn nhiều dòng trong bảng.</p></div><div class="online-table-toolbar"><input id="driverTìm kiếm" type="search" placeholder="Tìm theo mã, tên, số điện thoại, biển số..." aria-label="Tìm lái xe"><span class="online-selection-count" id="driverCount">Đã chọn ${state.onlineSelectedDrivers.length}/3 lái xe</span></div><div class="table-scroll online-select-table-wrap"><table class="online-select-table"><thead><tr><th>Chọn</th><th>Mã lái xe</th><th>Họ và tên</th><th>Số điện thoại</th><th>Biển số xe</th><th>Loại xe</th><th>Trạng thái</th></tr></thead><tbody id="driverSelectRows">${activeDrivers.map(d=>`<tr data-search="${[d.id,d.name,d.phone,d.vehicle,d.type,d.status].join(" ").toLowerCase()}"><td><input type="checkbox" name="onlineDriver" value="${d.id}" aria-label="Chọn ${d.name}" ${state.onlineSelectedDrivers.includes(d.id)?"checked":""}></td><td>${d.id}</td><td><strong>${d.name}</strong></td><td>${d.phone}</td><td>${d.vehicle}</td><td>${d.type}</td><td><span class="status-pill status-active">${d.status}</span></td></tr>`).join("")||'<tr><td colspan="7" class="empty-cell">Không có lái xe đang hoạt động</td></tr>'}</tbody></table></div>`;
    } else if (step === 1) {
        stepContent = `<div class="online-step-heading"><h3>Bước 2: Lựa chọn phương tiện</h3><p>Tìm kiếm phương tiện và chọn một dòng trong bảng.</p></div><div class="online-table-toolbar"><input id="vehicleTìm kiếm" type="search" placeholder="Tìm theo biển số hoặc loại xe..." aria-label="Tìm phương tiện"><span class="online-selection-count" id="vehicleSelectedLabel">${state.onlineSelectedVehicle?`Đã chọn: ${state.onlineSelectedVehicle}`:"Chưa chọn phương tiện"}</span></div><div class="table-scroll online-select-table-wrap"><table class="online-select-table"><thead><tr><th>Chọn</th><th>Biển số xe</th><th>Loại phương tiện</th><th>Lái xe đang phụ trách</th></tr></thead><tbody id="vehicleSelectRows">${vehicles.map(v=>{const assigned=drivers.filter(d=>d.vehicle===v);return `<tr data-search="${[v,...assigned.map(d=>d.type),...assigned.map(d=>d.name)].join(" ").toLowerCase()}"><td><input type="radio" name="onlineVehicle" value="${v}" aria-label="Chọn xe ${v}" ${state.onlineSelectedVehicle===v?"checked":""}></td><td><strong>${v}</strong></td><td>${assigned[0]?.type||"Phương tiện"}</td><td>${assigned.map(d=>d.name).join(", ")||"Chưa phân công"}</td></tr>`}).join("")}</tbody></table></div>`;
    } else {
        const common = [["Mã lệnh","text","Nhập mã lệnh"],["Ngày dự kiến lấy hàng","date",""],["Nơi lấy hàng","text","Nhập địa chỉ lấy hàng"],["Nơi trả hàng","text","Nhập địa chỉ trả hàng"],["Cung đường","text","Nhập cung đường"]];
        const specific = isCompany
            ? [["Tên khách hàng công ty","text","Nhập tên công ty"],["Người liên hệ","text","Nhập người liên hệ"],["Số điện thoại liên hệ","tel","Nhập số điện thoại"]]
            : isRetail
                ? [["Tên khách hàng","text","Nhập tên khách hàng"],["Số điện thoại","tel","Nhập số điện thoại"],["Nhóm khách lẻ","select",["Khách lẻ","Khách lẻ thường xuyên"]]]
                : [["Tên người yêu cầu","text","Nhập tên người yêu cầu"],["Số điện thoại","tel","Nhập số điện thoại"],["Biển số xe cần cứu hộ","text","Nhập biển số xe"],["Loại sự cố","text","Mô tả tình trạng xe"]];
        const fields = [...specific,...common];
        stepContent = `<div class="online-step-heading"><h3>Bước 3: Nhập thông tin đơn hàng</h3><p>Nhập thông tin khách hàng và thông tin vận chuyển tương ứng với loại đơn.</p></div><div class="online-entry-grid">${fields.map(([label,inputType,placeholder])=>`<label class="online-entry-field"><span>${label}${["Tên khách hàng công ty","Tên khách hàng","Tên người yêu cầu","Ngày dự kiến lấy hàng","Nơi lấy hàng"].includes(label)?" *":""}</span>${inputType==="select"?`<select name="${label}">${placeholder.map(v=>`<option>${v}</option>`).join("")}</select>`:`<input name="${label}" type="${inputType}" ${placeholder?`placeholder="${placeholder}"`:""} ${["Tên khách hàng công ty","Tên khách hàng","Tên người yêu cầu","Ngày dự kiến lấy hàng","Nơi lấy hàng"].includes(label)?"required":""}>`}</label>`).join("")}<label class="online-entry-field online-entry-wide"><span>Ghi chú</span><textarea name="Ghi chú" rows="3" placeholder="Thông tin bổ sung (nếu có)"></textarea></label></div>`;
    }
    const backButton = step > 0 ? '<button type="button" class="btn" id="onlineBack">Quay lại</button>' : "";
    const nextButton = step < 2 ? '<button type="button" class="btn primary" id="onlineNext">Tiếp tục →</button>' : '<button type="submit" class="btn primary">＋ Tạo đơn</button>';
    const orderPage = pageTemplate.replace("{{tabs}}", tabs).replace("{{type}}", type).replace("{{baseInfo}}", baseInfo).replace("{{stepper}}", stepper).replace("{{stepContent}}", stepContent).replace("{{backButton}}", backButton).replace("{{nextButton}}", nextButton);
    $("#content").innerHTML = heading("Nhập đơn online", "Chọn loại đơn cần nhập. Các đơn CTY, khách lẻ và cứu hộ dùng quy trình 3 bước như bản gốc.") + orderPage;
    document.querySelectorAll("[data-online-type]").forEach(button => button.onclick = () => {
        state.onlineOrderType = button.dataset.onlineType;
        state.onlineWizardStep = 0;
        state.onlineSelectedDrivers = [];
        state.onlineSelectedVehicle = "";
        state.subOrderFormOpen = false;
        renderOnlineEntry();
    });
    $("#onlineOrderId").onchange = e => state.onlineOrderId = e.target.value;
    $("#onlineShowCar").onchange = e => state.onlineShowCar = e.target.checked;
    const filterSelectRows = (inputId, rowsId) => { const input=$("#"+inputId); if(!input)return; input.oninput=()=>{const q=input.value.trim().toLocaleLowerCase("vi"); $("#"+rowsId)?.querySelectorAll("tr[data-search]").forEach(row=>row.hidden=!row.dataset.search.includes(q));}; };
    filterSelectRows("driverTìm kiếm","driverSelectRows");
    filterSelectRows("vehicleTìm kiếm","vehicleSelectRows");
    document.querySelectorAll('input[name="onlineDriver"]').forEach(input=>input.onchange=()=>{
        const selected=[...document.querySelectorAll('input[name="onlineDriver"]:checked')].map(x=>x.value);
        if(selected.length>3){input.checked=false;toast("Chỉ được chọn tối đa 3 lái xe");return;}
        state.onlineSelectedDrivers=selected;
        $("#driverCount").textContent=`Đã chọn ${selected.length}/3 lái xe`;
    });
    document.querySelectorAll('input[name="onlineVehicle"]').forEach(input=>input.onchange=()=>{state.onlineSelectedVehicle=input.value; const label=$("#vehicleSelectedLabel"); if(label)label.textContent=`Đã chọn: ${input.value}`;});
    $("#onlineBack")?.addEventListener("click",()=>{state.onlineWizardStep=step-1;renderOnlineEntry()});
    $("#onlineNext")?.addEventListener("click",()=>{
        if(step===0) state.onlineOrderId=$("#onlineOrderId").value.trim();
        if(!state.onlineOrderId){toast("Vui lòng nhập mã ID đơn hàng");return;}
        if(step===1&&!state.onlineSelectedVehicle){toast("Vui lòng lựa chọn phương tiện");return;}
        state.onlineWizardStep=step+1;renderOnlineEntry();
    });
    $("#onlineOrderForm").onsubmit=event=>{event.preventDefault();if(!event.currentTarget.reportValidity())return;toast(`Đã ghi nhận tạo ${type} ${state.onlineOrderId} (demo)`);state.onlineWizardStep=0;state.onlineSelectedDrivers=[];state.onlineSelectedVehicle="";};
}
