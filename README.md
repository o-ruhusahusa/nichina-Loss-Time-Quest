# 🚂 日南ロスタイム・クエスト

**電車の待ち時間を楽しい冒険に変える、宮崎県日南市のローカルクエスト＆ポイント交換アプリ**

<img alt="App Screenshot" width="200">

---

## 📱 アプリについて

「日南ロスタイム・クエスト」は、駅での待ち時間を有効活用できるゲーム型スマートフォンアプリです。地元の駅周辺でミニクエストに挑戦し、ポイントを獲得。獲得したポイントは加盟店でのクーポンと交換できます。

### 🎮 主な機能

| 機能 | 説明 |
|------|------|
| **🗺️ ローカルクエスト** | 日南市内の駅周辺で実施できるミニクエスト。クエストを完了してポイントを獲得！ |
| **📸 メモリーギャラリー** | クエスト完了時に撮影した写真や思い出を共有。他のユーザーの投稿にいいねができます。 |
| **💳 ポイント交換** | 獲得したポイントを使って、日南市内の店舗で利用できるクーポンと交換！ |
| **🏪 加盟店クーポン** | 地元のカフェやレストランなど、提携店でお得に利用できるクーポンが満載。 |
| **🎯 駅選択機能** | 油津駅をはじめとした複数の駅から選択可能。駅ごとに異なるクエストが用意されています。 |

### 💡 使い方

1. **駅を選択** - ヘッダーから現在地の駅を選択
2. **クエストを開始** - ホーム画面からクエストを選択してスタート
3. **クエストを完了** - 指示に従ってクエストを完了（例：写真撮影、情報入力など）
4. **ポイント獲得** - クエスト完了でポイントをゲット！思い出も共有
5. **クーポン交換** - 獲得したポイントを使ってクーポンと交換

---

## 🚀 クイックスタート

### 前提条件

- **Node.js** 16以上
- **npm** または **yarn**

### 1. リポジトリをクローン

```bash
git clone https://github.com/o-ruhusahusa/nichina-Loss-Time-Quest.git
cd nichina-Loss-Time-Quest
```

### 2. 依存関係をインストール

```bash
npm install
```

### 3. 環境変数の設定

`.env.example` をコピーして `.env` を作成します：

```bash
cp .env.example .env
```

`.env` ファイルを編集して、必要な環境変数を設定します：

```env
# Google Gemini APIキー（現在は未使用ですが、将来の拡張に備えて設定）
GEMINI_API_KEY="your_gemini_api_key_here"

# アプリがホストされるURL
APP_URL="http://localhost:3001"
```

**環境変数の説明：**
- `GEMINI_API_KEY`: Google Gemini APIを使用するために必要なAPIキー（AIスタジオ自動注入対応）
- `APP_URL`: アプリがホストされるURL（ローカル開発時は `http://localhost:3000` または `http://localhost:3001`）

### 4. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで以下のURLにアクセスします：

- **ローカル**: http://localhost:3000/
- **ネットワーク経由**: http://[your-ip]:3000/

> **ℹ️ 注意**: ポート3000が使用中の場合、Viteは自動的に3001以降のポートを使用します。実際のURLはターミナルに表示されます。

### 5. ホットモジュールリロード (HMR)

開発中、ファイルを保存すると自動的にブラウザがリロードされます。これは `DISABLE_HMR` 環境変数で制御できます：

```bash
# HMRを無効化（AIスタジオなど、ファイルウォッチが不要な環境用）
DISABLE_HMR=true npm run dev
```

---

## 🛠️ 利用可能なコマンド

### 開発

```bash
npm run dev
```
開発サーバーを起動します。ホットリロード機能が有効です。

### ビルド

```bash
npm run build
```
本番用にアプリをビルドします。ビルド出力は `dist/` ディレクトリに生成されます。

### プレビュー

```bash
npm run preview
```
ビルドしたアプリをローカルでプレビューします。

### 型チェック

```bash
npm run lint
```
TypeScriptの型エラーをチェックします。

### クリーンアップ

```bash
npm run clean
```
`dist/` ディレクトリと `server.js` ファイルを削除します。

---

## 🏗️ アーキテクチャ・技術スタック

### フロントエンド

- **React 19**: モダンなUIライブラリ
- **TypeScript**: 型安全な開発
- **Vite 6**: 高速なビルドツール＆開発サーバー
- **Tailwind CSS 4**: ユーティリティファースト CSS フレームワーク

### UI・アニメーション

- **Motion**: スムーズで自然なUIアニメーション
- **Canvas Confetti**: クエスト完了時のお祝いエフェクト
- **Lucide React**: モダンなアイコンセット

### API・バックエンド

- **Google Genai API**: 将来の AI 機能拡張用
- **Express**: バックエンド統合用

### データ永続化

すべてのユーザーデータはブラウザの `localStorage` に保存されます（サーバー同期不要）：
- ✅ ポイント残高
- ✅ 選択中の駅
- ✅ アクティブなクエスト
- ✅ メモリー投稿
- ✅ クーポン交換履歴

---

## 📁 プロジェクト構造

```
.
├── src/
│   ├── main.tsx                      # Reactアプリケーションのエントリーポイント
│   ├── App.tsx                       # ルートコンポーネント・グローバル状態管理
│   ├── types.ts                      # TypeScript型定義
│   ├── index.css                     # グローバルスタイル
│   ├── components/
│   │   ├── Header.tsx                # ヘッダー（ポイント表示・駅選択）
│   │   ├── HomeScreen.tsx            # ホーム画面（クエスト一覧）
│   │   ├── QuestDetailScreen.tsx     # クエスト詳細・完了画面
│   │   ├── GalleryScreen.tsx         # メモリーギャラリー（投稿表示）
│   │   ├── CouponScreen.tsx          # クーポン管理・交換画面
│   │   ├── CouponModal.tsx           # クーポン詳細モーダル
│   │   └── NavigationBar.tsx         # ボトムナビゲーションバー
│   └── data/
│       ├── coupons.ts                # クーポンデータ定義
│       └── initialMemories.ts        # 初期メモリー投稿データ
├── public/                           # 静的ファイル（画像など）
├── dist/                             # ビルド出力（`npm run build` 生成）
├── index.html                        # HTMLテンプレート
├── vite.config.ts                    # Vite設定
├── tsconfig.json                     # TypeScript設定
├── tailwind.config.js                # Tailwind CSS設定
├── package.json                      # 依存関係・スクリプト定義
├── .env.example                      # 環境変数テンプレート
└── README.md                         # このファイル
```

### 主要コンポーネントの説明

| コンポーネント | ファイル | 役割 |
|---------------|---------|------|
| **ルート** | `App.tsx` | アプリケーション全体の状態管理（ポイント、クエスト、駅選択）とローカルストレージの同期 |
| **ヘッダー** | `Header.tsx` | ユーザーの現在ポイント表示と駅選択機能 |
| **ホーム** | `HomeScreen.tsx` | 駅別のクエスト一覧表示・クエスト開始ボタン |
| **クエスト詳細** | `QuestDetailScreen.tsx` | クエスト情報表示・カメラ機能・完了フロー |
| **ギャラリー** | `GalleryScreen.tsx` | 完了済みクエストの思い出写真をギャラリー表示・いいね機能 |
| **クーポン** | `CouponScreen.tsx` | クーポン一覧・交換・使用履歴管理 |
| **ナビゲーション** | `NavigationBar.tsx` | 画面間の移動（ホーム・ギャラリー・クーポン） |

---

## 🎯 開発ガイド

### データ流

```
App.tsx (状態管理)
   ↓
Components（UI）
   ↓
localStorage（永続化）
```

### 新しいクエストの追加

1. `src/data/` にクエストデータを定義
2. 駅・ポイント・説明・アイコンなどを設定
3. `HomeScreen.tsx` で自動的に表示されます

### 新しいクーポンの追加

1. `src/data/coupons.ts` にクーポン情報を追加
2. 店舗名・ポイント・説明などを設定
3. `CouponScreen.tsx` で自動的に表示されます

### 新しい駅の追加

1. `src/types.ts` の駅型を更新
2. 駅ごとのクエストデータを定義
3. ヘッダーの駅セレクトに追加

---

## 🔧 トラブルシューティング

### ❌ "Port 3000 is already in use" エラー

**解決方法**: Viteは自動的に別のポート（3001など）を使用します。ターミナルに表示されるURLを確認してください。

```bash
Port 3000 is in use, trying another one...
➜  Local:   http://localhost:3001/
```

別のプロセスでポート3000を使用中の場合、そのプロセスを終了してください：

```bash
# macOS/Linux
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### ❌ "Cannot find module" エラー

**解決方法**: 依存関係を再インストールしてください：

```bash
rm -rf node_modules package-lock.json
npm install
```

### ❌ `.env` ファイルが認識されない

**解決方法**: 
1. `.env` ファイルがプロジェクトルートにあることを確認
2. ファイルに正しい形式で記述してください（例：`KEY=value`）
3. 開発サーバーを再起動してください

### ❌ クエスト写真が保存されない

**解決方法**: ブラウザの `localStorage` が有効か確認してください：
- Chrome DevTools → Storage → LocalStorage
- ユーザーが許可を与えているか確認

### ❌ スタイルが反映されない

**解決方法**: Tailwind CSS の再ビルドを試してください：

```bash
npm run dev
# または
npm run build
```

---

## 📚 参考資料

- [React 公式ドキュメント](https://react.dev/)
- [Vite 公式ドキュメント](https://vitejs.dev/)
- [Tailwind CSS 公式ドキュメント](https://tailwindcss.com/)
- [TypeScript 公式ドキュメント](https://www.typescriptlang.org/)

---

## 🤝 貢献

このプロジェクトへの貢献を歓迎します。バグ報告や機能提案は [Issues](https://github.com/o-ruhusahusa/nichina-Loss-Time-Quest/issues) でお願いします。

---

## 📄 ライセンス

詳細は [metadata.json](./metadata.json) を参照してください。

---

**最終更新**: 2026年11月16日
