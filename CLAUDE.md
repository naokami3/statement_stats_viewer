# Agent Context: Spending Visualizer

## 1. Project Overview
クレジットカードや銀行口座の明細CSVをインポートし、支出の統計や月ごとの推移を可視化するアプリケーション。
ユーザーは複数のフォーマット（カード会社ごとの違い）を持つCSVをアップロードし、統一されたビューで分析できる。

## 2. Tech Stack
- **Frontend**: React (Vite), TypeScript
  - Framework: React 18+
  - Build Tool: Vite
  - Language: TypeScript
  - Styling: (TBD: TailwindCSS recommended)
- **Backend**: Ruby on Rails 7 (API Mode)
  - Language: Ruby 3.2.2
  - Database: PostgreSQL
- **Infrastructure**: Docker Compose
  - Node Version: 22-slim
  - Ruby Version: 3.2.2-slim

## 3. Architecture & Ports
| Service | Container Port | Host Port | Note |
| :--- | :--- | :--- | :--- |
| **Frontend** | 3000 | **3001** | Vite Server (Fixed to port 3000 in config) |
| **Backend** | 3000 | **3000** | Rails API |
| **Database** | 5432 | 5432 | PostgreSQL |

- Frontend requests to Backend via `http://localhost:3000`
- CORS configuration is required on Rails side.

## 4. Database Design Strategy
### `transactions` Table
CSVのフォーマット差異を吸収するため、`raw_data` に生のJSONを保存する設計を採用。

| Column | Type | Description |
| :--- | :--- | :--- |
| `transaction_date` | `date` | 利用日 |
| `amount` | `decimal` | 金額 (正確性重視) |
| `description` | `string` | 明細内容（店名など） |
| `raw_data` | `jsonb` | **重要**: CSVの1行分の全データをJSONとして保存 |
| `source` | `string` | データ元 (例: "Rakuten", "SMBC") |

## 5. Development Commands (Docker)
- **Start All**: `docker compose up --build -d`
- **Restart Container**: `docker compose restart <service_name>` (e.g., `web`, `api`)
- **Rails Console**: `docker compose exec api rails c`
- **Rails Routes**: `docker compose exec api rails routes`
- **DB Migration**: `docker compose exec api rails db:migrate`
- **Frontend Shell**: `docker compose exec web bash`

## 6. Coding Guidelines
### Backend (Rails)
- **Service Objects**: CSV解析や複雑な集計ロジックはControllerに書かず、`app/services/` 配下のService Objectに記述すること。
- **JSONB Handling**: `raw_data` へのアクセスロジックはModel内にカプセル化する。

### Frontend (React)
- **Components**: Functional Components + Hooks を使用。
- **Type Safety**: APIレスポンスの型定義（Interface）を徹底する。
