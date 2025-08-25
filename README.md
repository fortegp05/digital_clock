# Digital Clock

WindowsとMacで動作するElectronベースのデジタル時計アプリケーションです。

## 特徴

- リアルタイムでの時刻表示
- システムのダークモード/ライトモードに自動対応
- 透明度75%の半透明ウィンドウ
- 常に最前面表示
- ドラッグで移動可能
- フレームレスデザイン

## 動作環境

- Windows 10/11
- macOS (ビルドにはmacOS環境が必要)
- Node.js 16.x 以上

## インストール

```bash
# 依存関係をインストール
npm install
```

## 使用方法

```bash
# アプリケーションを起動
npm start

# Windows用ビルド (実行可能ファイル作成)
npm run build-win

# Mac用ビルド (macOS環境でのみ実行可能)
npm run build-mac
```

## ファイル構成

```
digital_clock/
├── main.js           # Electronメインプロセス
├── index.html        # UIのHTMLファイル
├── style.css         # スタイルシート
├── renderer.js       # レンダラープロセス (時計ロジック)
├── package.json      # プロジェクト設定
└── README.md         # このファイル
```

## 技術仕様

- **フレームワーク**: Electron 27.x
- **ビルドツール**: electron-builder
- **ウィンドウサイズ**: 150x150px
- **透明度**: 75%
- **テーマ**: システム設定に自動対応

