# Effects library

Motion effects for our videos. Each one runs on a `setT(t)` timeline and fits `brand.md` (the `mg-*` ones fit `mg-look.md`).

Every effect lives in `launch-video/effects/<name>/` with a `README.md` (what it is, when to use it, timing and easing), the code (a snippet, or a self-contained `demo.html`), and a `preview.mp4`. Shared helpers load in this order: `_core.js`, `_ui.js`, `_fx3.js`, `_fx4.js`. `_helpers.js` holds only timing functions and must not be loaded alongside `_core.js`. `_mg.js` is standalone.

Many effects were rebuilt from scratch in code after studying reference clips.

## Adding an effect

1. Watch the reference frame by frame and write down layers, timing, easing and what in the content triggers it.
2. Rebuild it as a pure function of time: only `translate3d`, opacity, small scale and clip-path; no CSS animations, no unseeded randomness.
3. Restyle it to `brand.md`. Use your own words, images and layout, not the reference's.
4. Compare at the same moments with `scripts/stills.py`, get it approved, then add a row here and run `python3 launch-video/scripts/make_gallery.py` from the repo root.

## Using effects in a video

- Pick by content, not by taste: the effect has to express what the shot is saying.
- One signature effect per shot at most; quiet shots are fine.
- Copy the effect's code into the video's single `index.html`.

**Status:** *Use*; *Captions only* (reveals text word by word or types outside an input, which `brand.md` bans for headlines); *Not recommended*; *Reference structure* (a multi-beat sequence to plan a cut from).

## Core effects

| Effect | Suits | Status |
|---|---|---|
| [card-roll-call](../effects/card-roll-call/README.md) | VO names items from a set one by one, then "and more" | Use |
| [checklist-pop](../effects/checklist-pop/README.md) | Steps completing in order; setup or progress | Use |
| [count-up-ring](../effects/count-up-ring/README.md) | A number tied to a claim (time, count) | Use |
| [input-typing](../effects/input-typing/README.md) | A prompt or URL being entered; opening and end card | Use |
| [particle-logo-assemble](../effects/particle-logo-assemble/README.md) | End card logo reveal | Use |
| [panel-rise](../effects/panel-rise/README.md) | Bringing in a UI panel or card | Use |

## Type and text

| Effect | Suits | Status |
|---|---|---|
| [word-slam](../effects/word-slam/README.md) 一词一拍放大落定 | A three-beat tagline read as separate beats ("Make / it / talk."). | Use |
| [blur-letter-in](../effects/blur-letter-in/README.md) 逐字模糊显影 | One short word or greeting (a voice agent saying "hello."). | Captions only |
| [rgb-split](../effects/rgb-split/README.md) RGB 分离 | One word that should feel "remixed" or switched on; a beat accent. | Use |
| [glint-sweep](../effects/glint-sweep/README.md) 字面掠光 | Drawing the eye to one keyword in a still frame. | Use |
| [word-gather](../effects/word-gather/README.md) 逐词弹入后收拢 | Subtitles and captions that follow the voiceover word by word. | Captions only |
| [inline-icon-swap](../effects/inline-icon-swap/README.md) 文中图标替换 | Listing capabilities inline ("Add (mic)(cam)(chat) to any app"). | Captions only |
| [type-with-prop](../effects/type-with-prop/README.md) 打字加道具弹入 | A product or feature name with its icon. | Use |
| [words-then-zoom](../effects/words-then-zoom/README.md) 逐词淡入后推近 | The punchline of a section ("time to ship it"). | Use |
| [beat-hard-cut](../effects/beat-hard-cut/README.md) 一拍一词的硬切 | A roll call of short items in rhythm ("voice / video / chat agents too / anywhere, anytime"). | Captions only |
| [color-flip-phrase](../effects/color-flip-phrase/README.md) 换句翻底色 | Two-line question and answer. | Not recommended |
| [blur-crossfade](../effects/blur-crossfade/README.md) 模糊交叉换句 | Rotating two or three benefit lines in one slot. | Use |
| [logo-giant-word](../effects/logo-giant-word/README.md) 标志升起加巨字落定 | Openings and section breaks. | Use |
| [sticker-peel](../effects/sticker-peel/README.md) 贴纸揭开 | "Live", "New", "Beta" labels. | Use |
| [type-then-collage](../effects/type-then-collage/README.md) 打字后拼贴入场 | A summary or result shot (transcript, chart, agent, live tag). | Use |
| [tracking-in](../effects/tracking-in/README.md) 字距收拢显影 | A two-part slogan ("Prompt less, ship more"). | Use |
| [flash-type](../effects/flash-type/README.md) 闪色打字 | A brand or product word reveal. | Not recommended |
| [word-morph](../effects/word-morph/README.md) 逐词变形换句 | Before/after lines ("start with a prompt," → "end with a live agent"). | Use |
| [rotating-word](../effects/rotating-word/README.md) 轮换关键词 | "agents that listen / speak / act". | Use |
| [letter-fade-wave](../effects/letter-fade-wave/README.md) 逐字明暗波 | One word. | Captions only |
| [drift-in](../effects/drift-in/README.md) 模糊横移入场 | A short title arriving. | Use |
| [caption-type-icon](../effects/caption-type-icon/README.md) 字幕打字插图标 | Captions over a recording. | Captions only |
| [status-list](../effects/status-list/README.md) 列表落位加状态签 | Results ("Answered / Saved / Booked") followed by the command. | Use |
| [parallax-lift](../effects/parallax-lift/README.md) 整屏上推退场 | Scene changes. | Use |
| [phrase-tail-swap](../effects/phrase-tail-swap/README.md) 句尾换词 | Same subject, different endings ("Build voice agents today" → "… with one command"). | Captions only |
| [caret-type](../effects/caret-type/README.md) 光标大字打字 | — | Not recommended |
| [logo-type](../effects/logo-type/README.md) 光晕下打出品牌名 | End card logo. | Use |
| [bracket-frame](../effects/bracket-frame/README.md) 角标框随字伸缩 | Labelling a term or a state ("{ on a call }"). | Use |
| [button-press](../effects/button-press/README.md) 按钮按下 | Click demos in designed shots. | Use |
| [pill-spinner-check](../effects/pill-spinner-check/README.md) 加载到完成 | Deploy / run / generate moments. | Use |
| [toggle-switch](../effects/toggle-switch/README.md) 开关拨动 | Turning a feature on. | Use |
| [toast-rise](../effects/toast-rise/README.md) 通知卡升起 | Events ("Agent joined the call"). | Use |
| [morph-island](../effects/morph-island/README.md) 灵动岛变形 | Showing a full flow in one shot. | Use |

## UI choreography

| Effect | Suits | Status |
|---|---|---|
| [window-rise-fill](../effects/window-rise-fill/README.md) 窗口升起推满 | Opening a product demo shot. | Use |
| [card-dip](../effects/card-dip/README.md) 缩成卡片再回满 | A pause between two actions on the same screen. | Use |
| [push-to-input](../effects/push-to-input/README.md) 推向输入框 | Showing a prompt being written. | Use |
| [node-scene-swap](../effects/node-scene-swap/README.md) 节点场景切换 | Switching between two stages of a pipeline (Compose → Organize). | Use |
| [agent-steps](../effects/agent-steps/README.md) Agent 步骤 | Showing an agent working through a task. | Use |
| [code-card-copy](../effects/code-card-copy/README.md) 代码卡复制 | A "copy this snippet" moment. | Use |
| [phone-push-chat](../effects/phone-push-chat/README.md) 手机顶走标题 | A mobile conversation shot. | Use |
| [phone-search-results](../effects/phone-search-results/README.md) 手机搜索结果 | Search or catalog shots. | Use |
| [number-roll](../effects/number-roll/README.md) 号码滚动锁定 | Assigning a phone number to a voice agent. | Use |
| [pill-zoom-through](../effects/pill-zoom-through/README.md) 胶囊放大穿场 | Scene changes between steps on a phone. | Use |
| [phone-scroll-caption](../effects/phone-scroll-caption/README.md) 手机滚动配字 | Pairing a benefit line with a scrolling screen. | Use |
| [tilted-phone-pass](../effects/tilted-phone-pass/README.md) 倾斜手机掠过 | A dynamic pass of a mobile screen. | Use |
| [tile-scatter](../effects/tile-scatter/README.md) 散落拼贴 | Showing breadth (many scenarios, integrations). | Use |
| [wall-to-wireframe](../effects/wall-to-wireframe/README.md) 图墙变线框 | "From raw material to structure" moments. | Use |
| [dot-to-button](../effects/dot-to-button/README.md) 圆点变按钮 | Start / record / go live. | Use |
| [prompt-to-answer](../effects/prompt-to-answer/README.md) 提问到回答 | The full ask-and-answer flow in one shot. | Use |
| [screen-to-device](../effects/screen-to-device/README.md) 窗口缩进显示器 | A summary beat inside a long demo. | Use |
| [terminal-lift](../effects/terminal-lift/README.md) 终端上移揭示 | CLI moments ("agora agent run"). | Use |
| [form-steps](../effects/form-steps/README.md) 表单逐题 | Onboarding or setup flows. | Use |
| [tab-to-card](../effects/tab-to-card/README.md) 标签展开成卡片 | Drilling into a section. | Use |
| [slide-to-confirm](../effects/slide-to-confirm/README.md) 滑动确认 | Confirm / join actions. | Use |
| [phone-rise-ticker](../effects/phone-rise-ticker/README.md) 手机缓升加跳数 | Metrics on mobile. | Use |
| [block-dissolve](../effects/block-dissolve/README.md) 方块溶解 | — | Not recommended |
| [zoom-out-to-input](../effects/zoom-out-to-input/README.md) 大字拉远进输入框 | Openings. Replaces caret-type: the typing ends inside an input. | Use |
| [search-collapse-cascade](../effects/search-collapse-cascade/README.md) 搜索收成图标后列表瀑布入场 | Search → results in a dashboard. | Use |
| [card-fly-to-slot](../effects/card-fly-to-slot/README.md) 卡片飞入槽位 | Payments, attaching something to a form. | Use |
| [icon-slot-rotate](../effects/icon-slot-rotate/README.md) 图标槽轮换 | Channels (phone / chat / video), integrations. | Use |
| [sheet-checklist](../effects/sheet-checklist/README.md) 底部面板勾选 | Setting something up on mobile. | Use |
| [match-cut-typing](../effects/match-cut-typing/README.md) 跨界面接着打字 | "Same question, everywhere": web, docs, app. | Use |
| [bounce-in-order](../effects/bounce-in-order/README.md) 弹跳入场加下单 | Commerce flows. | Use |
| [bar-grow](../effects/bar-grow/README.md) 柱状图生长 | A simple comparison or growth claim. | Use |
| [line-draw](../effects/line-draw/README.md) 折线描绘 | Trends. | Use |
| [percent-count-bar](../effects/percent-count-bar/README.md) 百分比进度条 | A single percentage claim. | Use |
| [ranked-bars](../effects/ranked-bars/README.md) 排名条形图 | Rankings and breakdowns. | Use |

## Transitions, data motion and UI beats

| Effect | Suits | Status |
|---|---|---|
| [headline-chart-draw](../effects/headline-chart-draw/README.md) 标题加折线描绘 | A growth claim with its chart. | Use |
| [chart-to-dot-morph](../effects/chart-to-dot-morph/README.md) 图表收成圆点 | A metric becoming the focus, then returning to context. | Use |
| [chart-dolly-panel](../effects/chart-dolly-panel/README.md) 沿图表平移加侧栏 | Long histories, then a control panel. | Use |
| [log-stream-spinner](../effects/log-stream-spinner/README.md) 转圈加日志滚动 | CLI or agent runs with a result. | Use |
| [icon-field-zoom](../effects/icon-field-zoom/README.md) 图标场推近 | "Out of all the noise, these matter." | Use |
| [belt-track](../effects/belt-track/README.md) 色块传送带 | Stepping through a pipeline to one stage. | Use |
| [dot-matrix-count](../effects/dot-matrix-count/README.md) 点阵计数 | Volume claims (calls, messages). | Use |
| [candle-rebuild](../effects/candle-rebuild/README.md) K 线重建 | Rebuilding or recomputing a series. | Use |
| [card-zoom-chip](../effects/card-zoom-chip/README.md) 卡片推进到数据签 | Drilling into one figure. | Use |
| [panel-punch-in](../effects/panel-punch-in/README.md) 面板前冲 | Emphasising one panel on a beat. | Use |
| [chart-behind-caption](../effects/chart-behind-caption/README.md) 字幕后长柱 | A caption that sits on its data. | Use |
| [line-morph-toggle](../effects/line-morph-toggle/README.md) 切换时间段折线变形 | Comparing two periods. | Use |
| [tile-wave-recolor](../effects/tile-wave-recolor/README.md) 图墙变色波 | Indexing or tagging a library. | Use |
| [scatter-sort](../effects/scatter-sort/README.md) 散点归类 | Sorting or classifying. | Use |
| [progress-pill](../effects/progress-pill/README.md) 转圈加进度 | Waiting on a long task. | Use |
| [radial-reveal](../effects/radial-reveal/README.md) 由内向外展开 | One agent reaching many places. | Use |
| [token-hop](../effects/token-hop/README.md) 令牌跳行 | Hand-offs between steps. | Use |
| [tick-then-burst](../effects/tick-then-burst/README.md) 打勾后爆开 | From routine to expansion. | Use |
| [node-tooltip-zoom](../effects/node-tooltip-zoom/README.md) 节点弹提示再推进 | Explaining one detail, then moving on. | Use |
| [streamed-table](../effects/streamed-table/README.md) 流式回答加表格 | Showing an agent’s structured output. | Use |
| [title-list-cascade](../effects/title-list-cascade/README.md) 标题上移列表落下 | Plans or steps. | Use |
| [keypad-amount](../effects/keypad-amount/README.md) 键盘输金额 | Entering a value. | Use |
| [diagonal-wipe](../effects/diagonal-wipe/README.md) 斜切换色 | Fast scene changes on a beat. | Use |
| [iris-dot](../effects/iris-dot/README.md) 圆点扩满屏 | — | Not recommended |
| [slice-glitch](../effects/slice-glitch/README.md) 横切错位 | A beat accent on one word (errors, before/after). | Use |
| [push-slide](../effects/push-slide/README.md) 横推换场 | Plain scene changes. | Use |
| [mini-promo-arc](../effects/mini-promo-arc/README.md) 迷你宣传片 | Planning a 8–10 s cut-down. | Reference structure |
| [pill-word-swap](../effects/pill-word-swap/README.md) 胶囊换词 | Use cases in one slot ("for support / tutoring / sales"). | Use |
| [panel-row-stagger](../effects/panel-row-stagger/README.md) 一排面板错落进出 | Refreshing a set of options. | Use |
| [pixel-crossfade](../effects/pixel-crossfade/README.md) 像素换场 | — | Not recommended |
| [wave-wipe](../effects/wave-wipe/README.md) 波浪边擦除 | A softer scene change. | Use |
| [logo-punch-collage](../effects/logo-punch-collage/README.md) 标志切拼贴 | End card beats. | Use |
| [pan-scenes](../effects/pan-scenes/README.md) 横摇换场景 | Walking through stages or rooms. | Use |
| [phone-tilt-up](../effects/phone-tilt-up/README.md) 手机立起 | Introducing a mobile screen. | Use |
| [page-rise-over](../effects/page-rise-over/README.md) 页面升过场景 | Landing page reveals. | Use |
| [frame-grow-cycle](../effects/frame-grow-cycle/README.md) 网格中格放大轮换 | Rapid montage of scenarios. | Use |
| [torn-wipe](../effects/torn-wipe/README.md) 撕纸擦除 | A tactile scene change. | Use |
| [bar-stream-rebuild](../effects/bar-stream-rebuild/README.md) 条带流重建 | "Regenerating" a document. | Use |
| [card-flip](../effects/card-flip/README.md) 卡片翻面 | Front/back: brand and detail. | Use |
| [click-to-cards](../effects/click-to-cards/README.md) 点击进卡片 | Choosing from options. | Use |
| [screen-carousel](../effects/screen-carousel/README.md) 手机屏轮播 | A three-step mobile flow. | Use |
| [set-swap-label](../effects/set-swap-label/README.md) 卡组换组加标签 | Categories of use cases. | Use |
| [blur-swap](../effects/blur-swap/README.md) 重模糊换场 | Mood changes. | Use |

## Illustration and characters

| Effect | Suits | Status |
|---|---|---|
| [stroke-from-dot](../effects/stroke-from-dot/README.md) 落点拉出笔画 | A hand-drawn or "made by people" moment; signing off a line. | Use |
| [shape-morph-cycle](../effects/shape-morph-cycle/README.md) 形状轮换变形 | One container that changes role (agent, tool, result). | Use |
| [dot-grid-wave](../effects/dot-grid-wave/README.md) 点阵波纹点亮 | A volume or coverage claim drawn as a grid. | Use |
| [shapes-float](../effects/shapes-float/README.md) 三个形状漂浮 | A calm pause behind a caption. | Use |
| [word-to-image](../effects/word-to-image/README.md) 词里的图展开 | A line whose key word is an image: the image opens out of the sentence. | Use |
| [spots-gather](../effects/spots-gather/README.md) 斑点散开再聚拢 | Many inputs becoming one collection (notes, calls, messages). | Use |
| [icon-orbit](../effects/icon-orbit/README.md) 图标环绕标题 | "One place for every X": a short line surrounded by what it covers. | Captions only |
| [light-path](../effects/light-path/README.md) 光轨上的节点 | A request travelling through a system with a status label. | Use |
| [object-to-halftone](../effects/object-to-halftone/README.md) 物体变网点 | Turning an object into data; "we read your content". | Use |
| [avatar-blink](../effects/avatar-blink/README.md) 头像眨眼 | Giving an agent a moment of life on a hold. | Use |
| [logo-bar-spin](../effects/logo-bar-spin/README.md) 标志收成竖条 | A logo sting between beats. | Use |
| [ray-ring-title](../effects/ray-ring-title/README.md) 放射环里打字 | A naming moment ("Pick a home for…"). | Captions only |
| [icon-marquee](../effects/icon-marquee/README.md) 图标双行滚动 | Breadth: many tools or integrations. | Use |
| [tile-field-shift](../effects/tile-field-shift/README.md) 图标场变形 | One set of items seen as a grid, a chart and a flow. | Use |
| [ring-to-device](../effects/ring-to-device/README.md) 圆环换成设备 | Moving from a brand mark to the hardware or device it runs on. | Use |
| [cards-fly-caption](../effects/cards-fly-caption/README.md) 卡片穿过标题 | A short punchy caption with energy behind it. | Captions only |
| [blob-note](../effects/blob-note/README.md) 团块加笔记 | A sketchy, early-idea moment with a typed note. | Use |
| [logo-dots-assemble](../effects/logo-dots-assemble/README.md) 三点合成标志 | Logo sting: parts coming together. | Use |
| [card-fan](../effects/card-fan/README.md) 卡片扇开收拢 | Options or plans as a hand of cards. | Use |
| [dots-to-ring](../effects/dots-to-ring/README.md) 三点变圆环 | Loading becoming ready. | Use |
| [card-ring-band](../effects/card-ring-band/README.md) 卡片环压成带 | A collection that wraps around the brand. | Use |
| [lens-pass](../effects/lens-pass/README.md) 放大镜扫过 | "See it all": focusing on details in a cluster. | Use |
| [cluster-to-one](../effects/cluster-to-one/README.md) 一群收成一个 | "All your tools together" → one product. | Use |
| [rays-flip](../effects/rays-flip/README.md) 光芒里翻转 | — | Not recommended |
| [scatter-to-lockup](../effects/scatter-to-lockup/README.md) 散卡片到标志卡 | An opening with lots of material, ending on the brand. | Captions only |
| [stage-panel](../effects/stage-panel/README.md) 舞台上的面板 | Presenting one app screen as the hero. | Use |
| [stage-caption](../effects/stage-caption/README.md) 舞台标题 | A mood line between scenes. | Use |
| [orbs-drift](../effects/orbs-drift/README.md) 圆球漂移 | A quiet background layer for a title. | Use |
| [coin-reveal-title](../effects/coin-reveal-title/README.md) 圆盘扫出标题 | A headline revealed by a passing object. | Use |
| [slab-slide-caption](../effects/slab-slide-caption/README.md) 板块滑入换标题 | A caption paired with layered material. | Captions only |
| [phone-pop-props](../effects/phone-pop-props/README.md) 手机换成道具 | Moving from a screen to what it represents. | Use |
| [phrase-to-brand](../effects/phrase-to-brand/README.md) 短句收成品牌 | "Say hello to Agora": a phrase that resolves on the brand. | Captions only |
| [card-stack-words](../effects/card-stack-words/README.md) 卡片叠出加词 | A series or many moments of the same thing. | Use |
| [avatar-tools-zoom](../effects/avatar-tools-zoom/README.md) 头像周围工具推近 | An agent and the tools it uses; drilling into one. | Use |
| [card-to-grid](../effects/card-to-grid/README.md) 单卡拉远成网格 | One item, then the whole catalog. | Use |
| [page-grid-focus](../effects/page-grid-focus/README.md) 页面网格取一页 | Picking one page or document from many. | Use |
| [list-restack](../effects/list-restack/README.md) 列表收起再叠开 | A library list folding to one item and fanning out. | Use |
| [strip-to-timeline](../effects/strip-to-timeline/README.md) 色条收成时间线 | Steps of a process becoming a timeline. | Use |
| [props-to-hero](../effects/props-to-hero/README.md) 道具到主角 | From many items to the one that matters. | Use |
| [phone-scan-qr](../effects/phone-scan-qr/README.md) 手机扫码 | Scan to try, order or join. | Use |
| [phone-in-scene](../effects/phone-in-scene/README.md) 场景里推进手机 | From a real-life moment into the app. | Use |
| [scene-swap-poster](../effects/scene-swap-poster/README.md) 两个场景硬切 | Two settings for the same product. | Use |
| [shapes-rhythm](../effects/shapes-rhythm/README.md) 七个形状打节拍 | Variety with consistency: many agents, one platform. | Use |
| [word-avatar-word](../effects/word-avatar-word/README.md) 词加头像加词 | A two-word line with the agent in the middle. | Captions only |
| [avatar-to-qr](../effects/avatar-to-qr/README.md) 头像变码再散开 | An agent becoming a scannable entry point. | Use |
| [street-signs](../effects/street-signs/README.md) 街道招牌依次亮 | Many small businesses using one product. | Use |
| [avatar-wordmark](../effects/avatar-wordmark/README.md) 头像加标志锁定 | End card with an agent character. | Use |
| [avatar-phone-reveal](../effects/avatar-phone-reveal/README.md) 头像让出手机 | Introducing an agent, then its app. | Use |
| [collage-build](../effects/collage-build/README.md) 拼贴逐块搭起 | A crafted, editorial opening. | Use |
| [poster-variants](../effects/poster-variants/README.md) 海报版式轮换 | Showing range: one message, many layouts. | Use |
| [billboard-pass](../effects/billboard-pass/README.md) 广告牌前骑车经过 | A real-world placement with life in front of it. | Use |
| [arm-shoot](../effects/arm-shoot/README.md) 手臂投篮 | A playful "nailed it" beat. | Use |
| [card-expand-type](../effects/card-expand-type/README.md) 卡片展开打字 | Going from a card to a full statement. | Captions only |
| [thread-options](../effects/thread-options/README.md) 对话到选项 | From conversation to choices. | Use |
| [scattered-notes](../effects/scattered-notes/README.md) 散落笔记 | Many small inputs accumulating. | Use |
| [avatar-to-wordmark](../effects/avatar-to-wordmark/README.md) 头像到标志 | End card: agent character resolving to the brand. | Use |

## MG look

| Effect | Suits | Status |
|---|---|---|
| [mg-pixel-swap](../effects/mg-pixel-swap/README.md) 像素标题换场 | A run of use cases, each with real photos or screenshots. | Use |
| [mg-dots-to-wave](../effects/mg-dots-to-wave/README.md) 点阵聚成声波 | The moment a voice appears. | Use |
| [mg-bracket-to-window](../effects/mg-bracket-to-window/README.md) 声波变终端窗口 | Voice → terminal → code. | Use |
| [mg-type-highlight](../effects/mg-type-highlight/README.md) 高亮块打字 | A tagline with one key word, written as code. | Use |
| [mg-code-trace](../effects/mg-code-trace/README.md) 命令行牵出代码 | One command to a running agent. | Use |
| [mg-city-roller](../effects/mg-city-roller/README.md) 城市滚轮 | Global reach; a list ending on a wink. | Use |
| [mg-text-to-globe](../effects/mg-text-to-globe/README.md) 文字碎成地球 | From a place to the whole world. | Use |
| [mg-wave-to-logo](../effects/mg-wave-to-logo/README.md) 声波聚成标志 | End card. | Use |

