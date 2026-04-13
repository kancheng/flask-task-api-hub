# DevTask Hub（flask-task-api-hub）

以 **Flask RESTful API + MariaDB** 為後端，並以 **Vue、Angular、React** 各做一套相同功能的任務管理前端，示範前後端分離與多框架串接同一 API。

## 專案結構

| 目錄 | 說明 |
|------|------|
| `database/schema.sql` | 建立 `devtask_hub` 資料庫、`categories` / `tasks` 表與預設分類 |
| `backend-flask/` | Flask 後端（`/api/categories`、`/api/tasks`，含 `/api/tasks/stats` 儀表板統計） |
| `frontend-vue/` | Vue 3 + Vite（預設開發埠 `5173`） |
| `frontend-react/` | React + Vite（預設開發埠 `5174`） |
| `frontend-angular/` | Angular 19（預設開發埠 `4200`） |

## 環境需求

- XAMPP（MariaDB / MySQL）已啟動
- Python 3.10+（建議使用虛擬環境）
- Node.js 20+（含 npm）

## 1. 資料庫

1. 啟動 XAMPP 的 **MySQL/MariaDB**。
2. 以 phpMyAdmin 或 CLI 執行：

   `database/schema.sql`

## 2. 後端 Flask

```bash
cd backend-flask
copy .env.example .env
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

API 根路徑：`http://127.0.0.1:5000/api`

- `GET /api/health` — 健康檢查
- 分類：`GET|POST /api/categories`、`PUT|DELETE /api/categories/<id>`
- 任務：`GET|POST /api/tasks`、`GET|PUT|DELETE /api/tasks/<id>`
- 查詢參數：`?status=`、`?priority=`、`?category_id=`
- 儀表板：`GET /api/tasks/stats`

成功回應格式：`{ "success": true, "data": ... }`（可含 `message`）。

請依本機修改 `.env` 內 `DB_USER`、`DB_PASSWORD` 等。

## 3. 前端（擇一或全部）

請先啟動後端，再開前端。API 位址預設為 `http://127.0.0.1:5000/api`。

### Vue

```bash
cd frontend-vue
npm install
npm run dev
```

環境變數：`frontend-vue/.env.development` 內 `VITE_API_BASE`。

### React

```bash
cd frontend-react
npm install
npm run dev
```

環境變數：`frontend-react/.env.development` 內 `VITE_API_BASE`。

### Angular

```bash
cd frontend-angular
npm install
ng serve
```

API 位於 `frontend-angular/src/environments/environment.ts` 的 `apiBase`。

## 功能對照（三套前端一致）

- **儀表板**：任務總數、待處理 / 進行中 / 已完成
- **任務列表**：表格、依狀態／優先級／分類篩選、編輯／刪除
- **新增／編輯任務**：標題、描述、分類、優先級、狀態、截止日
- **分類管理**：新增、行內編輯、刪除

## 技術棧摘要

- 後端：Flask、Flask-SQLAlchemy、Flask-CORS、PyMySQL、python-dotenv  
- 資料庫：MariaDB（XAMPP）  
- 前端：Vue 3、React 19、Angular 19，皆以各自 Router + HTTP 呼叫同一後端  

詳細規格可參考專案根目錄的 `note.txt`。
