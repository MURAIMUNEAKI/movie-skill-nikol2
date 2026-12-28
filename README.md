# にこる２動画

中学生向け「ネットの安全教室」で使った、横長の日本語解説動画を作るCodexスキル兼Remotionプロジェクトです。10章すべてに音声と映像の設計データが付属します。最初の1本は台本入力や音声サービスの登録をせずに書き出せます。

[![第1章のサムネイル](examples/images/01.png)](examples/01.json)

## サムネイルを見比べる

にこるのポーズは全16種類です。12〜16は背景が透明な全身PNGです。下の見本では同じ見出しで、上段がショート用、下段が横長用です。

![ストップ、虫眼鏡、驚き、盾、電話の縦横サムネイル比較](examples/images/poses-12-16.png)

| 番号と素材 | 伝えたいこと | 見出しの例 |
|---|---|---|
| [12 ストップ](public/assets/12.png) | 開く前に止まる | そのリンク、待って！ |
| [13 虫眼鏡](public/assets/13.png) | 本物か調べる | そのメール、本物？ |
| [14 スマホに驚く](public/assets/14.png) | 身に覚えのない通知 | 私、送ってない！ |
| [15 盾で守る](public/assets/15.png) | パスワードや認証で守る | 自分のアカウントを守る |
| [16 電話で相談](public/assets/16.png) | 家族や先生に相談する | なくしたら、すぐ連絡 |

依存関係をインストール後、`npm run covers -- 04 13` で第4章を虫眼鏡のポーズで試せます。音声合成は不要です。`out/04/` の中に比較用の `poses.png`、横長の `wide-13.png`（1280×720）、縦長の `short-13.png`（1080×1920）ができます。番号を変えても見本の原稿や既存のMP4は変わりません。

新作では `npm run init -- myclass 13` のようにポーズを指定します。番号を省略すると、`work/*/lesson.json` を見て12〜16の未使用の番号を優先し、全て使用済みなら原稿の更新時刻が最も古い候補を選びます。初期値は原稿に保存され、再描画しても変わりません。公開履歴は参照しないため、直近の投稿と見比べて決めてください。

見出しの編集後は `npm run covers -- myclass 15` で試し、採用する番号を `thumbnail.face` に設定します。通常のプレビューでも `thumbnail.png` と `thumbnail-short.png` を生成します（専用構成の第1章を除く）。12〜16の表紙はポーズに合わせた専用配色と配置で、本編の背景設定から独立しています。縦表紙の出力だけではショート動画自体は生成されません。

[5枚の画像生成に使用したプロンプト](examples/pose-prompts.md)

## まず第2章を再現する

[Node.js](https://nodejs.org/) 22以上とnpmを用意します。動作確認はWindows、Node.js 24で行いました。Gitを使わない方はGitHubの **Code → Download ZIP** から展開し、package.json があるフォルダで3行目から実行してください。

```sh
git clone https://github.com/MURAIMUNEAKI/movie-skill-nikol2.git
cd movie-skill-nikol2
npm ci
npm run check
npm run preview -- 02
npm run render -- 02
```

**完成ファイルは `out/02/chapter-02.mp4` です。** 日本語字幕と効果音が入ります。サムネイルは `out/02/thumbnail.png`、全場面を並べた画像は `out/02/contact.png` です。コマンド末尾を 01〜10 に変えると別の章になります。

- 初回は依存パッケージとChrome Headless Shellをダウンロードします。ブラウザのダウンロードが制限されている環境では、ネットワーク管理者に確認してください。
- [Remotion](https://www.remotion.dev/) 4.0.549、ReactとReact DOM 19.3.1、msedge-tts 2.1.1を使用します。各バージョンはpackage-lock.jsonで固定しています。
- FFmpegはRemotion同梱版を使います。音声生成で環境に合わない場合は `FFMPEG_BIN` に実行ファイルのパスを指定します。メモリが少ない場合は環境変数 `NIKOL_JOBS` を 2 に下げてください。
- PowerShellでnpmの実行が制限された場合は `npm.cmd ci` と `npm.cmd run render -- 02` が使えます。
- 旧「にこる動画」、APIキー、元の教材サイトのファイルは見本の再現には不要です。公開済み動画のURLや完成MP4は収録していません。

## Codexに追加する

リポジトリ直下で `npm run installSkill` を実行します。既存の同名フォルダがある場合は上書きせず停止します。表示された配置先で `npm ci` を行い、Codexの新しいセッションで依頼してください。標準の配置先は `~/.codex/skills/nikol2-video` です。Codexなしでも上のnpmコマンドで制作できます。

> $nikol2-video で添付の教材と章末5問を読んで、横長の解説動画を作ってください。問題は出さず、見た人が正解を選べるように理由と行動を説明してください。画像、サムネイル、照合表も用意してください。

## 目的別のコマンド

| コマンド | 内容 |
|---|---|
| `npm run studio` | Remotion Studioで第2章を確認。Lesson、Thumbnail、Overviewから選択 |
| `npm run check` | 10章の音声、字幕、フレーム、学習目標の対応を検査 |
| `npm run preview -- 01` | 表紙、サムネイル、場面一覧、台本、字幕、投稿文案と教材照合用ファイル |
| `npm run draft -- 03` | 960×540の試写用MP4 |
| `npm run render -- 04` | 1920×1080、30fps、H.264の本番MP4 |
| `npm run render -- all` | 10本を順番に作成。試しに1章を作ってから実行してください |

出力先は `out/章番号/` です。同じ章を再実行すると同名の出力を更新します。字幕は映像にも入り、`captions.srt` は確認・編集用です。YouTube投稿時の字幕の扱いは次のとおりです。

## YouTubeに投稿するとき

このスキルでYouTubeへの投稿を依頼すると、横長版とショート版のそれぞれで、動画の言語を日本語に設定し、映像内の字幕と重なる自動字幕を削除します。動画を書き出すだけのnpmコマンドでYouTubeの設定が変わることはありません。

1. YouTube Studioで対象のチャンネルと動画IDを確認し、各動画の言語を「日本語」にして保存します。チャンネルの既定値は変更しません。
2. 「言語」→「動画の言語：日本語」→「詳細」を開きます。言語一覧が0件でも、ここに「自動字幕起こし」が表示される場合があります。
3. 対象を確認し、必要な承認を得てから、自動字幕の行で「字幕オプションを表示」→「削除」→「字幕を削除」→「更新」と進みます。手動字幕や音声、映像に入れた字幕、手元の字幕ファイルは残します。
4. 再読み込みして言語と削除結果を動画ごとに確認します。[自動字幕の生成には時間がかかる場合があります](https://support.google.com/youtube/answer/6373554?hl=ja)。まだ生成されていない場合は、時間を置いて再確認し、削除済みと区別して報告します。

## 10本の見本

| 章 | 内容 | 画像 | 章 | 内容 | 画像 |
|---|---|---|---|---|---|
| [01](examples/01.json) | 端末の持ち帰り | ![第1章](examples/images/01.png) | [06](examples/06.json) | クラウド共有 | ![第6章](examples/images/06.png) |
| [02](examples/02.json) | パスワードと認証 | ![第2章](examples/images/02.png) | [07](examples/07.json) | 写真・個人情報・AI | ![第7章](examples/images/07.png) |
| [03](examples/03.json) | 乗っ取りを防ぐ | ![第3章](examples/images/03.png) | [08](examples/08.json) | ゲームとお金 | ![第8章](examples/images/08.png) |
| [04](examples/04.json) | 偽サイトと詐欺 | ![第4章](examples/images/04.png) | [09](examples/09.json) | ネットいじめと投稿 | ![第9章](examples/images/09.png) |
| [05](examples/05.json) | アプリと警告 | ![第5章](examples/images/05.png) | [10](examples/10.json) | 危険な誘いと相談 | ![第10章](examples/images/10.png) |

第1章はバス停、教室、時計など個別の演出を持つ `src/First.jsx` です。第2〜10章と新作は `src/Lesson.jsx` が共通でレイアウトを決めます。見本の `examples/NN.json` は時刻と音声が確定した編集用データです。表示文字だけを直しても音声は変わりません。

## 自分のテーマで作る

```sh
npm run init -- myclass
```

`work/myclass/lesson.json` に第2章をベースにした原稿ができます。案件名は英字で始め、半角英数字とハイフン、アンダースコアを使います。原稿を編集してから次を実行してください。

```sh
npm run voice -- myclass
npm run preview -- myclass
npm run draft -- myclass
npm run render -- myclass
```

`voice` は読み替え後の文章をMicrosoft Edgeのオンライン音声合成に送ります。七海（ja-JP-NanamiNeural）を速度+6%で使用します。架空の事例で作り、個人情報や学校の非公開データを入力しないでください。初回と変更した文章だけ合成します。通信エラー時は時間を置いて同じコマンドを再実行できます。

| 項目 | 編集のコツ |
|---|---|
| series / chapter / title | シリーズ名は10字以内、章番号は1〜99。タイトル例は「第3章　友達の写真」 |
| background | `public/assets/class.png` を用意したら `assets/class.png` と記入。16対9、文字なしで人物とカードの余白を残します。空欄なら付属の背景を使用 |
| thumbnail | line1、line2に短い見出し、faceに1〜16のポーズ番号 |
| objectives | 各項目に一意の id と教材の根拠文 evidence を設定 |
| shots | 導入 open から始め、最後は finish。各場面で heading、a、b、pose、icon、lines を設定。説明場面の goal で学習目標に対応させます |
| lines / readings | lines は1行24文字までの字幕配列。文の切れ目で分割。readings は「QR」を「キューアール」と読む場合などの辞書 |
| sources / description | 資料の title と url、動画の概要文。教材の改訂時には参照先を再点検 |

**画面の選び方**　会話は chat、通知は device、注意は alert、手順は steps、対比は pair、金額は math、背景を見せる場面は photo、強調は focus。pair の上下には「伝える」「送らない」など専用の文言が入り、math は30日分の図です。別の用途では focus を選ぶか、Lesson.jsx を変更してください。icon は school、lock、talk、mail、warning、cloud、camera、game、heart、rescue などです。

**納品前の確認**　`alignment.md` で各根拠文と該当場面の時刻・ナレーションを見比べます。目標IDだけでは意味の一致を判定できません。試写して読み方、字幕、場面転換、サムネイルの読みやすさを確認してください。新作の字幕時刻は文字数に応じた概算です。

## 同梱素材と利用条件

- `public/assets/` にキャラクター16ポーズと生成背景、`public/audio/` に82場面の日本語音声と効果音を収録。1〜11は既存の輪郭定義、12〜16はPNGの透明度を使用します。本編の `shots[].pose` でも1〜16を選べます。
- キャラクターは教材制作のための提供素材です。見本の再現用に同梱しています。別用途での画像の配布や商用利用に際しては権利者に利用条件を確認してください。
- Noto Sans JP は [SIL Open Font License 1.1](src/fonts/OFL.txt) です。[Remotionの利用条件](https://www.remotion.dev/license) と音声サービスの利用条件も確認してください。
- 作業中の台本、合成した音声、完成動画、環境設定はGitの対象外です。独自に追加した画像は共有前に確認してください。
