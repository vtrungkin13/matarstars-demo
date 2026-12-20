// Load JSON fixtures before the classic-script modules that consume them.
const dataFiles = {
    drivers: "./data/orders/drivers.json",
    orders: "./data/orders/orders.json",
    tripMockOrders: "./data/orders/trip-orders.json",
    inventory: "./data/warehouse/inventory.json",
    warehouseItems: "./data/warehouse/items.json",
    stockInRows: "./data/warehouse/stock-in.json",
    stockOutRows: "./data/warehouse/stock-out.json",
    mdmData: "./data/catalog/master-data.json",
    maintenanceRows: "./data/fleet/maintenance.json",
    uploadFileRows: "./data/logistics/upload-files.json",
    excelImportFiles: "./data/input-system/excel-import-files.json",
    dashboardMonths: "./data/overview/dashboard-months.json",
    reportChartBars: "./data/reports/chart-bars.json"
};

const scriptFiles = [
    "scripts/core/app-shell.js",
    "scripts/warehouse/data.js",
    "scripts/core/table-components.js",
    "scripts/overview/dashboard.js",
    "scripts/catalog/mdm.js",
    "scripts/logistics/upload.js",
    "scripts/input-system/excel-import.js",
    "scripts/fleet/maintenance.js",
    "scripts/warehouse/stock-management.js",
    "scripts/orders/online-entry.js",
    "scripts/orders/sub-order-entry.js",
    "scripts/orders/trip-management.js",
    "scripts/logistics/tracking.js",
    "scripts/reports/reports.js",
    "app.js"
];

function loadClassicScript(path) {
    return new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = `./${path}`;
        script.onload = resolve;
        script.onerror = () => reject(new Error(`Kh\u00f4ng th\u1ec3 t\u1ea3i JavaScript: ${path}`));
        document.body.appendChild(script);
    });
}

async function bootstrapApplication() {
    try {
        const entries = await Promise.all(Object.entries(dataFiles).map(async ([key, url]) => {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`Không thể tải dữ liệu ${url}: HTTP ${response.status}`);
            return [key, await response.json()];
        }));

        Object.assign(window, Object.fromEntries(entries));

        for (const path of scriptFiles) await loadClassicScript(path);
    } catch (error) {
        console.error("Kh\u00f4ng th\u1ec3 kh\u1edfi t\u1ea1o \u1ee9ng d\u1ee5ng demo:", error);
        const content = document.querySelector("#content");
        if (content) {
            content.textContent = "Kh\u00f4ng th\u1ec3 t\u1ea3i d\u1eef li\u1ec7u demo. Vui l\u00f2ng ch\u1ea1y website qua HTTP server v\u00e0 ki\u1ec3m tra c\u00e1c file trong th\u01b0 m\u1ee5c data/.";
        }
    }
}

bootstrapApplication();
