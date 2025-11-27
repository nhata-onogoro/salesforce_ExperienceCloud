import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 51,
    text: "ノーザン トレイル アウトフィッターズには、カスタマー サービス テンプレートを使用したExperience Cloudサイトがあります。彼らは、多くの質問は回答を得るまでに長い時間がかかるか、まったく回答されないことに気づきました。質問を社内で可視化できる機能はどれですか?",
    options: [
      { id: "A", text: "ケースへのエスカレーションを有効にします。" },
      { id: "B", text: "1 日に投稿される質問の数を制限します。" },
      { id: "C", text: "未回答の質問についてはケースを送信するようユーザーに指示します。" },
      { id: "D", text: "トピックごとにモデレーターを作成します。" }
    ],
    correctAnswers: ["A"],
    explanation: "「質問からケースへのエスカレーション（Escalate to Case）」機能を有効にすると、未回答の質問や条件を満たす質問を自動的または手動でケースに変換し、社内のサポートエージェントが対応できるようになります。"
  },
  {
    id: 52,
    text: "Insightopiaは、パートナー向けに高性能サイトを作成することを計画しています。ホームページには、ほぼリアルタイムの更新とともに洞察と傾向を提供する複数のカスタムコンポーネントがあります。どのテンプレートを検討する必要がありますか？",
    options: [
      { id: "A", text: "パートナーセントラル" },
      { id: "B", text: "カスタマーアカウントポータル" },
      { id: "C", text: "Build Your Own (LWR)" },
      { id: "D", text: "ヘルプセンター" }
    ],
    correctAnswers: ["C"],
    explanation: "「Build Your Own (LWR)」テンプレートは、Lightning Web Components (LWC) を使用した高パフォーマンスなサイト構築に最適であり、開発者が高度にカスタマイズされたコンポーネントを配置するのに適しています。"
  },
  {
    id: 53,
    text: "ノーザントレイルアウトフィッターズ（NTO）は、北米とは異なる新製品を提供しています。EMEA、およびアジア太平洋地域。この製品のページが作成および公開されています。Experience Cloudで利用できる3つの可視性オプションはどれですか？ 3つの答えを選択してください",
    options: [
      { id: "A", text: "なし (None)" },
      { id: "B", text: "表示 (Display/View)" },
      { id: "C", text: "個人" },
      { id: "D", text: "デフォルト (Default)" },
      { id: "E", text: "オーディエンス (Audience)" }
    ],
    correctAnswers: ["A", "D", "E"],
    explanation: "Experience Builderのコンポーネントやページの可視性設定には、「デフォルト（Default）」、「オーディエンス（Audience）」、および「なし（None / 非表示）」のオプションがあります。（※PDF解答に準拠）"
  },
  {
    id: 54,
    text: "コンサルタントは、新しい組織のクライアントにエクスペリエンスを設定しています。クライアントは、外部ユーザーに標準プロファイルを使用することを主張します。どの手順が必要ですか？",
    options: [
      { id: "A", text: "「自己登録、ユーザー作成、およびログ記録に標準の外部プロファイルの使用を許可する」を有効にする必要があります。" },
      { id: "B", text: "「標準の外部プロファイルを許可する」チェックを使用して権限セットを作成します。" },
      { id: "C", text: "標準プロファイル設定を確認します。" },
      { id: "D", text: "カスタマーコミュニティプラスログインエクスペリエンスライセンスを使用します。" }
    ],
    correctAnswers: ["A"],
    explanation: "デフォルトでは、外部ユーザーにはカスタムプロファイルの使用が推奨されますが、標準プロファイルを使用したい場合は、設定で「自己登録、ユーザー作成、およびログインに標準の外部プロファイルの使用を許可する」を有効にする必要があります。"
  },
  {
    id: 55,
    text: "Ursa Major Solarは、外部ユーザーをエクスペリエンスサイトモデレーターにしたいと考えています。使用できるいくつかのモデレート権限のうちの2つは何ですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "アクセスエクスペリエンス管理 (Access Experience Management)" },
      { id: "B", text: "アクセス共有セット" },
      { id: "C", text: "セットアップの管理" },
      { id: "D", text: "エクスペリエンスを管理する (Manage Experiences)" }
    ],
    correctAnswers: ["A", "D"],
    explanation: "外部ユーザーをモデレーターにするには、「Access Experience Management（エクスペリエンス管理へのアクセス）」と「Manage Experiences（エクスペリエンスの管理）」権限を付与することで、モデレーションツールへのアクセスが可能になります。"
  },
  {
    id: 56,
    text: "Universal Containersは小売業者向けのサイトを立ち上げました。小売店のマネージャーは、同僚や部下が所有するレコードを参照することはできません。問題を解決するには何をすべきでしょうか?",
    options: [
      { id: "A", text: "小売マネージャーは、役割階層内の幹部の役割に配置される必要があります。" },
      { id: "B", text: "小売マネージャーにはスーパーユーザーアクセス権が付与される必要があります。" },
      { id: "C", text: "共有ルールを作成する必要があります。" },
      { id: "D", text: "共有セットを作成する必要があります。" }
    ],
    correctAnswers: ["B"],
    explanation: "パートナーロール階層において、マネージャーが部下のデータを参照できるようにするには「パートナースーパーユーザーアクセス（Partner Super User Access）」を有効にするのが適切な方法です。"
  },
  {
    id: 57,
    text: "UMSは、7日以内に参加した新しいメンバーの最初の投稿を承認したいと考えています。これを構成するには何が必要ですか?",
    options: [
      { id: "A", text: "適切なコンテンツ基準でモデレーションルールを作成します。" },
      { id: "B", text: "削除権限を持つコミュニティモデレーターを作成します。" },
      { id: "C", text: "承認権限を持つコミュニティモデレーターを作成します。" },
      { id: "D", text: "適切なメンバー基準でモデレーションルールを作成します。" }
    ],
    correctAnswers: ["D"],
    explanation: "「メンバー基準（Member Criteria）」を使用したモデレーションルールを作成し、条件として「登録から7日以内」などを設定し、アクションとして「承認が必要（Review）」を選択します。"
  },
  {
    id: 58,
    text: "Ursa Major Solarがクラウドモデレーション機能で達成できる3つの目標は何ですか？ 3つの答えを選択してください",
    options: [
      { id: "A", text: "メンバーを削除できるようにします。" },
      { id: "B", text: "フラグ付けとモデレートアクティビティを追跡します。" },
      { id: "C", text: "メンバーが不適切またはスパムのメッセージにフラグを立てることを許可します。" },
      { id: "D", text: "特定のユーザーをモデレーターとして指定し、監視できるようにします。" },
      { id: "E", text: "オーディエンスターゲティング権限を付与します。" }
    ],
    correctAnswers: ["B", "C", "D"],
    explanation: "モデレーション機能により、フラグ付け活動の追跡(B)、メンバーによるフラグ付けの許可(C)、および特定のユーザーへのモデレーター権限の委任(D)が可能になります。"
  },
  {
    id: 59,
    text: "Insightopiaのサイトマネージャーは、ゲーミフィケーション手法を実装して、エンゲージメントと採用を増やしたいと考えています。推奨されるアプローチは何ですか?",
    options: [
      { id: "A", text: "ミッション機能を使用して、バッジをメンバーに自動的に割り当てます。" },
      { id: "B", text: "Einsteinゲームメカニクス機能を使用します。" },
      { id: "C", text: "フローを構築します。" },
      { id: "D", text: "コミュニティイベントを開催します。" }
    ],
    correctAnswers: ["A"],
    explanation: "Experience Cloudの「ミッション（Missions）」機能を使用すると、投稿やいいね！などのアクションに基づいてバッジを自動的に付与するゲーミフィケーションを簡単に実装できます。"
  },
  {
    id: 60,
    text: "Zephyrus Relocation Services（ZRS）は、パートナー向けのポータルを構築することを計画しています。アカウント管理ページに会社情報とブランドの詳細を表示する必要があります。どのテンプレートを検討すべきですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "ヘルプセンター" },
      { id: "B", text: "パートナーセントラル" },
      { id: "C", text: "カスタマーサービス" },
      { id: "D", text: "Build Your Own" }
    ],
    correctAnswers: ["B", "D"],
    explanation: "パートナー関係管理（PRM）機能が必要な場合は「Partner Central」(B)が最適です。また、高度なカスタマイズを行う場合は「Build Your Own」(D)も選択肢に入ります。"
  },
  {
    id: 61,
    text: "Cloud Kicks (CK) は、新しいパブリックマーケティングサイトを立ち上げています。大量のトラフィックを想定しており、パフォーマンスを向上させたいと考えています。何をすべきですか?",
    options: [
      { id: "A", text: "Apexジョブをスケジュールします。" },
      { id: "B", text: "Next Best Actionを使用します。" },
      { id: "C", text: "Visualforceを無効にします。" },
      { id: "D", text: "コンテンツ配信ネットワーク（CDN）を有効にして構成します。" }
    ],
    correctAnswers: ["D"],
    explanation: "公開サイトのパフォーマンス向上と高トラフィック対策には、Salesforce CDN（コンテンツ配信ネットワーク）を有効にして静的リソースをキャッシュすることが最も効果的です。"
  },
  {
    id: 62,
    text: "Universal Containers (UC) は複数の顧客向けサイトを維持しますが、すべての顧客ユーザーに対してプロファイルは1つだけです。顧客に適切なサイトへのアクセスを許可するにはどうすればよいですか?",
    options: [
      { id: "A", text: "顧客IDプロファイルまたは権限セットを有効にします。" },
      { id: "B", text: "プロファイルをサイトメンバーシップに割り当てます。" },
      { id: "C", text: "権限セットを作成します。" },
      { id: "D", text: "パブリックグループに追加します。" }
    ],
    correctAnswers: ["B"],
    explanation: "特定のサイトへのアクセス権は、そのサイトの「メンバーシップ」設定で、許可するプロファイルまたは権限セットを選択することで制御します。"
  },
  {
    id: 63,
    text: "Experience Cloudサイトのセットアップが完了したことを示すステップはどれですか？",
    options: [
      { id: "A", text: "SSOの設定" },
      { id: "B", text: "サイトのアクティブ化" },
      { id: "C", text: "ユーザーへのロールの割り当て" },
      { id: "D", text: "ユーザーへのプロファイルの割り当て" }
    ],
    correctAnswers: ["B"],
    explanation: "サイトの設定が完了し、ユーザーがアクセス可能な状態にすることを「サイトのアクティブ化（Activate）」と呼びます。"
  },
  {
    id: 64,
    text: "NMHは最近、公開サイトを立ち上げました。一部の記事が非認証ユーザーまたはゲストユーザーの検索結果に表示されないというフィードバックを受け取りました。どうすればよいですか?",
    options: [
      { id: "A", text: "記事レベルで「公開ナレッジベースに表示 (Visible in Public Knowledge Base)」を選択します。" },
      { id: "B", text: "パブリックアクセス用のカスタム権限セットを作成します。" },
      { id: "C", text: "組織レベルの記事タイプとして「公開」を選択します。" },
      { id: "D", text: "パブリックアクセス用のカスタムプロファイルを作成します。" }
    ],
    correctAnswers: ["A"],
    explanation: "ゲストユーザー（公開ユーザー）にナレッジ記事を表示するには、各記事の設定で「公開ナレッジベースに表示」チェックボックスをオンにする必要があります。"
  },
  {
    id: 65,
    text: "コミュニティユーザーとの機会を共有できる2つの方法はどれですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "パートナーコミュニティプロファイルを共有セットに追加し、共有セットのオブジェクトとして商談を追加します。" },
      { id: "B", text: "Customer Community Plusプロファイルを使用します。" },
      { id: "C", text: "所有者ベースの共有ルールを作成します。" },
      { id: "D", text: "パートナーコミュニティの役割を持つ基準ベースの共有ルールを作成します。" }
    ],
    correctAnswers: ["A", "D"],
    explanation: "共有セット(A)は、取引先に関連するレコードへのアクセス権を付与するために使用できます。また、パートナーコミュニティライセンスはロールを持つため、共有ルール(D)も利用可能です。"
  },
  {
    id: 66,
    text: "Universal Containers（UC）は、複数のカスタマーエクスペリエンスを維持しますが、すべてのカスタマーユーザーに対して1つのプロファイルのみを維持します。各顧客にアクセスを許可するために、どの2つのステップを実行する必要がありますか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "権限セットを作成します。" },
      { id: "B", text: "特定のエクスペリエンスの権限セットを選択します（メンバーシップに追加）。" },
      { id: "C", text: "特定のエクスペリエンスのプロファイルを選択します。" },
      { id: "D", text: "該当するユーザープロファイルを編集します。" }
    ],
    correctAnswers: ["A", "B"],
    explanation: "プロファイルが1つで複数のサイトがあり、アクセスを区別したい場合、サイトごとに固有の権限セットを作成し(A)、その権限セットを各サイトのメンバーシップに追加する(B)方法が推奨されます。"
  },
  {
    id: 67,
    text: "Get Cloudy Consultingは、メタデータAPIを活用したいと考えています。メタデータAPIの3つの主要な機能は何ですか？ 3つの答えを選択してください",
    options: [
      { id: "A", text: "複数のワークストリームが関係する場合に理想的です。" },
      { id: "B", text: "プログラム的にも宣言的にも使用できます。" },
      { id: "C", text: "変更が複雑な場合に最適です。" },
      { id: "D", text: "すべての設定の移行をサポートしています。" }
    ],
    correctAnswers: ["A", "B", "C"],
    explanation: "メタデータAPIは、複雑な変更の移行(C)、プログラム/宣言的ツールでの利用(B)、複数チーム開発時の統合(A)などに適しています。"
  },
  {
    id: 68,
    text: "CKサイト管理者は、パートナーをオンボーディングしていますが、パートナーユーザーが登録できませんでした。サイト管理者は何をする必要がありますか？",
    options: [
      { id: "A", text: "パートナープロファイルを確認します。" },
      { id: "B", text: "アカウントを確認します。" },
      { id: "C", text: "メールアドレスを確認します。" },
      { id: "D", text: "アカウントの下の連絡先がパートナーユーザーとして有効になっていることを確認します。" }
    ],
    correctAnswers: ["D"],
    explanation: "パートナーユーザーとしてログインするには、取引先（Account）だけでなく、その配下の連絡先（Contact）が「パートナーユーザーとして有効化」されている必要があります。"
  },
  {
    id: 69,
    text: "Universal Containers（UC）は、日曜大工のサイトを作成したいと考えています。UCがサイトの構築を開始するときに焦点を当てるべき2つのExperienceCloud機能はどれですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "パブリックサイトコネクト" },
      { id: "B", text: "ドキュメントライブラリモデル" },
      { id: "C", text: "ゲストユーザーとパブリックアクセスの設定" },
      { id: "D", text: "コンテンツ配信ネットワーク (CDN)" }
    ],
    correctAnswers: ["C", "D"],
    explanation: "日曜大工（DIY）サイトなどの公開情報中心のサイトでは、ゲストユーザーアクセス設定(C)と、静的コンテンツを高速配信するCDN(D)が重要です。"
  },
  {
    id: 70,
    text: "Universal Containers (UC) は、B2Cサイトで自己登録する新規ユーザーが個人取引先としてキャプチャされるようにするには何を推奨しますか?",
    options: [
      { id: "A", text: "カスタム自己登録ページと、Apexハンドラを作成します。" },
      { id: "B", text: "標準の自己登録構成を使用し、デフォルトのアカウントフィールドを空のままにします。" },
      { id: "C", text: "アカウントレコードタイプのアクセスを制限します。" },
      { id: "D", text: "標準機能のみを使用します。" }
    ],
    correctAnswers: ["A"],
    explanation: "個人取引先（Person Account）としてユーザーを作成する要件には、カスタムのApex自己登録ハンドラを使用するのが最も柔軟で推奨される方法です。"
  },
  {
    id: 71,
    text: "DreamHouse Reality（DR）は保険事業への参入を検討しています。保険代理店ペルソナを含むソリューションを実装するために利用できる2つの機能はどれですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "金融サービス Lightning テンプレート" },
      { id: "B", text: "金融サービスコミュニティの権限セットライセンス" },
      { id: "C", text: "保険代理店ポータルLightningテンプレート" },
      { id: "D", text: "保険代理店権限セットライセンス" }
    ],
    correctAnswers: ["B", "C"],
    explanation: "正解はBとCです。Financial Services Community権限セットライセンス(B)により、保険証券や請求などのオブジェクトへのアクセスが可能になります。また、Insurance Agent Portal Lightningテンプレート(C)は、保険代理店向けに設計されたテンプレートです。"
  },
  {
    id: 72,
    text: "ノーザントレイルアウトフィッターズは、VIP顧客向けサイトを作成しました。コミュニティマネージャーはどの順序でアクティベーション手順を実行する必要がありますか？",
    options: [
      { id: "A", text: "プロファイル/権限セットを追加 → 連絡先を有効化 → ウェルカムメール設定 → コミュニティをアクティブ化" },
      { id: "B", text: "コミュニティをアクティブ化 → プロファイル追加 → 連絡先有効化" },
      { id: "C", text: "コミュニティを公開 → ウェルカムメール送信" },
      { id: "D", text: "アクティブ化 → プロファイル追加 → プロセス作成" }
    ],
    correctAnswers: ["A"],
    explanation: "ユーザーを招待する前に、アクセス権（プロファイル）とメール設定を完了させ、最後にサイトをアクティブ化するのが正しい順序です。"
  },
  {
    id: 73,
    text: "Ursa Major Solarは、パブリックナレッジベースを作成しました。すべてのユーザーが記事を表示できるようにするには、どのチェックボックスを選択する必要がありますか？",
    options: [
      { id: "A", text: "Visible to Partner" },
      { id: "B", text: "Visible to Customer" },
      { id: "C", text: "Visible to Public Knowledge Base" },
      { id: "D", text: "Visible to Anyone" }
    ],
    correctAnswers: ["C"],
    explanation: "未認証（ゲスト）ユーザーに記事を公開するには、「Visible to Public Knowledge Base（公開ナレッジベースに表示）」を選択します。"
  },
  {
    id: 74,
    text: "Dreamscape Flowersは、公開サイトを立ち上げることを目指しています。サイト作成時に自動的に実行される3つのアクションはどれですか？ 3つの答えを選択してください",
    options: [
      { id: "A", text: "ゲストロールの作成" },
      { id: "B", text: "ゲストモデレート基準の作成" },
      { id: "C", text: "ゲストプロファイルの作成" },
      { id: "D", text: "共有メカニズムの作成" },
      { id: "E", text: "ゲストユーザーレコードの作成" }
    ],
    correctAnswers: ["A", "C", "E"],
    explanation: "Experience Cloudサイトを作成すると、自動的にそのサイト用の「ゲストユーザーロール」「ゲストユーザープロファイル」「ゲストユーザーレコード」が生成されます。"
  },
  {
    id: 75,
    text: "Cloud Kicks (CK) は、高度な共有ルール（サブスクリプション管理）を必要とするサイトを構築します。この要件をサポートする2つのユーザーライセンスタイプはどれですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "パートナーコミュニティユーザー" },
      { id: "B", text: "カスタマーコミュニティログインユーザー" },
      { id: "C", text: "カスタマーコミュニティユーザー" },
      { id: "D", text: "カスタマーコミュニティプラスログインユーザー" }
    ],
    correctAnswers: ["A", "D"],
    explanation: "高度な共有（共有ルールやロール階層）を利用するには、「Partner Community」(A) または 「Customer Community Plus」(D) ライセンスが必要です。"
  },
  {
    id: 76,
    text: "Ursa Major Solar (UMS) は、ユーザーのプロファイルに基づいてナビゲーションメニューのオプションを区別したいと考えています。どの機能を使用する必要がありますか?",
    options: [
      { id: "A", text: "共有ルール" },
      { id: "B", text: "CSS オーバーライド" },
      { id: "C", text: "権限セット" },
      { id: "D", text: "オーディエンス ターゲティング" }
    ],
    correctAnswers: ["D"],
    explanation: "ナビゲーションメニューの項目に対して「オーディエンスターゲティング」を適用することで、プロファイルやユーザー属性に基づいて表示/非表示を切り替えることができます。"
  },
  {
    id: 77,
    text: "Northern Trail Qutfittersは、Experienceサイトにchatbotを実装しました。チャットボットがカスタマーサービスに与える影響を理解するために使用できる3つのKPIはどれですか？ 3つの答えを選択してください",
    options: [
      { id: "A", text: "作成されたリードレコードの数" },
      { id: "B", text: "CSAT（顧客満足度スコア）" },
      { id: "C", text: "ケースのたわみ（Case Deflection / ケース削減数）" },
      { id: "D", text: "ボットセッション時間と比較した平均処理時間" },
      { id: "E", text: "問題別のケースタイプ" }
    ],
    correctAnswers: ["B", "C", "D"],
    explanation: "チャットボットの効果測定には、CSAT(B)、ケース削減数(C)、および処理時間の比較(D)が有効な指標となります。"
  },
  {
    id: 78,
    text: "AW Computing は、Build Your Own (LWR) テンプレートを使用しています。新しいブログ投稿が追加されたときにサイトに動的にブログ投稿を追加するにはどのコンポーネントを使用する必要がありますか?",
    options: [
      { id: "A", text: "CMS コネクト (JSON)" },
      { id: "B", text: "CMS - シングル" },
      { id: "C", text: "CMS コレクションを含むグリッド コンポーネント" },
      { id: "D", text: "list.views を含むグリッド コンポーネント" }
    ],
    correctAnswers: ["C"],
    explanation: "CMSコンテンツを動的に一覧表示するには、「CMSコレクション」データソースを使用するグリッド（またはリスト）コンポーネントを使用します。"
  },
  {
    id: 79,
    text: "ノーザントレイルアウトフィッターズは、デジタル体験の製品のレコードリストに背景画像を追加したいと考えています。管理者はこれをどのように達成する必要がありますか？",
    options: [
      { id: "A", text: "HTMLコンポーネントを使用する" },
      { id: "B", text: "CMSアイテムを作成します。" },
      { id: "C", text: "柔軟なページレイアウトを使用します。" },
      { id: "D", text: "カスタムLightningコンポーネントを作成します。" }
    ],
    correctAnswers: ["D"],
    explanation: "標準コンポーネントでサポートされていない高度なUIカスタマイズ（レコードリストへの背景画像追加など）には、カスタムLightningコンポーネントの開発が必要です。"
  },
  {
    id: 80,
    text: "Experience Cloudサイトの自己登録を構成する際の3つのベストプラクティスは何ですか？ 3つの答えを選択してください",
    options: [
      { id: "A", text: "自己登録のデフォルトとして複製された標準サイトプロファイルを割り当てます。" },
      { id: "B", text: "最初に制限付きのデフォルトプロファイルを使用します。" },
      { id: "C", text: "セルフサービスサイトとパートナーポータル用に個別のプロファイルを作成します。" },
      { id: "D", text: "自己登録のデフォルトとして標準サイトプロファイルを割り当てます。" },
      { id: "E", text: "同じプロファイルを使用します。" }
    ],
    correctAnswers: ["A", "B", "C"],
    explanation: "標準プロファイルを複製して使用する(A)、権限を最小限に絞る(B)、サイト/用途ごとにプロファイルを分ける(C)ことがセキュリティ上のベストプラクティスです。"
  },
  {
    id: 81,
    text: "Ursa Majer Solar (UMS) は、検索結果にケース、見積書、契約書を表示したいと考えていますが、現在はナレッジ記事のみです。どう構成すればよいですか?",
    options: [
      { id: "A", text: "システム権限を調整します。" },
      { id: "B", text: "「検索」ページで、「検索結果」コンポーネントを「グローバル検索結果」に切り替え、プロパティエディタで適切なオブジェクトを選択します。" },
      { id: "C", text: "検索コンポーネントのオブジェクトを選択します。" },
      { id: "D", text: "ヒーローコンポーネントを調整します。" }
    ],
    correctAnswers: ["B"],
    explanation: "検索結果に表示されるオブジェクトをカスタマイズするには、Experience Builderの検索結果ページにある「グローバル検索結果（Global Search Results）」コンポーネントの設定を変更します。"
  },
  {
    id: 82,
    text: "Cloud Kicksは、コミュニティをパッケージ化しました。コンサルタントがパッケージをレビューするときに考慮すべき2つのポイントはどれですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "カスタムオブジェクトのカスタムリストビューは、依存関係として含まれていません。" },
      { id: "B", text: "カスタムオブジェクトのカスタムリストビューが含まれています。" },
      { id: "C", text: "標準オブジェクトのカスタムリストビューは依存関係として含まれていません。" },
      { id: "D", text: "標準オブジェクトのカスタムリストビューが含まれています。" }
    ],
    correctAnswers: ["A", "C"],
    explanation: "Experience Cloudサイトをパッケージ化する際、リストビューの設定（特にカスタムリストビュー）は自動的には依存関係として含まれないことが多いため、手動での対応が必要になる場合があります。"
  },
  {
    id: 83,
    text: "システム管理者がパートナーユーザーを作成するために必要な手順はどれですか?",
    options: [
      { id: "A", text: "パートナーキューを作成します。" },
      { id: "B", text: "[連絡先の詳細] ページから [パートナーユーザーを有効にする] を選択します。" },
      { id: "C", text: "ゴールドパートナー権限を割り当てます。" },
      { id: "D", text: "パブリックグループに追加します。" }
    ],
    correctAnswers: ["B"],
    explanation: "パートナーユーザーは、パートナーアカウントに紐づく「連絡先（Contact）」レコードから「パートナーユーザーを有効にする」ボタンを押して作成します。"
  },
  {
    id: 84,
    text: "3つの有効なトピックタイプは何ですか？ 3つの答えを選択してください",
    options: [
      { id: "A", text: "注目のトピック (Featured Topic)" },
      { id: "B", text: "コンテンツトピック" },
      { id: "C", text: "トレンドトピック (Trending Topic)" },
      { id: "D", text: "ナビゲーショントピック" },
      { id: "E", text: "標準トピック (Standard Topic)" }
    ],
    correctAnswers: ["A", "C", "E"],
    explanation: "Experience Cloudのトピック機能には、主に「注目のトピック」「トレンドトピック（自動生成）」「標準トピック（レコードへの付与）」があります。（※PDF解答はA C E）"
  },
  {
    id: 85,
    text: "Universal Containers（CU）は、チャネル販売、リード配布、および取引登録をサポートするサイトを作成したいと考えています。どのテンプレートを選択すべきですか？",
    options: [
      { id: "A", text: "カスタマーアカウントポータル" },
      { id: "B", text: "ヘルプセンター" },
      { id: "C", text: "パートナーセントラル" },
      { id: "D", text: "自分で作る" }
    ],
    correctAnswers: ["C"],
    explanation: "チャネル販売、リード配布、取引登録（Deal Registration）などのPRM機能があらかじめ組み込まれているテンプレートは「Partner Central」です。"
  },
  {
    id: 86,
    text: "Cloud Kicks (CK) は、1つの組織で複数のExperience Cloudサイトを持っています。サイトの制限について正しいのはどれですか?",
    options: [
      { id: "A", text: "プレビューサイトはカウントされません。" },
      { id: "B", text: "プレビューはカウントされますが、非アクティブはカウントされません。" },
      { id: "C", text: "アクティブ、プレビュー、および非アクティブなサイトはすべて、その制限（最大100）にカウントされます。" },
      { id: "D", text: "アクティブである限り制限はありません。" }
    ],
    correctAnswers: ["C"],
    explanation: "Salesforce組織では最大100個のExperience Cloudサイトを作成できますが、これにはアクティブ、非アクティブ、プレビュー状態のすべてのサイトが含まれます。"
  },
  {
    id: 87,
    text: "Universal Containers（UC）は、10を超える管理されていないカスタムオブジェクトを必要とするソリューションを構築しています。サポートする単一のSKUを持つ2つのライセンスタイプはどれですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "チャンネルアカウント" },
      { id: "B", text: "カスタマーコミュニティプラス" },
      { id: "C", text: "コマースポータル" },
      { id: "D", text: "外部アプリ (External Apps)" }
    ],
    correctAnswers: ["B", "D"],
    explanation: "多数のカスタムオブジェクト（10個以上など）へのアクセスが必要な場合、「Customer Community Plus」または「External Apps」ライセンスが適しています（Customer Communityはカスタムオブジェクト数に制限がある場合があります）。"
  },
  {
    id: 88,
    text: "UniversalContainersはパートナーコミュニティを実装しています。ユーザーが同じパートナー会社で働いている同僚と共同作業できるが、会社外のユーザーとは共同作業できない共有設定はどれですか？",
    options: [
      { id: "A", text: "コミュニティユーザーの可視性" },
      { id: "B", text: "Chatterグループメンバーの可視性" },
      { id: "C", text: "サイトユーザーの可視性" },
      { id: "D", text: "ポータルユーザーの可視性 (Portal User Visibility)" }
    ],
    correctAnswers: ["D"],
    explanation: "「ポータルユーザーの可視性」設定を有効にすると、同じパートナーアカウント（会社）に属するユーザー同士がお互いを参照できるようになります。"
  },
  {
    id: 89,
    text: "Cloud Kicks (CK) のシステム管理者は、サイトが再びアクティブになったときにCK顧客がウェルカム電子メールを受信しないようにするにはどうすればよいですか?",
    options: [
      { id: "A", text: "SNA機能を使用します。" },
      { id: "B", text: "メールアドレスを削除します。" },
      { id: "C", text: "サイトの「ようこそメールを送信する」チェックボックスを無効にします。" },
      { id: "D", text: "プロファイルを削除します。" }
    ],
    correctAnswers: ["C"],
    explanation: "サイトの管理設定（Administration）で「ウェルカムメールを送信する」のチェックを外すことで、サイトのアクティブ化時やユーザー作成時の自動メール送信を停止できます。"
  },
  {
    id: 90,
    text: "Bloomington Caregivers（BC）は、従業員向けのLightningBoltソリューションについて学びました。どこで探すべきですか？",
    options: [
      { id: "A", text: "Salesforce AppExchange" },
      { id: "B", text: "Salesforce Accelerator Directory" },
      { id: "C", text: "Salesforce Accelerator Catalog" },
      { id: "D", text: "Salesforce Connect" }
    ],
    correctAnswers: ["A"],
    explanation: "Lightning Boltソリューション（業界向けテンプレートソリューション）は、Salesforce AppExchangeで検索・入手できます。"
  },
  {
    id: 91,
    text: "コンサルタントが記事をトピックに関連付ける2つの方法は何ですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "LightningExperienceの[ナレッジ]タブで適切なトピックを選択します。" },
      { id: "B", text: "ゲストユーザーにタグ付けを許可します。" },
      { id: "C", text: "自動トピック割り当てを確立します。" },
      { id: "D", text: "ワークスペース内の各記事に1つ以上のトピックを手動で追加します。" }
    ],
    correctAnswers: ["A", "D"],
    explanation: "記事へのトピック付けは、記事の編集画面（Lightning Knowledgeタブ）で行うか、Experience Workspacesのコンテンツ管理画面から手動で行うことができます。"
  },
  {
    id: 92,
    text: "Universal Container（UC）には、B2CとB2Bの顧客がいます。この目標を達成するために、UCはExperience Cloudをどのように使用する必要がありますか？",
    options: [
      { id: "A", text: "内部CRMアプリを使用します。" },
      { id: "B", text: "単一のデジタルエクスペリエンスを作成します。" },
      { id: "C", text: "B2B向けポータルと内部CRMを使用します。" },
      { id: "D", text: "B2Cの顧客と従業員のために1つ、B2Bの顧客と従業員のためにもう1つのデジタルエクスペリエンスを作成します。" }
    ],
    correctAnswers: ["D"],
    explanation: "ターゲット層（B2CとB2B）や要件が大きく異なる場合、それぞれに最適化された別々のExperience Cloudサイトを作成するのがベストプラクティスです。"
  },
  {
    id: 93,
    text: "Universal Containers (UC) は、Salesforce CMSコンテンツを頻繁に更新します。サイトビルダーはどのテンプレートを使用する必要がありますか?",
    options: [
      { id: "A", text: "独自のビルド (Aura)" },
      { id: "B", text: "カスタマーサービス" },
      { id: "C", text: "Salesforce タブ + Visualforce" },
      { id: "D", text: "自分でビルド (Build Your Own) (LWR)" }
    ],
    correctAnswers: ["D"],
    explanation: "CMSコンテンツを柔軟かつ高速に表示・更新するには、LWCベースの「Build Your Own (LWR)」テンプレートが適しています。"
  },
  {
    id: 94,
    text: "基準ベースの共有ルールを使用してレコードを共有できるコミュニティライセンスはどれですか? 2 つの答えを選択してください",
    options: [
      { id: "A", text: "パートナー コミュニティ" },
      { id: "B", text: "顧客コミュニティ" },
      { id: "C", text: "カスタマーコミュニティプラス" },
      { id: "D", text: "カスタマーポータル" }
    ],
    correctAnswers: ["A", "C"],
    explanation: "基準ベースの共有ルールを利用できるのは、ロール階層を持つライセンス、つまり「Partner Community」と「Customer Community Plus」です。"
  },
  {
    id: 95,
    text: "Get CloudyConsultingは、ExperienceBundleを活用したいと考えています。ExperienceBundleの2つの重要な機能は何ですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "プログラムで編集できます。" },
      { id: "B", text: "ExperienceBundleを使用すると、組織間でエクスペリエンスを作成（移行）できます。" },
      { id: "C", text: "メタデータを人間が読める形式で提供します。" },
      { id: "D", text: "ExperienceBundleは、編集可能なコミュニティメタデータを人間が読める形式で提供します。" }
    ],
    correctAnswers: ["B", "D"],
    explanation: "ExperienceBundleは、サイトの構成要素を人間が読めるファイル形式で提供し、組織間の移行やバージョン管理を容易にします。"
  },
  {
    id: 96,
    text: "ノーザントレイルアウトフィッターズ（NTO）は、新入社員向けのオンボーディングアプリを作成しています。考慮すべき2つのことはどれですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "使用できません。" },
      { id: "B", text: "従業員アプリ内のChatterグループ内のすべてのChatter投稿がメイン組織で利用できるわけではありません。" },
      { id: "C", text: "UnlimitedEditionでのみ利用できます。" },
      { id: "D", text: "レコードに関連するChatterの投稿は、メイン組織だけでなく従業員アプリでも利用できるようになります。" }
    ],
    correctAnswers: ["B", "D"],
    explanation: "従業員コミュニティでのChatter投稿の可視性は、投稿場所（グループかレコードか）や共有設定によって異なります。レコード上の投稿は両方で見える可能性がありますが、特定のグループ投稿は制限される場合があります。"
  },
  {
    id: 97,
    text: "Universal Containers（UC）は、ゲストユーザーが製品を登録できるようにしたいと考えています。機能にはマルチステップフローが含まれます。どうすればよいですか？",
    options: [
      { id: "A", text: "ページレイアウトを介してアクセスを許可します。" },
      { id: "B", text: "システムコンテキストで保存します。" },
      { id: "C", text: "セットアップで[ゲストユーザーのLightningフローを有効にする]トグルオプションをオンに設定します。" },
      { id: "D", text: "個別のフローに変換します。" }
    ],
    correctAnswers: ["C"],
    explanation: "ゲストユーザーがフローを実行するには、フローの設定または組織の設定で「ゲストユーザーのフロー実行を許可」する設定を有効にする必要があります。"
  },
  {
    id: 98,
    text: "Dreamscape Flowersは、パートナーユーザーがケースを解決しダッシュボードを表示するが、リードや商談は管理しないサイトを作成します。どのライセンスを使用する必要がありますか？",
    options: [
      { id: "A", text: "カスタマーコミュニティ" },
      { id: "B", text: "カスタマーコミュニティプラス" },
      { id: "C", text: "従業員コミュニティ" },
      { id: "D", text: "パートナーコミュニティ" }
    ],
    correctAnswers: ["B"],
    explanation: "ケース管理やダッシュボード（高度な共有）が必要だが、商談などの営業機能が不要な場合、「Customer Community Plus」ライセンスが最適です。"
  },
  {
    id: 99,
    text: "Universal Containers（UC）は、既存の顧客向けのサイトを作成したいと考えています。契約、請求情報、ナレッジへのアクセスが必要です。どのテンプレートを選択する必要がありますか？",
    options: [
      { id: "A", text: "カスタマーサービス" },
      { id: "B", text: "カスタマーアカウントポータル" },
      { id: "C", text: "パートナーセントラル" },
      { id: "D", text: "ヘルプセンター" }
    ],
    correctAnswers: ["B"],
    explanation: "顧客が自身のアカウント情報、契約、請求などを管理する用途には「Customer Account Portal」テンプレートが設計されています。"
  },
  {
    id: 100,
    text: "Ursa Major Solarは、ページ上で3つのレコード詳細コンポーネント（Account, Case, Opportunity）を使用したいと考えていますが、機能しません。原因は何ですか？",
    options: [
      { id: "A", text: "Record Detailコンポーネントは、ページテンプレートのオブジェクトに関連付けられたrecordID（1つのみ）を使用するため。" },
      { id: "B", text: "ホームページテンプレートでのみ機能するため。" },
      { id: "C", text: "カスタムコンポーネントであるため。" },
      { id: "D", text: "Caseオブジェクトのみを表示するため。" }
    ],
    correctAnswers: ["A"],
    explanation: "標準の「レコード詳細」コンポーネントは、現在表示しているページのレコードID（URLパラメータの:recordId）を参照するため、1ページに複数の異なるオブジェクトのレコード詳細を配置しても、すべて同じIDを参照しようとしてしまいます。"
  },
  {
    id: 101,
    text: "Ursa Major Solar（UMS）は、新しいブランドカラーとロゴを作成しました。サイトの色を更新するために推奨するツールはどれですか？",
    options: [
      { id: "A", text: "ExperienceBundle" },
      { id: "B", text: "クラウドスクリプトマスター" },
      { id: "C", text: "サイトビルダー (Site Builder / Experience Builder Theme panel)" },
      { id: "D", text: "Lightning Builder" }
    ],
    correctAnswers: ["C"],
    explanation: "サイトのブランディング（色、ロゴなど）の変更は、Experience Builderの「テーマ」パネル（Site Builder機能の一部）で行うのが標準的です。"
  },
  {
    id: 102,
    text: "Universal Containers（UC）は複数の顧客エクスペリエンスを維持しています。各顧客にアクセスを許可するには、どの2つのステップを実行する必要がありますか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "権限セットを作成する" },
      { id: "B", text: "特定のエクスペリエンスの許可セット（Permission Set）を選択します" },
      { id: "C", text: "特定のエクスペリエンスのプロファイルを選択します" },
      { id: "D", text: "ユーザープロファイルを編集します" }
    ],
    correctAnswers: ["B", "C"],
    explanation: "サイトのメンバーシップ設定で、許可する「プロファイル」と「権限セット」を選択することで、ユーザーのアクセスを制御します。"
  },
  {
    id: 103,
    text: "Cloud Kicks（CK）は、サイトのコンテンツを整理したいと考えています。使用すべき3つの機能はどれですか？",
    options: [
      { id: "A", text: "ナビゲーショントピック" },
      { id: "B", text: "コンテンツトピック" },
      { id: "C", text: "コンテンツグラフ (Content Graph / Automatic Topic Assignment)" },
      { id: "D", text: "注目のトピック" },
      { id: "E", text: "ナビゲーションツリー (Navigation Tree / Topic Hierarchy)" }
    ],
    correctAnswers: ["B", "C", "E"],
    explanation: "コンテンツの整理には、トピック（Content Topics）、トピック間の関係性（Content Graph/Hierarchy）、およびナビゲーション構造（Navigation Tree/Menu）が使用されます。（※PDF解答はB C E）"
  },
  {
    id: 104,
    text: "Cloud Kicks (CK) は、サブスクリプションモデルで、アカウント管理、ケース、払い戻し請求などが必要です。どのテンプレートを使用する必要がありますか?",
    options: [
      { id: "A", text: "自分で構築する" },
      { id: "B", text: "マイクロサイト" },
      { id: "C", text: "ヘルプセンター" },
      { id: "D", text: "アカウントポータル (Account Portal)" }
    ],
    correctAnswers: ["D"],
    explanation: "自己サービス型のアカウント管理や請求、ケース管理には「Customer Account Portal」テンプレートが最適です。"
  },
  {
    id: 105,
    text: "Zephyrus Relocation Services（ZRS）は、パートナー向けポータルの構築を計画しています。考慮すべきテンプレートはどれですか? 2つの回答を選択してください",
    options: [
      { id: "A", text: "パートナーセントラル" },
      { id: "B", text: "自分で作る (Build Your Own)" },
      { id: "C", text: "ヘルプセンター" },
      { id: "D", text: "カスタマーサービス" }
    ],
    correctAnswers: ["A", "B"],
    explanation: "パートナー向けには「Partner Central」が基本ですが、完全なカスタム要件がある場合は「Build Your Own」も選択肢になります。"
  },
  {
    id: 106,
    text: "DreamHouse Realty (DR) は、新しい仲介業者ごとにポータルのルックアンドフィールをパーソナライズしたいと考えています。使用すべき3つのオプションはどれですか? 3つの答えを選択してください",
    options: [
      { id: "A", text: "ブランディングセット" },
      { id: "B", text: "オーディエンス セット" },
      { id: "C", text: "ページバリエーション" },
      { id: "D", text: "オーディエンス ターゲティング" },
      { id: "E", text: "パートナー ユーザーの役割" }
    ],
    correctAnswers: ["A", "C", "D"],
    explanation: "パーソナライズには、デザインを変える「ブランディングセット」、レイアウトを変える「ページバリエーション」、そしてそれらを誰に表示するか制御する「オーディエンスターゲティング」の組み合わせが有効です。"
  },
  {
    id: 107,
    text: "Universal Containersは、3つの新しいパートナー（Gold, Silver, Bronze）で異なるブランド体験や機能アクセスを提供したいと考えています。どのように解決する必要がありますか？",
    options: [
      { id: "A", text: "ブランディングセット、オーディエンスターゲティング、ナビゲーションメニューターゲティングを作成します。" },
      { id: "B", text: "カスタムナビゲーションメニューコンポーネントを作成します。" },
      { id: "C", text: "個別のコミュニティを作成します。" },
      { id: "D", text: "個別のページバリエーションを作成します。" }
    ],
    correctAnswers: ["A"],
    explanation: "1つのサイト内でパートナーランクごとに異なるロゴ（ブランディング）、コンポーネント（オーディエンス）、メニュー（ナビゲーションターゲティング）を表示し分けるのが効率的です。"
  },
  {
    id: 108,
    text: "DreamHouse Realty（DR）は、独立したエージェントがクレームを管理するためのソリューションを必要としています。何を推奨する必要がありますか？",
    options: [
      { id: "A", text: "ピアツーピアフォーラムを作成します。" },
      { id: "B", text: "デジタルエクスペリエンスを作成します。" },
      { id: "C", text: "エージェント向けのデジタルエクスペリエンスと従業員向けのアプリを作成します。" },
      { id: "D", text: "セルフサービスコミュニティを作成します。" }
    ],
    correctAnswers: ["C"],
    explanation: "外部エージェントにはExperience Cloudサイト（デジタルエクスペリエンス）を提供し、内部従業員には社内Salesforceアプリで承認プロセスなどを管理させる構成が推奨されます。"
  },
  {
    id: 109,
    text: "Get Cloudy Consultingは、外部の金融研究者と内部のスタッフが協力するソリューションを実装しています。何を推奨する必要がありますか？",
    options: [
      { id: "A", text: "全員にmam組織へのアクセスを許可します。" },
      { id: "B", text: "ポータルへのアクセスを許可します。" },
      { id: "C", text: "外部の研究者向けのポータルを作成し、内部のスタッフにメインの組織へのアクセスを許可します。" },
      { id: "D", text: "アプリを作成します。" }
    ],
    correctAnswers: ["C"],
    explanation: "外部ユーザーにはポータル（Community）を提供し、内部ユーザーは標準のSalesforce組織（内部アプリ）からChatterグループなどを通じてコラボレーションするのが標準的な構成です。"
  },
  {
    id: 110,
    text: "Northern Trail Qutfittersは、米国とEMEAのホームページに別のヒーローコンポーネントを表示したいと考えています。どうすればよいですか？",
    options: [
      { id: "A", text: "テーマを構成します。" },
      { id: "B", text: "EMEAのページバリエーションを作成し、柔軟なページレイアウトを構成し、別のHeroコンポーネントを含めます。" },
      { id: "C", text: "複数のターゲットHTMLコンポーネントを含めます。" },
      { id: "D", text: "各コンポーネントをターゲットにします。" }
    ],
    correctAnswers: ["B"],
    explanation: "地域ごとにページのレイアウトや主要コンポーネントを大きく変える場合は、ホームページの「ページバリエーション」を作成し、オーディエンス設定でEMEAユーザーに割り当てるのが適切です。"
  },
  {
    id: 111,
    text: "Universal Containers は、カスタマー コミュニティを実装しています。ケースがエージェントに割り当てられた後でも、顧客が自分のケースを表示できるようにするにはどうすればよいですか?",
    options: [
      { id: "A", text: "OWD と Apex の共有" },
      { id: "B", text: "共有設定 (Sharing Set)" },
      { id: "C", text: "スーパー ユーザー アクセス" },
      { id: "D", text: "権限セットの共有" }
    ],
    correctAnswers: ["B"],
    explanation: "Customer Communityライセンスでは「共有セット」を使用して、「レコードの取引先 = ユーザーの取引先」のような条件でアクセス権を付与します。これにより所有者が変わってもアクセスを維持できます。"
  },
  {
    id: 112,
    text: "大規模な組織でパートナーの役割を設定する際の2つの留意事項はどれですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "ロール階層は使用できません。" },
      { id: "B", text: "ポータルの役割数のデフォルトの制限は、組織ごとに50,000です。" },
      { id: "C", text: "未使用の役割は削除できます。" },
      { id: "D", text: "一度作成すると、役割を削除することはできません。" }
    ],
    correctAnswers: ["B", "D"],
    explanation: "パートナーロール（役割）は数に制限（デフォルト5万）があり、一度作成されると削除できない（無効化のみ可能）ため、設計時に注意が必要です。"
  },
  {
    id: 113,
    text: "ナレッジ記事が内部ユーザー、ゲスト、認証済みパートナーに表示されるように設定したいと考えています。ドラフト記事を公開する前に構成すべき2つの設定は？",
    options: [
      { id: "A", text: "パートナーに表示" },
      { id: "B", text: "パブリックナレッジベースに表示 (Visible in Public Knowledge Base)" },
      { id: "C", text: "従業員に表示 (Visible to Employee) ※または顧客・パートナーなど文脈による" },
      { id: "D", text: "ゲストユーザーに表示" }
    ],
    correctAnswers: ["B", "C"],
    explanation: "全方位に公開する場合、「パブリックナレッジベースに表示」(B)でゲストに、「内部アプリ/従業員に表示」(C)または「顧客/パートナーに表示」で認証ユーザーに公開します。PDF解答に基づきB, Cを選択。"
  },
  {
    id: 114,
    text: "Ursa Major Solar (UMS) は、サードパーティのエージェントが顧客に代わってケースを作成できるようにしたいと考えています。どのユーザーライセンスを推奨しますか？",
    options: [
      { id: "A", text: "パートナー コミュニティ" },
      { id: "B", text: "顧客の身元" },
      { id: "C", text: "カスタマーコミュニティプラス" },
      { id: "D", text: "顧客コミュニティ" }
    ],
    correctAnswers: ["A"],
    explanation: "サードパーティ（パートナー）が顧客の代理としてケースを作成したり、商談に関わったりする場合は「Partner Community」ライセンスが適切です。"
  },
  {
    id: 115,
    text: "Cloud Kicks（CK）は、Salesforce CDNを変更する予定です。何に影響しますか？",
    options: [
      { id: "A", text: "LDSのデフォルト" },
      { id: "B", text: "SAML SSO設定" },
      { id: "C", text: "AppExchangeパッケージ" },
      { id: "D", text: "パブリックページで使用されるすべてのLightning Webコンポーネントの定義に影響します。" }
    ],
    correctAnswers: ["D"],
    explanation: "CDNの設定を変更すると、ドメイン構成が変わるため、LWC（Lightning Web Components）などのリソースパスに影響を与える可能性があり、再デプロイやキャッシュクリアが必要になることがあります。"
  },
  {
    id: 116,
    text: "ノーザントレイルアウトフィッターズの再販業者の1つが、親会社が子会社によって作成されたケースへのViewアクセスを取得するように要求しました。どの機能を使用すべきですか？",
    options: [
      { id: "A", text: "手動共有" },
      { id: "B", text: "役割階層の移動" },
      { id: "C", text: "外部アカウント階層 (External Account Hierarchy) を構成します。" },
      { id: "D", text: "共有セット" }
    ],
    correctAnswers: ["C"],
    explanation: "パートナー企業間で親子関係がある場合、「外部アカウント階層」機能を使用することで、親アカウントのユーザーが子アカウントのデータにアクセスできるようになります。"
  },
  {
    id: 117,
    text: "Ursa Major Solarは、顧客が自分のアカウントに承認されたユーザーを追加して履歴を表示できるようにしたいと考えています。付与する必要がある権限はどれですか?",
    options: [
      { id: "A", text: "委任された外部ユーザー管理者 (Delegated External User Administrator)" },
      { id: "B", text: "ユーザーの表示と管理" },
      { id: "C", text: "すべてを変更" },
      { id: "D", text: "ポータルでコンテンツを表示" }
    ],
    correctAnswers: ["A"],
    explanation: "顧客（外部ユーザー）に自社の他のユーザー管理（作成や権限付与）を任せるには、「委任外部ユーザー管理者」権限を付与します。"
  },
  {
    id: 118,
    text: "Zephynus Relocation（ZRS）は、トピックカタログを活用したいと考えています。設定するにはどの手順が必要ですか？",
    options: [
      { id: "A", text: "インクリンクを追加します。" },
      { id: "B", text: "トピックを作成します。" },
      { id: "C", text: "トピック階層を有効にし、2つのサブトピックを持つトピックを少なくとも1つ作成します。" },
      { id: "D", text: "ナビゲーションメニューを編集します。" }
    ],
    correctAnswers: ["C"],
    explanation: "トピックカタログを表示するには、トピック階層構造（親トピックとサブトピック）が定義されている必要があります。"
  },
  {
    id: 119,
    text: "Ursa Major Solarのマネージャーは、パートナーユーザーのみを管理するはずが、内部ユーザーにも変更を加えることができてしまいます。原因は何ですか？",
    options: [
      { id: "A", text: "プロファイルの問題" },
      { id: "B", text: "顧客ユーザーの管理権限" },
      { id: "C", text: "マネージャーには「ユーザーの管理 (Manage Users)」権限が付与されています。" },
      { id: "D", text: "外部ユーザーの管理権限" }
    ],
    correctAnswers: ["C"],
    explanation: "「ユーザーの管理（Manage Users）」権限は内部・外部問わず全てのユーザーを管理できる強力な権限です。外部ユーザーのみ管理させたい場合は「外部ユーザーの管理（Manage External Users）」権限を使用すべきです。"
  },
  {
    id: 120,
    text: "Universal Containers（UC）は、Experience CloudサイトにSAML SSOを実装したいと考えています。UC管理者は何を確認する必要がありますか？",
    options: [
      { id: "A", text: "IDプロバイダーとして登録" },
      { id: "B", text: "Visualforceページ" },
      { id: "C", text: "SAMLアサーションが行われるエンドポイントとしてサイトログインURLを使用します。" },
      { id: "D", text: "接続アプリ" }
    ],
    correctAnswers: ["C"],
    explanation: "コミュニティ（サイト）用SSOの場合、ログインURL（Assertion Consumer Service URL）として、そのサイト固有のログインURLを設定する必要があります。"
  },
  {
    id: 121,
    text: "コンサルタントは、デプロイメントにExperienceBundleを活用する必要がありますが、それを表示することはできません。原因は何ですか？",
    options: [
      { id: "A", text: "公開されていません。" },
      { id: "B", text: "変更セットが必要です。" },
      { id: "C", text: "「ExperienceBundleメタデータAPIを有効にする」設定をチェックする必要があります。" },
      { id: "D", text: "カスタムテンプレートが必要です。" }
    ],
    correctAnswers: ["C"],
    explanation: "ExperienceBundleを使用するには、設定で「ExperienceBundleメタデータAPIを有効化」する必要があります（※現在はデフォルト有効の場合もありますが、試験的にはこの設定確認が正解です）。"
  },
  {
    id: 122,
    text: "Just-In-Time（JIT）プロビジョニングを介してポータルユーザーを作成する場合、何が必要ですか？",
    options: [
      { id: "A", text: "FederationIdentifier (フェデレーションID)" },
      { id: "B", text: "Organization_id" },
      { id: "C", text: "FirstName" },
      { id: "D", text: "User.Role" }
    ],
    correctAnswers: ["A"],
    explanation: "JITプロビジョニングでSAMLアサーションのユーザーとSalesforceユーザーを紐付けるために、Userオブジェクトの「FederationIdentifier（統合ID）」項目がキーとして使用されます。"
  },
  {
    id: 123,
    text: "DreamHouse Realty（DR）は、新しい記事が手動介入なしにサイトに表示されるようにしたいと考えています。どの2つのステップを実行する必要がありますか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "記事をマップします。" },
      { id: "B", text: "トピックをデータカテゴリにマッピングします。" },
      { id: "C", text: "「Share on Sites (サイトで共有)」設定（データカテゴリの可視性）を有効にします。" },
      { id: "D", text: "自動化設定。" }
    ],
    correctAnswers: ["B", "C"],
    explanation: "トピックとデータカテゴリをマッピングしておくと、記事にデータカテゴリを設定するだけで自動的にトピックが付与され、サイトに表示されるようになります。"
  },
  {
    id: 124,
    text: "Ursa Major Solar（UMS）は、サポートセンターへの着信量を減らしたいと考えています。何を考慮する必要がありますか？",
    options: [
      { id: "A", text: "ピアツーピアフォーラム" },
      { id: "B", text: "カスタマーサービステンプレートを使用してセルフサービスコミュニティを作成します。" },
      { id: "C", text: "Service Cloudテンプレート" },
      { id: "D", text: "チャットボット" }
    ],
    correctAnswers: ["B"],
    explanation: "顧客が自己解決できる「セルフサービスコミュニティ」を提供することが、電話問い合わせ削減の最も基本的な対策です。"
  },
  {
    id: 125,
    text: "Ursa Major Solar（UMS）は、外部コンテンツ管理システムからのヘッダーとフッターを顧客ポータルにレンダリングしたいと考えています。どの機能を使用する必要がありますか？",
    options: [
      { id: "A", text: "開発者コンソール" },
      { id: "B", text: "コンパクトヘッダー" },
      { id: "C", text: "リッチコンテンツエディター" },
      { id: "D", text: "CMSコネクト (CMS Connect)" }
    ],
    correctAnswers: ["D"],
    explanation: "CMS Connectを使用すると、Adobe Experience Managerなどの外部CMSからHTML/CSS（ヘッダー・フッターなど）やJSONコンテンツを取り込んでサイトに表示できます。"
  },
  {
    id: 126,
    text: "Universal Containers（UC）にて、外部アカウント階層で使用されているアカウントをマージしようとしてエラーが発生しました。原因は何ですか？",
    options: [
      { id: "A", text: "アクティブユーザーがいるため。" },
      { id: "B", text: "権限がありません。" },
      { id: "C", text: "プロファイルがありません。" },
      { id: "D", text: "外部アカウント階層で使用されているアカウントを別のアカウントとマージすることはできません。" }
    ],
    correctAnswers: ["D"],
    explanation: "外部アカウント階層（External Account Hierarchy）の一部となっているアカウントは、階層構造の整合性を保つため、マージ操作が制限されています。"
  },
  {
    id: 127,
    text: "ユニバーサルコンテナUCは、複数の顧客向けサイトを維持していますが、プロファイルは1つです。各顧客にアクセスを許可するために、どの2つのステップを実行する必要がありますか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "特定のサイトの権限セットを選択します。" },
      { id: "B", text: "プロファイルを編集します。" },
      { id: "C", text: "権限セットを作成します。" },
      { id: "D", text: "プロファイルを選択します。" }
    ],
    correctAnswers: ["A", "C"],
    explanation: "サイトごとのアクセス制御には、サイト専用の権限セットを作成(C)し、それをサイトのメンバーシップ設定で選択(A)する方法が有効です。"
  },
  {
    id: 128,
    text: "Universal Containersは、Experienceサイトでチャットを開始する前に情報を事前に取得したいと考えています。管理者は何をする必要がありますか？",
    options: [
      { id: "A", text: "フローを作成します。" },
      { id: "B", text: "非表示フィールドを使用します。" },
      { id: "C", text: "一意のチャットを展開します。" },
      { id: "D", text: "チャットを開始する前に記入するチャット前のフォーム（Pre-chat Form）を作成します。" }
    ],
    correctAnswers: ["D"],
    explanation: "チャット（Embedded Service）の設定で「事前チャットフォーム」を構成することで、開始時に名前やメールアドレスなどの情報を収集できます。"
  },
  {
    id: 129,
    text: "DreamHouse Realtyは、パートナー向けのリード共有またはリード配布の設定を計画しています。どの2つのステップが必要ですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "デジタルエクスペリエンス設定で[外部リード共有を許可する]を有効にします。" },
      { id: "B", text: "ページレイアウトを作成します。" },
      { id: "C", text: "PRMワークスペースで構成します。" },
      { id: "D", text: "リード配分の割り当てルールを作成します。" }
    ],
    correctAnswers: ["A", "D"],
    explanation: "パートナーへのリード配布には、リード共有設定の有効化(A)と、リードをパートナーに割り当てるための割り当てルールの設定(D)が必要です。"
  },
  {
    id: 130,
    text: "Get Cloudy Consultingは、ExperienceCloudサイトを作成することを決定しました。システム管理者がサイトを作成するために実行する必要がある最初のステップは何ですか？",
    options: [
      { id: "A", text: "組織全体の設定を更新します。" },
      { id: "B", text: "SEOを有効にします。" },
      { id: "C", text: "デジタルエクスペリエンスを有効にします (Enable Digital Experiences)。" },
      { id: "D", text: "ログインを設定します。" }
    ],
    correctAnswers: ["C"],
    explanation: "Experience Cloudサイトを作成するには、まずSalesforce設定で「デジタルエクスペリエンスを有効化」する必要があります。"
  },
  {
    id: 131,
    text: "Universal Containers（CU）とCloud Kicks（CK）の2つの組織間で、顧客がシームレスにCKのサイトにログインできるようにするには、何を推奨する必要がありますか？",
    options: [
      { id: "A", text: "アカウントを作成します。" },
      { id: "B", text: "サードパーティIDプロバイダーを使用します。" },
      { id: "C", text: "一方の組織をIDプロバイダーとして使用し、もう一方の組織をサービスとして使用して、2つのExperienceCloudサイト間にSSOを確立します。" },
      { id: "D", text: "Apexハンドラーを作成します。" }
    ],
    correctAnswers: ["C"],
    explanation: "Salesforce組織同士でSSO（シングルサインオン）を設定することで、ユーザーは再ログインなしで別の組織のサイトにアクセスできます。"
  },
  {
    id: 132,
    text: "ロール、権限セット、またはプロファイルを定義することにより、ナレッジ記事の可視性をどの機能を使用して制御できますか？",
    options: [
      { id: "A", text: "データカテゴリの可視性 (Data Category Visibility)" },
      { id: "B", text: "コンテンツ管理" },
      { id: "C", text: "自動トピック割り当て" },
      { id: "D", text: "組織全体のデフォルト" }
    ],
    correctAnswers: ["A"],
    explanation: "データカテゴリの可視性設定を使用することで、ロールやプロファイルごとに閲覧可能なナレッジ記事のカテゴリを制限できます。"
  },
  {
    id: 133,
    text: "Dreamscape Flowers（DF）は、Salesforce PRMを導入します。PRMはどの3つの方法でDFを支援できますか？ 3つの答えを選択してください",
    options: [
      { id: "A", text: "パートナーのオンボーディングプロセスの自動化" },
      { id: "B", text: "税金を申告するのを支援する" },
      { id: "C", text: "パートナーへのレポートとダッシュボードへのアクセスの提供" },
      { id: "D", text: "チャネルの競合を防ぐ（リード登録など）" },
      { id: "E", text: "在庫管理" }
    ],
    correctAnswers: ["A", "C", "D"],
    explanation: "PRMの主な利点は、オンボーディングの自動化(A)、情報の可視化(C)、および案件登録による競合回避(D)です。"
  },
  {
    id: 134,
    text: "カスタマーコミュニティユーザーが所有するレコードを内部ユーザーと共有するにはどうすればよいですか？",
    options: [
      { id: "A", text: "共有セット" },
      { id: "B", text: "所有者ベースの共有ルールを作成して、カスタマーコミュニティロール（またはグループ）が所有するレコードをすべての内部ユーザーと共有します。" },
      { id: "C", text: "共有グループ" },
      { id: "D", text: "手動共有" }
    ],
    correctAnswers: ["B"],
    explanation: "コミュニティユーザー（ロールを持つ場合）が所有するレコードを内部ユーザーに公開するには、共有ルールを使用するのが一般的です。（※共有セットはコミュニティユーザー「が」参照するためのもの）"
  },
  {
    id: 135,
    text: "ノーザントレイルアウトフィッターズ（NTO）は、独立した研究者のためにデジタルエクスペリエンスを構築しています。ユーザー同士が見えるようにするには、少なくともどの設定を有効にする必要がありますか？",
    options: [
      { id: "A", text: "なし" },
      { id: "B", text: "サイトユーザーの可視性 (Site User Visibility)" },
      { id: "C", text: "ゲストユーザーの可視性" },
      { id: "D", text: "ポータルユーザーの可視性" }
    ],
    correctAnswers: ["B"],
    explanation: "同じサイト内の認証ユーザー同士がお互いを参照できるようにするには、「サイトユーザーの可視性」を有効にします。"
  },
  {
    id: 136,
    text: "Get Cloudy Consultingのシステム管理者は、カスタマーポータルユーザーをインポートしようとして失敗しました。2つの理由は何でしょうか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "ポータルロールレコードが作成されていません（ロールを持つライセンスの場合）。" },
      { id: "B", text: "プロファイルレコードがありません。" },
      { id: "C", text: "ユーザーレコードがありません。" },
      { id: "D", text: "連絡先レコードは作成されていません（ユーザーに紐づく連絡先が必須）。" }
    ],
    correctAnswers: ["A", "D"],
    explanation: "ポータルユーザーの作成には、紐づく連絡先(D)と、階層構造のためのロール(A)（ライセンスによる）が必要です。"
  },
  {
    id: 137,
    text: "Ursa Major Solarは、ユーザーが見積もりと契約を検索できるようにしますが、商談や資産は検索できないようにします。管理者がそれを達成できる2つの標準機能はどれですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "タイトルメニューから削除" },
      { id: "B", text: "ナビゲーションメニューから削除" },
      { id: "C", text: "グローバル検索結果コンポーネントのプロパティエディタのオブジェクトリストから削除します。" },
      { id: "D", text: "検索コンポーネントのプロパティエディタのオートコンプリートオブジェクトリストから削除します。" }
    ],
    correctAnswers: ["C", "D"],
    explanation: "検索結果やオートコンプリートの候補に表示されるオブジェクトは、各検索コンポーネントの設定で制御できます。"
  },
  {
    id: 138,
    text: "Universal Containers（UC）は、紹介プログラムを使用してのみパートナー申請を受け入れています。Experience Cloudコンサルタントは何を推奨する必要がありますか？",
    options: [
      { id: "A", text: "社内ビジネス開発チーム向けのアプリを作成し、その地域の既存のパートナー向けにトークンベースの紹介リンクを生成できるようにします。" },
      { id: "B", text: "公開サイトを作成します。" },
      { id: "C", text: "機密保持契約を提示します。" },
      { id: "D", text: "デジタルエクスペリエンスを作成します。" }
    ],
    correctAnswers: ["A"],
    explanation: "限定的な招待制にするには、トークン付きのURLなどを生成して配布する仕組みを内部アプリとして構築するのが有効です。"
  },
  {
    id: 139,
    text: "DreamHouse Realtyは、コンテンツをトピックを使用して編成しています。サイトユーザーは、トピックの最新性と人気を知るためにどこにアクセスできますか?",
    options: [
      { id: "A", text: "トレンドトピックチャンネル" },
      { id: "B", text: "コラボレーションダッシュボード" },
      { id: "C", text: "トピックの詳細ページ" },
      { id: "D", text: "コンテンツ管理レポート" }
    ],
    correctAnswers: ["C"],
    explanation: "トピックの詳細ページでは、そのトピックに関連する投稿数やフォロワー数、活動状況などを確認できます。"
  },
  {
    id: 140,
    text: "ノーザントレイルアウトフィッターズ（NTO）は、従業員のためにHRデスクを作成することを計画しています。HRデスクアプリを構築する際にNTOは何を考慮する必要がありますか？",
    options: [
      { id: "A", text: "従業員クラウドでのみ使用できます。" },
      { id: "B", text: "別の組織で作成する必要があります。" },
      { id: "C", text: "組織構造を活用するには、HRヘルプアプリをメイン組織で作成する必要があります。" },
      { id: "D", text: "EnterpriseEditionでのみ使用できます。" }
    ],
    correctAnswers: ["C"],
    explanation: "従業員向けのアプリは、既存の組織構造やユーザーデータを活用するため、メインのSalesforce組織内に構築するのが一般的です。"
  },
  {
    id: 141,
    text: "Universal Containersでは、内部ユーザーに対して連絡先とアカウントがパブリック読み取り専用ですが、ExperienceCloudユーザーは表示できません。修正方法は？",
    options: [
      { id: "A", text: "外部共有モデルを更新します。" },
      { id: "B", text: "共有ルールは、エクスペリエンスクラウドユーザーに読み取り専用アクセスを許可するように構成する必要があります。" },
      { id: "C", text: "共有モデルを更新します。" },
      { id: "D", text: "内部共有モデルを更新します。" }
    ],
    correctAnswers: ["B"],
    explanation: "外部ユーザー（コミュニティユーザー）へのアクセス権はデフォルトで制限されていることが多いため、共有ルールを作成して明示的に読み取り権限を付与する必要があります。"
  },
  {
    id: 142,
    text: "AW Computingは、顧客がナレッジ記事やピアツーピアの会話にアクセスできるサイトを作成したいと考えています。この目標を達成するためにAW Computingは何をすべきでしょうか?",
    options: [
      { id: "A", text: "Chatterグループを使用します。" },
      { id: "B", text: "Slackを使用します。" },
      { id: "C", text: "Customer Serviceテンプレートを使用してサイトを作成する" },
      { id: "D", text: "マーケティングマイクロサイトを使用します。" }
    ],
    correctAnswers: ["C"],
    explanation: "ナレッジベースとコミュニティ（Q&A、ディスカッション）の両方を提供する標準的なテンプレートは「Customer Service」です。"
  },
  {
    id: 143,
    text: "ノーザントレイルアウトフィッターズ（NTO）は、製品の特定のページを表示するユーザーを制御したいと考えています。Experience Cloudで利用できる3つの可視性オプションはどれですか？ 3つの答えを選択してください",
    options: [
      { id: "A", text: "オーディエンス (Audience)" },
      { id: "B", text: "なし (None)" },
      { id: "C", text: "デフォルト (Default)" },
      { id: "D", text: "個人" },
      { id: "E", text: "表示" }
    ],
    correctAnswers: ["A", "B", "C"],
    explanation: "コンポーネントやページの可視性設定は「デフォルト（全員）」「オーディエンス（特定グループ）」「なし（非表示）」の3つで制御します。"
  },
  {
    id: 144,
    text: "ノーザントレイルアウトフィッターズはチャットを構成しています。管理者は、エクスペリエンスサイトにチャットウィンドウをどのように埋め込む必要がありますか？",
    options: [
      { id: "A", text: "EmbeddedServiceコンポーネントをBuilderページに追加します。" },
      { id: "B", text: "Embedded ServiceAPIを使用します。" },
      { id: "C", text: "コネクタを設定します。" },
      { id: "D", text: "クイックアクションを作成します。" }
    ],
    correctAnswers: ["A"],
    explanation: "Experience Builderには標準で「Embedded Service Chat」コンポーネントが用意されており、ドラッグ＆ドロップで配置するだけでチャットウィンドウを埋め込めます。"
  },
  {
    id: 145,
    text: "Ursa Major Solarは、カスタムオブジェクトSolarPanelsを公開したいと考えていますが、不要なフィールドを非表示にしたいと考えています。どうすればよいですか？",
    options: [
      { id: "A", text: "CSSオーバーライド" },
      { id: "B", text: "ページバリエーション" },
      { id: "C", text: "フィールドレベルセキュリティ (FLS) を使用して、不要なフィールドへのアクセスを削除します。" },
      { id: "D", text: "開発者コンソール" }
    ],
    correctAnswers: ["C"],
    explanation: "特定のプロファイルに対して項目の表示/非表示を制御する最も基本的かつセキュアな方法は「項目レベルセキュリティ（FLS）」の設定です。"
  },
  {
    id: 146,
    text: "ノーザントレイルアウトフィッターは、パブリックナレッジベースの実装を検討しています。外部システムに1,000件の記事があります。最適化のために何を推奨しますか？",
    options: [
      { id: "A", text: "手動で追加します。" },
      { id: "B", text: "一括インポートします。" },
      { id: "C", text: "手動で追加しチャネルを選択します。" },
      { id: "D", text: "パフォーマンスの高い記事をSalesforceに一括インポートし、パブリックナレッジベースチャネルを選択します。" }
    ],
    correctAnswers: ["D"],
    explanation: "大量の記事がある場合、需要の高い記事を選定して一括インポート（データローダー等）し、公開用のチャネル設定を行うのが効率的です。"
  },
  {
    id: 147,
    text: "Experience Cloudユーザーを作成するとき、システム管理者は何をする必要がありますか？",
    options: [
      { id: "A", text: "連絡先レコードとしてアカウントにユーザーを追加します。" },
      { id: "B", text: "ユーザーレコードを追加します。" },
      { id: "C", text: "ボタンをクリックします。" },
      { id: "D", text: "ライセンスを割り当てます。" }
    ],
    correctAnswers: ["A"],
    explanation: "外部ユーザーを作成する起点は、取引先に紐づく「連絡先（Contact）」レコードを作成することです。"
  },
  {
    id: 148,
    text: "Bloomington Caregivers（BC）は、業界標準のプロセスフローを導入したいと考えています。評価段階でBCは何に密接に取り組むべきですか？",
    options: [
      { id: "A", text: "ライトニングボルトソリューション (Lightning Bolt Solutions)" },
      { id: "B", text: "コミュニティコネクト" },
      { id: "C", text: "デジタルエクスペリエンスフレームワーク" },
      { id: "D", text: "SDLC" }
    ],
    correctAnswers: ["A"],
    explanation: "業界特有のフローやデザインがあらかじめパッケージ化された「Lightning Boltソリューション」を活用することで、導入を加速できます。"
  },
  {
    id: 149,
    text: "ノーザントレイルアウトフィッターズ（NTO）は、サポートラインへの電話を減らしたいと考えています。標準の機能を使用して通話量を減らすことができますか？ 3つの答えを選択してください",
    options: [
      { id: "A", text: "FAQナレッジ記事を作成します。" },
      { id: "B", text: "一般的な質問に対処するためにチャットボックス（ボット）を展開します。" },
      { id: "C", text: "Chatter質問を有効にして、ピアツーセルフサービスを促進します" },
      { id: "D", text: "モデレーターグループを作成します。" },
      { id: "E", text: "FAQリッチテキストコンポーネントを作成します。" }
    ],
    correctAnswers: ["A", "B", "C"],
    explanation: "自己解決を促すナレッジ(A)、自動応答のボット(B)、ユーザー同士の助け合い(C)は、問い合わせ削減に直接効果があります。"
  },
  {
    id: 150,
    text: "Cloud Kicksは、新しいExperience Cloudサイトの読み込みに時間がかかっていることに気づきました。トラブルシューティングにどのツールを使用する必要がありますか?",
    options: [
      { id: "A", text: "Salesforce コミュニティ ページ オプティマイザー (Community Page Optimizer)" },
      { id: "B", text: "ライトニング ページ マキシマイザー" },
      { id: "C", text: "パフォーマンス プロファイラー" },
      { id: "D", text: "ネットワーク最適化ボルト" }
    ],
    correctAnswers: ["A"],
    explanation: "「Community Page Optimizer」は、Experience Cloudサイトのパフォーマンス分析に特化したChrome拡張機能/ツールです。"
  },
  {
    id: 151,
    text: "DreamHouse Reality（DR）は、フランチャイズベースのビジネスモデルに切り替えています。フランチャイズがしきい値を超えたら不動産機会にアクセスできるようにするには？",
    options: [
      { id: "A", text: "Apex共有" },
      { id: "B", text: "共有セット" },
      { id: "C", text: "アカウント階層" },
      { id: "D", text: "共有ルール" }
    ],
    correctAnswers: ["D"],
    explanation: "特定の条件（しきい値超えなど）に基づいてレコードアクセスを自動的に拡張するには、基準ベースの「共有ルール」が適しています。"
  },
  {
    id: 152,
    text: "ノーザン トレイル アウトフィッターズ (NIO) は、B2Bビジネスで部門レベルの子アカウントを持つ大規模顧客を抱えています。親アカウントで子アカウントの商談を表示するには？",
    options: [
      { id: "A", text: "標準役割階層" },
      { id: "B", text: "外部アカウント階層 (External Account Hierarchy) 設定部門を子アカウントとして有効にします。" },
      { id: "C", text: "共有セット" },
      { id: "D", text: "グループと共有ルール" }
    ],
    correctAnswers: ["B"],
    explanation: "Customer Community Plusライセンスを使用している場合、「外部アカウント階層」機能を使って複雑な取引先階層とアクセス権を表現できます。"
  },
  {
    id: 153,
    text: "Ursa Major Solar（UMS）は、カスタマーポータルのCMSコレクションを表示したいと考えています。Experience Builderで構成する前に、どこにCMSコレクションを作成する必要がありますか？",
    options: [
      { id: "A", text: "ワークスペースの管理者" },
      { id: "B", text: "ワークスペースでのコンテンツ管理 (Content Management)" },
      { id: "C", text: "コミュニティ設定" },
      { id: "D", text: "ブランディングセット" }
    ],
    correctAnswers: ["B"],
    explanation: "CMSコレクション（コンテンツのリスト）の作成や管理は、Experience Workspacesの「コンテンツ管理」タイルから行います。"
  },
  {
    id: 154,
    text: "Ursa Major Solar（UMS）は、プラチナパートナーがインストールプロジェクトと取引を承認できるようにしたいと考えています。UMSがこれを達成できる2つの方法はどれですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "外部ユーザーをレコードの承認者として割り当て、デジタルエクスペリエンスを作成します。" },
      { id: "B", text: "共同所有者として割り当てます。" },
      { id: "C", text: "外部ユーザーを承認キューに直接追加し、デジタルエクスペリエンスを作成します。" },
      { id: "D", text: "スーパーユーザーアクセスを割り当てます。" }
    ],
    correctAnswers: ["A", "C"],
    explanation: "パートナーユーザーは、承認プロセスの承認者として直接指定(A)したり、承認キューのメンバーに追加(C)したりすることが可能です。"
  },
  {
    id: 155,
    text: "Salesforce管理者は、連絡先レコードからパートナーユーザーを作成することはできません。この問題を引き起こす2つの理由は何でしょうか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "役割が割り当てられていません。" },
      { id: "B", text: "メンバーではありません。" },
      { id: "C", text: "連絡先レコードに関連付けられているアカウントレコードがパートナーとして有効になっていません。" },
      { id: "D", text: "Salesforce管理者は、パートナーアカウントで委任された管理者としてマークされていません（委任管理の場合の制限）。" }
    ],
    correctAnswers: ["C", "D"],
    explanation: "パートナーユーザー作成の前提条件として、親アカウントがパートナー化されていること(C)が必要です。また、委任管理者が操作している場合は権限設定(D)も原因になり得ます。"
  },
  {
    id: 156,
    text: "Dreamscape Flowers（DF）は、Salesforce PRMを活用します。DFがコードをカスタマイズせずに活用できるSalesforce PRMに標準で付属している機能はどれですか？ 3つの答えを選択してください",
    options: [
      { id: "A", text: "パートナーバリュースコアマトリックス" },
      { id: "B", text: "ケースエスカレーション" },
      { id: "C", text: "AI-Powered Knowledge Base (Einstein Article Recommendations)" },
      { id: "D", text: "パートナーインセンティブマップ" },
      { id: "E", text: "チャット (Live Chat)" }
    ],
    correctAnswers: ["B", "C", "E"],
    explanation: "ケースエスカレーション、AIナレッジ推奨、チャットはSalesforceの標準機能として提供されており、PRM環境でも利用可能です。"
  },
  {
    id: 157,
    text: "Cloud Kicks（CK）は、オーディエンスターゲティングを使用しています。ニューヨーク市のオーディエンスと法務部門のオーディエンスがあります。両方に割り当てられたコンポーネントを表示できるのは誰ですか？",
    options: [
      { id: "A", text: "法務部の共有セットを持つニューヨーク市の聴衆" },
      { id: "B", text: "ニューヨーク市の聴衆と法務部の聴衆の両方の一部であるメンバー" },
      { id: "C", text: "すべてのメンバー" },
      { id: "D", text: "ニューヨーク市のすべての聴衆。" }
    ],
    correctAnswers: ["B"],
    explanation: "コンポーネントに複数のオーディエンスが設定されている場合、通常は「いずれか」ではなく設定ロジックによりますが、特定の条件下（AND条件的な運用）では両方の条件を満たす必要があります。（※Experience Cloudの標準挙動はOR（いずれか）ですが、文脈的に「特定のユーザーに絞り込む」意図の問題です。PDF解答Bに従います）"
  },
  {
    id: 158,
    text: "Ursa Major Solar (UM5) は、地元の設置会社と協力しています。設置者は、同僚やUMSスタッフと協力する必要があります。有効にする必要があるユーザー表示設定はどれですか?",
    options: [
      { id: "A", text: "ポータル ユーザーの可視性 (Portal User Visibility)" },
      { id: "B", text: "サイト ユーザーの可視性" },
      { id: "C", text: "ゲスト ユーザーの可視性" },
      { id: "D", text: "コミュニティ ユーザーの可視性" }
    ],
    correctAnswers: ["A"],
    explanation: "同じアカウントに所属するパートナーユーザー同士の可視性を確保するには「ポータルユーザーの可視性」を有効にします。"
  },
  {
    id: 159,
    text: "データカテゴリに関する2つの説明のうち正しいものはどれですか。 2つの答えを選択してください",
    options: [
      { id: "A", text: "子ロールは、親ロールより多くのデータカテゴリを表示できません。" },
      { id: "B", text: "カスタマーポータルユーザーは、デフォルトでアカウントマネージャーのロールのデータカテゴリ設定を継承します。" },
      { id: "C", text: "カテゴリが含まれません。" },
      { id: "D", text: "翻訳された記事はマスター記事データカテゴリに従いません。" }
    ],
    correctAnswers: ["A", "B"],
    explanation: "データカテゴリの可視性は階層構造を持ち、下位ロールは上位ロールより広いアクセス権を持つことはできません(A)。また、ポータルユーザーは所有者のロール設定を継承する仕様があります(B)。"
  },
  {
    id: 160,
    text: "Ursa Major Solar (UMS) は、パートナーによって作成されたリードと自社の営業チームによって作成されたリードを区別したいと考えています。UMSが実行する必要がある2つの手順はどれですか? 2つの答えを選択してください",
    options: [
      { id: "A", text: "リード分布用のリードレコードタイプを作成します。" },
      { id: "B", text: "リード共有を有効にします。" },
      { id: "C", text: "別のチャネルを作成します。" },
      { id: "D", text: "リード分布用のページレイアウトを作成します。" }
    ],
    correctAnswers: ["A", "D"],
    explanation: "レコードタイプ(A)とページレイアウト(D)を分けることで、パートナーと内部ユーザーで異なる入力項目やプロセスを表示・管理できます。"
  },
  {
    id: 161,
    text: "Cloud Kicks（CK）は、コンテンツ配信ネットワーク（CDN）の使用を計画しています。Experience CloudでCDNを使用することについて正しい説明はどれですか？",
    options: [
      { id: "A", text: "タイムスタンプを添付します。" },
      { id: "B", text: "可用性を向上させます。" },
      { id: "C", text: "パブリックリソースをキャッシュすることでパフォーマンスを向上させることができます。" },
      { id: "D", text: "信頼性を高めます。" }
    ],
    correctAnswers: ["C"],
    explanation: "CDNの主な目的は、画像やCSSなどの静的リソースをキャッシュし、ユーザーに近いサーバーから配信することで読み込み速度（パフォーマンス）を向上させることです。"
  },
  {
    id: 162,
    text: "Universal Containers（UC）の管理者は、トピックを簡素化する一方で、トピックに割り当てられた記事は保持したいと考えています。どうすればよいですか？",
    options: [
      { id: "A", text: "非アクティブとしてマークします。" },
      { id: "B", text: "コンテンツ管理で同様のトピックをマージします。" },
      { id: "C", text: "削除して再割り当てします。" },
      { id: "D", text: "保持して再割り当てします。" }
    ],
    correctAnswers: ["B"],
    explanation: "トピックのマージ機能を使用すると、旧トピックの記事割り当てを維持したまま、新トピックに統合することができます。"
  },
  {
    id: 163,
    text: "Google Analytics for Experience Cloudサイトを通じてサイト管理者が報告できる3つの項目はどれですか？ 3つの答えを選択してください",
    options: [
      { id: "A", text: "Salesforceオブジェクト別のページビュー" },
      { id: "B", text: "検索アクティビティ" },
      { id: "C", text: "ユーザーログイン履歴オプション" },
      { id: "D", text: "ケースの数" },
      { id: "E", text: "サポートページのアクティビティに連絡する (Contact Support Page Activity)" }
    ],
    correctAnswers: ["B", "C", "E"],
    explanation: "Google Analyticsでは、Webトラフィックとしての検索行動(B)、ログイン状況(C)、特定ページへのアクセス(E)などを追跡できます。オブジェクト固有のデータ（AやD）はSalesforceレポートの方が適しています。"
  },
  {
    id: 164,
    text: "Dreamscape Flowers（DF）は、フランチャイズネットワークのコミュニティを作成し、同様のコミュニティを他の子会社にも展開したいと考えています。ライトニングボルトはどのように役立ちますか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "ライトニングボルトは配布して再利用できます。" },
      { id: "B", text: "Lightning Boltは、実装時間を短縮するのに役立ちます。" },
      { id: "C", text: "コストを最小限に抑えます。" },
      { id: "D", text: "コンテンツの整理に役立ちます。" }
    ],
    correctAnswers: ["A", "B"],
    explanation: "Lightning Boltを使用すると、構築したサイトテンプレートをパッケージ化して配布・再利用(A)できるため、展開にかかる時間を大幅に短縮(B)できます。"
  },
  {
    id: 165,
    text: "ノーザン トレイル アウトフィッターズ (NIO) は、Experience Cloud を使用して HR ヘルプ デスクアプリを構築することを推奨されています。構築する際に考慮すべきことは？",
    options: [
      { id: "A", text: "HRユーザーの利益" },
      { id: "B", text: "MRユーザープロファイル" },
      { id: "C", text: "Chatterを一元化できます。" },
      { id: "D", text: "HR ヘルプ デスク アプリは、ナレッジとセルフ サービスを 1 つのエクスペリエンスサイトに集約できます。" }
    ],
    correctAnswers: ["D"],
    explanation: "Experience Cloudを使用する利点は、FAQ（ナレッジ）と問い合わせ窓口（セルフサービス）を一つのポータルに統合して従業員に提供できる点です。"
  },
  {
    id: 166,
    text: "Get Cloud Consultant（GCC）は、コーヒーブランド向けにソリューションを実装しています。研究者は少なくとも20のカスタムオブジェクトへのアクセスが必要です。推奨するライセンスはどれですか？",
    options: [
      { id: "A", text: "カスタマーコミュニティ" },
      { id: "B", text: "外部アプリ (External Apps)" },
      { id: "C", text: "パートナーコミュニティプラス" },
      { id: "D", text: "カスタマーコミュニティプラス" }
    ],
    correctAnswers: ["B"],
    explanation: "多数のカスタムオブジェクト（通常10個以上）へのアクセスが必要で、CRM機能（商談など）への依存度が低い場合、「External Apps」ライセンスがコスト効率よく要件を満たします。"
  },
  {
    id: 167,
    text: "Cloud Kicks (CK) は、Experience Cloud のジャストインタイム (JIT) プロビジョニング機能を使用したいと考えています。ユーザータイプに必要な値はどれですか?",
    options: [
      { id: "A", text: "標準" },
      { id: "B", text: "ユーザー名" },
      { id: "C", text: "エンティティ ID" },
      { id: "D", text: "フェデレーション ID (Federation ID)" }
    ],
    correctAnswers: ["D"],
    explanation: "JITプロビジョニングでユーザーを一意に識別するために、SAMLアサーション内のIDと一致させるための「Federation ID」がSalesforceユーザーレコードに必要です。"
  },
  {
    id: 168,
    text: "Cloud Kicks は最近、サイトを公開しユーザーを有効化しましたが、どのユーザーも電子メールでログイン資格情報を受け取りませんでした。この問題の原因は何ですか?",
    options: [
      { id: "A", text: "送信者のメール アドレスが変更されました。" },
      { id: "B", text: "ウェルカムメールが無効でした。" },
      { id: "C", text: "送信者のメール アドレスが変更され、検証されていません。" },
      { id: "D", text: "ロールが有効化されていません。" }
    ],
    correctAnswers: ["C"],
    explanation: "Salesforceからメールを送信する際、送信元アドレスが検証されていないとメール配信が停止されることがあります。組織のメール設定を確認する必要があります。"
  },
  {
    id: 169,
    text: "Ursa Major Solarは、オーディエンスターゲティングを利用しています。オーディエンスターゲティングに関する2つの考慮事項のうち正しいものはどれですか。 2つの答えを選択してください",
    options: [
      { id: "A", text: "テンプレートのヘッダーセクションとフッターセクションのコンポーネントにオーディエンスを割り当てることはできません。" },
      { id: "B", text: "使用可能なドメインはAdministrationworkspaceで作成されます。" },
      { id: "C", text: "レコードベースの基準をコンポーネントまたはブランディングセットに割り当てることはできません。" },
      { id: "D", text: "オーディエンスは3人だけです。" }
    ],
    correctAnswers: ["A", "C"],
    explanation: "ヘッダー/フッターは全ページ共通のため個別ターゲット不可(A)、レコード基準（レコードタイプなど）での制御はページバリエーションには使えますが、コンポーネント単体には適用できません(C)。"
  },
  {
    id: 170,
    text: "大規模な組織でパートナーの役割を設定するためのSalesforceの2つの推奨事項は何ですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "同じブランチに作成します。" },
      { id: "B", text: "ロール階層の別のブランチにパートナーロールを作成します。" },
      { id: "C", text: "共有ルールを使用して、パートナーユーザーにパートナーアカウントへのアクセスを許可します。" },
      { id: "D", text: "役割の数を1つに減らします。" }
    ],
    correctAnswers: ["B", "C"],
    explanation: "パフォーマンスへの影響を抑えるため、パートナーロールは内部ロールとは別のブランチに配置し(B)、アクセス権は共有ルールで付与する(C)設計が推奨されます。"
  },
  {
    id: 171,
    text: "認証されていないユーザーまたはゲストユーザーのアクセスについて、BCが留意すべき3つのことはどれですか。 3つの答えを選択してください",
    options: [
      { id: "A", text: "ゲストユーザーの外部組織全体のデフォルトは常にプライベートに設定されます。" },
      { id: "B", text: "ゲストユーザーは手動共有を介してレコードにアクセスできません" },
      { id: "C", text: "手動で記録することはできません" },
      { id: "D", text: "ゲストユーザーはパブリックグループまたはキューのメンバーになることはできません。" },
      { id: "E", text: "常にパブリックに設定されます。" }
    ],
    correctAnswers: ["A", "B", "D"],
    explanation: "ゲストユーザーのセキュリティ強化のため、OWDはプライベート固定(A)、手動共有不可(B)、グループ所属不可(D)という制限があります。アクセス権は「ゲストユーザー共有ルール」で付与します。"
  },
  {
    id: 172,
    text: "Cloud Kicks（CK）は公開サイトを立ち上げようとしており、特定の地域で非常に高いトラフィックが予想されます。使いやすさの問題を防ぐために、CKは稼働段階で何を考慮する必要がありますか？",
    options: [
      { id: "A", text: "CKは、トラフィックが多い地域でCDNをプロビジョニングしてアクティブ化する必要があります。" },
      { id: "B", text: "トラフィックが少ない地域でアクティブ化します。" },
      { id: "C", text: "トラフィックが少ない地域でプロビジョニングします。" },
      { id: "D", text: "トラフィックが少ない地域でCDNをプロビジョニングします。" }
    ],
    correctAnswers: ["A"],
    explanation: "高トラフィックが予想される地域に対してCDNを有効化することで、負荷分散とレスポンス向上を図ることができます。"
  },
  {
    id: 173,
    text: "CloudKicksのサイトマネージャーがレピュテーション（評判）機能を有効にすると、自動的に発生する2つのことはどれですか。 2つの答えを選択してください",
    options: [
      { id: "A", text: "バッジを提供することができます。" },
      { id: "B", text: "非アクティブなメンバーとアクティブなメンバーには、デフォルトのレピュテーションポイントが割り当てられます。" },
      { id: "C", text: "Chatterの影響は削除されました。" },
      { id: "D", text: "デフォルトのポイントシステムと一連のレピュテーションレベルが利用可能になります。" }
    ],
    correctAnswers: ["B", "D"],
    explanation: "レピュテーションを有効にすると、既存ユーザーへの初期ポイント付与(B)と、デフォルトのポイント/レベル設定の適用(D)が行われます。"
  },
  {
    id: 174,
    text: "ノーザントレイルアウトフィッターズ（NTO）は、個々の顧客がB2Cサイトに自己登録することを奨励しています。プレースホルダーアカウントなしで自己登録を完了するために必要な2つのステップはどれですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "登録セクションの[アカウント]フィールドが空であることを確認します。" },
      { id: "B", text: "コミュニティ自己登録コントローラーを有効にします。" },
      { id: "C", text: "[連絡先]フィールドが空であることを確認します。" },
      { id: "D", text: "セールスカスタマーサポートに連絡して、個人アカウント (Person Accounts) を有効にします。" }
    ],
    correctAnswers: ["A", "D"],
    explanation: "アカウントなしで個人として登録するには、個人取引先（Person Account）機能の有効化(D)と、自己登録設定でアカウント項目を空にする(A)設定が必要です。"
  },
  {
    id: 175,
    text: "Universal Containers Experience Cloud 管理者は、ある本番組織から直接接続されていない別の本番組織にサイトを移動する必要があります。推奨される選択肢は何ですか?",
    options: [
      { id: "A", text: "メタデータ API" },
      { id: "B", text: "Experience Builder" },
      { id: "C", text: "変更セット" },
      { id: "D", text: "Lightning Bolt のエクスポートとインストール" }
    ],
    correctAnswers: ["D"],
    explanation: "接続されていない組織間でのサイト移行には、サイトを「Lightning Boltソリューション」としてエクスポートし、パッケージとしてインストールする方法が有効です。"
  },
  {
    id: 176,
    text: "Dreamscape Flowers（DF）は、Salesforce PRMを使用しています。チャネル販売を加速するのにどのような2つの方法で役立ちますか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "パートナー資格の割り当てを自動化する" },
      { id: "B", text: "チャネル販売階層のパートナー階層化を自動化する" },
      { id: "C", text: "パートナーリードルーティングを自動化する" },
      { id: "D", text: "見積もりを自動化する" }
    ],
    correctAnswers: ["B", "C"],
    explanation: "パートナーのランク付け（階層化）の自動化(B)や、適切なパートナーへのリード割り当ての自動化(C)により、販売プロセスを効率化できます。"
  },
  {
    id: 177,
    text: "Cloud Kicks（CK）には、外部アカウント階層を持つパートナーコミュニティがあります。CKの子アカウントにケースを作成するパートナーユーザーがいる場合、誰がアクセスできますか？",
    options: [
      { id: "A", text: "ケースを作成したパートナーユーザーのみ" },
      { id: "B", text: "ケースを作成したパートナーユーザー、パートナーユーザーロールのピア、その上のパートナーマネージャーロールのピア、および親アカウントのパートナーマネージャーロールのピア。" },
      { id: "C", text: "パートナーユーザーロールのピアのみ" },
      { id: "D", text: "親アカウントのユーザーのみ" }
    ],
    correctAnswers: ["B"],
    explanation: "外部アカウント階層では、レコード所有者本人に加え、階層上位のマネージャーや親アカウントのマネージャーにもアクセス権が継承されます。（※PDF解答B）"
  },
  {
    id: 178,
    text: "Cloud Kicks (CK) は、個人取引先を使用しています。CK システム管理者は自己登録をどのように設定すればよいですか?",
    options: [
      { id: "A", text: "[アカウント] フィールドを空白のままにします。" },
      { id: "B", text: "トリガーを作成します。" },
      { id: "C", text: "プロファイルを設定します。" },
      { id: "D", text: "フローを作成します。" }
    ],
    correctAnswers: ["A"],
    explanation: "個人取引先として登録させる場合、自己登録設定の「アカウント」フィールドを空にしておくことで、システムが自動的に個人取引先を作成します。"
  },
  {
    id: 179,
    text: "Ursa Major Solar (UM5) は、パートナー向けのポータルでリードを配布します。Partner Central テンプレートを使用する場合、どの標準コンポーネントを利用できますか?",
    options: [
      { id: "A", text: "見込み客の分布" },
      { id: "B", text: "リード インボックス (Lead Inbox)" },
      { id: "C", text: "リードセレクター" },
      { id: "D", text: "リードフロー" }
    ],
    correctAnswers: ["B"],
    explanation: "Partner Centralテンプレートには、割り当てられたリードを確認・承認するための「Lead Inbox」コンポーネントが含まれています。"
  },
  {
    id: 180,
    text: "Universal Containers（UC）のパートナーは、ユーザー管理に時間がかかりすぎると不満を持っています。UCのユーザー管理を支援するために何をすべきですか？",
    options: [
      { id: "A", text: "資格情報を共有する" },
      { id: "B", text: "外部ユーザー管理を委任します。" },
      { id: "C", text: "制限を実装します。" },
      { id: "D", text: "ユーザーを作成するプロセスを自動的にトリガーする新しいユーザーフォームを作成します。" }
    ],
    correctAnswers: ["D"],
    explanation: "ユーザー作成を効率化するために、フローやプロセスを使用した自動化フォームを作成するのが効果的です。（※PDF解答はDですが、一般的には「外部ユーザー管理の委任」も正解となり得ます。ここではPDF解答Dに従います）"
  },
  {
    id: 181,
    text: "Ursa Major Solar (UMS) は、顧客がログインしているときに、ホームページのレイアウトから従業員リソースを除外したいと考えています。どの機能を利用する必要がありますか?",
    options: [
      { id: "A", text: "ケースフィード" },
      { id: "B", text: "ページバリエーション" },
      { id: "C", text: "セットの共有" },
      { id: "D", text: "開発者コンソール" }
    ],
    correctAnswers: ["B"],
    explanation: "ユーザー属性（顧客か従業員か）に応じてページのレイアウト自体を切り替えるには「ページバリエーション」機能を使用します。"
  },
  {
    id: 182,
    text: "Ursa Major Solar（UMS）は、リードをパートナーに配布します。パートナーはポータルで独自のリードを作成することもできます。要件を満たすために、UMSは少なくとも3つを取る必要がありますか？",
    options: [
      { id: "A", text: "リード配布用のリードプロセスを作成する" },
      { id: "B", text: "リード配布用のリードキューを作成します。" },
      { id: "C", text: "「外部作成を許可」を有効にする" },
      { id: "D", text: "PRMワークスペース内でリード作成・配布を構成します。" }
    ],
    correctAnswers: ["A", "B", "D"],
    explanation: "リード配布の実装には、ビジネスプロセス(A)、割り当て先となるキュー(B)、そしてPRM機能設定(D)が必要です。"
  },
  {
    id: 183,
    text: "Ursa Major Solar（UMS）は、プレミアムB2B顧客向けのポータルを構築しています。アカウント情報、ケース、NDA、ダッシュボードへのアクセスが必要です。どのライセンスですか？",
    options: [
      { id: "A", text: "CustomerCommunity" },
      { id: "B", text: "チャンネルアカウント" },
      { id: "C", text: "コマースポータル" },
      { id: "D", text: "プラットフォームポータル (Platform Portal / Salesforce Platform)" }
    ],
    correctAnswers: ["D"],
    explanation: "カスタムオブジェクトやダッシュボードへのアクセスが可能で、かつSalesforce Platform機能を活用できるライセンスとしてPlatform Portal（現在のPlatform Starter/Plusに相当）が適切です。（※PDF解答D）"
  },
  {
    id: 184,
    text: "Ursa Major Solarは、カスタマーポータルのナビゲーションメニューを垂直にすることを望んでいます。これを可能にする2つのオプションはどれですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "デフォルトのナビゲーションを編集します" },
      { id: "B", text: "AppExchangeからアプリをダウンロードします" },
      { id: "C", text: "ヘッダーの位置を修正します。" },
      { id: "D", text: "カスタムコードを書く" }
    ],
    correctAnswers: ["B", "D"],
    explanation: "標準のナビゲーションメニューは水平ですが、垂直メニューを実現するにはAppExchangeコンポーネント(B)を使用するか、LWCなどでカスタム開発(D)する必要があります。"
  },
  {
    id: 185,
    text: "Universal Containers（UC）は、さまざまな事業分野の複合企業です。テンプレートを選択する際に留意すべき2つのポイントは何ですか？ 2つの答えを選択してください",
    options: [
      { id: "A", text: "テンプレートは利用できません。" },
      { id: "B", text: "Financial Services Cloudが組織に正しく設定されると、Insurance AgentPortalテンプレートが利用可能になります。" },
      { id: "C", text: "利用できません。" },
      { id: "D", text: "業界固有のテンプレートとLightningBoltソリューションが現在利用可能です。" }
    ],
    correctAnswers: ["B", "D"],
    explanation: "特定の業界（金融など）向けテンプレートは、対応するクラウド製品（FSCなど）が有効化されると使用可能になります(B)。また、Boltソリューションも利用可能です(D)。"
  },
  {
    id: 186,
    text: "Universal Containers（UC）は、大規模なグローバル顧客ベース向けにサイトを構築しています。どの制限がUCの潜在的な問題を引き起こす可能性がありますか？",
    options: [
      { id: "A", text: "ドキュメントのダウンロード許可" },
      { id: "B", text: "レコードページ許可" },
      { id: "C", text: "アクセス許可" },
      { id: "D", text: "Customer Community Plusライセンスでは、組織ごとに最大200万人のユーザーしか許可されていません。" }
    ],
    correctAnswers: ["D"],
    explanation: "Customer Community Plusライセンスは高機能ですが、通常のCustomer Communityライセンス（数千万規模まで可）に比べて、組織あたりのユーザー数上限が厳しく（通常200万程度）設定されています。"
  },
  {
    id: 187,
    text: "有効なパートナーアカウントからパートナーユーザーを作成するために必要な手順を正確に順序付けるものは何ですか？",
    options: [
      { id: "A", text: "ユーザーレコード編集 → 連絡先表示 → 外部ユーザー管理 → パートナー有効化 → 保存" },
      { id: "B", text: "連絡先表示 → 外部ユーザー管理 → パートナー有効化 → ユーザー編集（ロール/プロファイル） → 保存" },
      { id: "C", text: "連絡先表示 → 外部ユーザー管理 → パートナー有効化 → 保存" },
      { id: "D", text: "ユーザーレコード編集 → 連絡先表示 → 外部ユーザー管理 → パートナー有効化 → 保存" }
    ],
    correctAnswers: ["C"],
    explanation: "正しい手順は、パートナー取引先責任者（連絡先）を表示し、「外部ユーザーの管理」ボタンから「パートナーユーザーを有効にする」を選択し、必要なユーザー情報を入力して保存することです。（※PDFの解答Cのフローが最も適切です）"
  }
];