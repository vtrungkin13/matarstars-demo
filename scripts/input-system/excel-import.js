// Extracted from the original app.js; classic-script globals are intentionally shared.
const excelImportFiles = [
    { file: "Excel_2020_model_demo.xlsx", batch: "EX20-DEMO-001", created: "2026-12-10", format: "Excel 2020" },
    { file: "Excel_2019_revenue_demo.xlsx", batch: "EX19-DEMO-001", created: "2026-12-11", format: "Excel 2019" }
];


async function renderExcelImport() {
    const orderColumns = ["id_excel", "id_don_tong", "id_don_hang", "cung_duong", "bien_so_xe", "ma_lenh", "muc_dich_chuyen_di", "ten_khach_hang", "loai_khach_hang", "ngay_du_kien_lay_hang", "tong_doanh_thu", "tong_phu_phi", "tien_lai", "tien_hoa_hong", "tien_vat", "ten_thau_phu", "loai_don"];
    const fileRows = excelImportFiles.map(r => `<tr><td>${mdmSafe(r.file)}</td><td>${mdmSafe(r.batch)}</td><td>${mdmSafe(r.created)}</td></tr>`).join("");
    const template = await loadPageTemplate("input-system/excel-import");
    const orderHeaders = orderColumns.map(column => `<th>${column}</th>`).join("");
    const page = template.replace("{{fileCount}}", String(excelImportFiles.length)).replace("{{fileRows}}", fileRows || '<tr><td colspan="3" class="empty-cell">Chưa có file</td></tr>').replace("{{orderColumns}}", orderHeaders);
    $("#content").innerHTML = heading("Hệ thống nhập liệu", "Tiếp nhận bảng tính theo hai định dạng doanh thu và model xe.", `<span class="demo-pill"><i></i> DEMO · MOCK</span>`) + page;    for (const year of ["2020", "2019"]) {
        const input = $(`#excel${year}File`);
        input.onchange = () => $(`#excel${year}Status`).textContent = input.files[0]?.name || "Chưa chọn tệp.";
        document.querySelector(`[data-excel-upload="${year}"]`).onclick = () => {
            if (!input.files[0]) { toast("Hãy chọn tệp Excel trước"); return; }
            excelImportFiles.unshift({ file: input.files[0].name, batch: `EX${year}-DEMO-${String(excelImportFiles.length + 1).padStart(3,"0")}`, created: new Date().toISOString().slice(0,10), format: `Excel ${year}` });
            renderExcelImport(); toast(`Đã ghi nhận file ${year} trong demo; chưa upload máy chủ`);
        };
    }
    $("#excelFileTìm kiếm").oninput=e=>{const q=e.target.value.toLocaleLowerCase("vi");document.querySelectorAll("#excelFileRows tr").forEach(r=>r.hidden=!r.textContent.toLocaleLowerCase("vi").includes(q));};
    $("#excelOrderTìm kiếm").oninput=e=>{const q=e.target.value.toLocaleLowerCase("vi");document.querySelectorAll("#excelOrderRows tr").forEach(r=>r.hidden=!r.textContent.toLocaleLowerCase("vi").includes(q));};
}

