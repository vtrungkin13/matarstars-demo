// Extracted from the original app.js; classic-script globals are intentionally shared.
const uploadFileRows = [
    { file: "Mau_don_hang_demo.xlsx", batch: "BATCH-DEMO-001" },
    { file: "Danh_sach_don_demo.xlsx", batch: "BATCH-DEMO-002" }
];

async function renderUploadModule() {
    const orderColumns = ["id_excel", "id_don_tong", "id_don_hang", "cung_duong", "bien_so_xe", "ma_lenh", "muc_dich_chuyen_di", "ten_khach_hang", "loai_khach_hang", "ngay_du_kien_lay_hang", "tong_doanh_thu", "tong_phu_phi", "tien_lai", "tien_hoa_hong", "tien_vat", "ten_thau_phu", "loai_don"];
    const fileRows = uploadFileRows.map(r => `<tr><td>${mdmSafe(r.file)}</td><td>${mdmSafe(r.batch)}</td></tr>`).join("");
    const template = await loadPageTemplate("logistics/upload-module");
    const orderHeaders = orderColumns.map(column => `<th>${column}</th>`).join("");
    const page = template.replace("{{fileCount}}", String(uploadFileRows.length)).replace("{{fileRows}}", fileRows || '<tr><td colspan="2" class="empty-cell">Chưa có file</td></tr>').replace("{{orderColumns}}", orderHeaders);
    $("#content").innerHTML = heading("Upload và gán đơn hàng", "Nhập dữ liệu đơn hàng theo tệp Excel, theo dõi batch đã tải và danh sách đơn được nhận diện.", `<span class="demo-pill"><i></i> DEMO · MOCK</span>`) + page;    const file = $("#orderUploadFile");
    file.onchange = () => $("#orderUploadStatus").textContent = file.files[0]?.name || "Chưa chọn tệp.";
    $("#orderUploadAction").onclick = () => {
        if (!file.files[0]) { toast("Hãy chọn tệp Excel trước"); return; }
        uploadFileRows.unshift({ file: file.files[0].name, batch: `BATCH-DEMO-${String(uploadFileRows.length + 1).padStart(3, "0")}` });
        renderUploadModule(); toast("Đã ghi nhận metadata file trong demo; chưa upload máy chủ");
    };
    $("#orderTemplateAction").onclick = () => {
        const csv = "id_excel,id_don_tong,id_don_hang,cung_duong,bien_so_xe,ma_lenh,muc_dich_chuyen_di,ten_khach_hang,loai_khach_hang,ngay_du_kien_lay_hang,tong_doanh_thu,tong_phu_phi,tien_lai,tien_hoa_hong,tien_vat,ten_thau_phu,loai_don\n";
        const a = document.createElement("a"), url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" })); a.href = url; a.download = "matarstars-order-template-demo.csv"; a.click(); URL.revokeObjectURL(url); toast("Đã tạo file mẫu CSV demo");
    };
    $("#uploadFileTìm kiếm").oninput = e => { const q = e.target.value.toLocaleLowerCase("vi"); document.querySelectorAll("#uploadFileRows tr").forEach(r => r.hidden = !r.textContent.toLocaleLowerCase("vi").includes(q)); };
    $("#uploadOrderTìm kiếm").oninput = e => { const q = e.target.value.toLocaleLowerCase("vi"); document.querySelectorAll("#uploadOrderRows tr").forEach(r => r.hidden = !r.textContent.toLocaleLowerCase("vi").includes(q)); };
}


