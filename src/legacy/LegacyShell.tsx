const legacyWindow = window as unknown as Record<string, unknown>;

function invokeLegacy(name: string, ...args: unknown[]) {
  return () => {
    const handler = legacyWindow[name];
    if (typeof handler === 'function') {
      (handler as (...handlerArgs: unknown[]) => void)(...args);
    }
  };
}

function CanvasSection({
  id,
  label,
  pillId,
  rowId,
}: {
  id: string;
  label: string;
  pillId: string;
  rowId: string;
}) {
  return (
    <section className="canvas-section" id={id}>
      <div className="section-head">
        <div className="section-label">{label}</div>
        <div className="section-meta">
          <span className="section-pill" id={pillId}></span>
        </div>
      </div>
      <div className="node-row" id={rowId}></div>
    </section>
  );
}

export function LegacyShell() {
  return (
    <>
      <section className="screen home-view show" id="homeView">
        <div className="home-scroll">
          <div className="hero">
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <span className="hero-tag">AdFrameLab Workspace</span>
            </div>
            <h1>
              Turn Product briefs into ad creatives,
              <br />
              <span className="accent">shot by shot</span>
            </h1>
            <div className="hero-copy">
              Generate concepts, scripts, and shot-by-shot ad creatives in one
              workflow. Keep characters consistent, edit each scene, and move
              faster from brief to export-ready assets.
            </div>
            <div className="hero-actions">
              <button
                className="btn btn-primary"
                onClick={invokeLegacy('startNewProject')}
              >
                ＋ Start New Project
              </button>
              <button
                className="btn btn-secondary"
                onClick={invokeLegacy('openRecentProject')}
              >
                打开最近项目 →
              </button>
            </div>
          </div>

          <div className="home-tabs">
            <button
              className="home-tab active"
              id="homeTab-projects"
              onClick={invokeLegacy('setHomeTab', 'projects')}
            >
              Projects
            </button>
            <button
              className="home-tab"
              id="homeTab-assets"
              onClick={invokeLegacy('setHomeTab', 'assets')}
            >
              Asset Center
            </button>
          </div>

          <div className="home-content show" id="homeContentProjects">
            <div className="project-grid" id="projectGrid"></div>
          </div>

          <div className="home-content" id="homeContentAssets">
            <div className="asset-layout">
              <aside className="asset-sidebar">
                <div className="asset-kicker">Asset Library</div>
                <div className="asset-title">浏览已沉淀资产</div>
                <div className="asset-primary">
                  <button
                    className="asset-tab active"
                    id="assetPrimary-image"
                    onClick={invokeLegacy('setAssetPrimary', 'image')}
                  >
                    图片
                  </button>
                  <button
                    className="asset-tab"
                    id="assetPrimary-video"
                    onClick={invokeLegacy('setAssetPrimary', 'video')}
                  >
                    视频
                  </button>
                </div>
                <div className="asset-secondary" id="assetSecondaryList"></div>
              </aside>
              <div className="asset-grid" id="assetGrid"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="screen workspace" id="workspaceView">
        <div className="topbar">
          <div className="logo">
            <b>AD</b> STUDIO
          </div>
          <button className="home-link" onClick={invokeLegacy('goHome')}>
            ← 首页
          </button>
          <div className="project-wrap">
            <div className="project-label">Current Project</div>
            <div className="project-current" id="projName">
              新项目
            </div>
          </div>
          <div className="status-chip" id="topStatus">
            Insight
          </div>
          <div className="topbar-spacer"></div>
          <div className="avatar">Y</div>
        </div>

        <div className="workspace-shell">
          <aside className="left">
            <div className="left-scroll">
              <div className="left-kicker">
                <div className="lk-tag">Narrative Ad Studio</div>
                <div className="lk-title">
                  把剧情广告生产流程做成真正可演示的工作台
                </div>
              </div>

              <div className="wf-step">
                <button
                  className="wf-head on"
                  id="wh0"
                  onClick={invokeLegacy('handleStepFocus', 0, 'insight')}
                >
                  <span className="wf-dot cur" id="wd0">
                    ✦
                  </span>
                  <span className="wf-label cur" id="wl0">
                    产品洞察
                  </span>
                  <span className="wf-meta">Step 1</span>
                </button>
                <div className="wf-body open" id="wb0">
                  <div className="fd">
                    <label>产品链接</label>
                    <div className="inline-action">
                      <input
                        id="insightProductUrl"
                        placeholder="https://shop.example.com/product"
                      />
                      <button
                        className="btn btn-parse"
                        onClick={invokeLegacy('handleInsightParse')}
                      >
                        <span className="btn-icon">⌁</span>
                        解析
                      </button>
                    </div>
                  </div>
                  <div className="fd">
                    <label>剧情构思（选填）</label>
                    <textarea
                      id="insightConcept"
                      rows={3}
                      placeholder="写下你想走的广告故事方向"
                    ></textarea>
                  </div>
                  <div className="r2">
                    <div className="fd">
                      <label>语言</label>
                      <select id="insightLanguage" defaultValue="英语">
                        <option>英语</option>
                        <option>中文</option>
                        <option>巴西葡语</option>
                        <option>墨西哥西语</option>
                        <option>日语</option>
                      </select>
                    </div>
                    <div className="fd">
                      <label>尺寸</label>
                      <select id="insightSize" defaultValue="9:16">
                        <option>9:16</option>
                        <option>16:9</option>
                        <option>1:1</option>
                        <option>4:5</option>
                      </select>
                    </div>
                  </div>
                  <div className="btn-row" style={{ marginTop: 8 }}>
                    <button
                      className="btn btn-primary btn-full btn-cta-primary"
                      id="enterScriptBtn"
                      onClick={invokeLegacy('enterScriptGeneration')}
                    >
                      进入剧本生成
                    </button>
                  </div>
                </div>
              </div>
              <div className="wf-line"></div>

              <div className="wf-step">
                <button
                  className="wf-head"
                  id="wh1"
                  onClick={invokeLegacy('handleStepFocus', 1, 'script')}
                >
                  <span className="wf-dot fut" id="wd1">
                    ⎈
                  </span>
                  <span className="wf-label fut" id="wl1">
                    剧本生成
                  </span>
                  <span className="wf-meta">Step 2</span>
                </button>
                <div className="wf-body" id="wb1">
                  <div className="body-note" id="directionNote"></div>
                  <div className="preview-list" id="directionList"></div>
                  <button
                    className="btn btn-muted btn-full"
                    style={{ marginTop: 8 }}
                    onClick={invokeLegacy('loadMoreDirections')}
                  >
                    加载更多方向
                  </button>
                  <button
                    className="btn btn-primary btn-full"
                    style={{ marginTop: 8 }}
                    onClick={invokeLegacy('confirmDirectionAndAdvance')}
                  >
                    进入角色生成
                  </button>
                </div>
              </div>
              <div className="wf-line"></div>

              <div className="wf-step">
                <button
                  className="wf-head"
                  id="wh2"
                  onClick={invokeLegacy('handleStepFocus', 2, 'character')}
                >
                  <span className="wf-dot fut" id="wd2">
                    👤
                  </span>
                  <span className="wf-label fut" id="wl2">
                    角色生成
                  </span>
                  <span className="wf-meta">Step 3</span>
                </button>
                <div className="wf-body" id="wb2">
                  <div className="body-note">确认主角与配角的视觉设定。</div>
                  <div className="preview-list" id="stepRoleList"></div>
                  <button
                    className="btn btn-primary btn-full"
                    id="stepRoleBatchBtn"
                    style={{ marginTop: 8 }}
                    onClick={invokeLegacy('batchGenerate', ['角色'])}
                  >
                    批量生成全部未完成
                  </button>
                  <button
                    className="btn btn-success btn-full"
                    style={{ marginTop: 6 }}
                    onClick={invokeLegacy('advanceToScene')}
                  >
                    进入场景生成
                  </button>
                </div>
              </div>
              <div className="wf-line"></div>

              <div className="wf-step">
                <button
                  className="wf-head"
                  id="wh3"
                  onClick={invokeLegacy('handleStepFocus', 3, 'scene')}
                >
                  <span className="wf-dot fut" id="wd3">
                    🌆
                  </span>
                  <span className="wf-label fut" id="wl3">
                    场景生成
                  </span>
                  <span className="wf-meta">Step 4</span>
                </button>
                <div className="wf-body" id="wb3">
                  <div className="body-note">确认空间氛围与场景设定。</div>
                  <div className="preview-list" id="stepSceneList"></div>
                  <button
                    className="btn btn-primary btn-full"
                    id="stepSceneBatchBtn"
                    style={{ marginTop: 8 }}
                    onClick={invokeLegacy('batchGenerate', ['场景'])}
                  >
                    批量生成全部未完成
                  </button>
                  <button
                    className="btn btn-success btn-full"
                    style={{ marginTop: 6 }}
                    onClick={invokeLegacy('advanceToStoryboard')}
                  >
                    进入分镜图生成
                  </button>
                </div>
              </div>
              <div className="wf-line"></div>

              <div className="wf-step">
                <button
                  className="wf-head"
                  id="wh4"
                  onClick={invokeLegacy('handleStepFocus', 4, 'storyboard')}
                >
                  <span className="wf-dot fut" id="wd4">
                    🖼
                  </span>
                  <span className="wf-label fut" id="wl4">
                    分镜图生成
                  </span>
                  <span className="wf-meta">Step 5</span>
                </button>
                <div className="wf-body" id="wb4">
                  <div className="body-note">生成关键镜头的分镜画面。</div>
                  <div className="preview-list" id="stepBoardList"></div>
                  <button
                    className="btn btn-primary btn-full"
                    id="stepBoardBatchBtn"
                    style={{ marginTop: 8 }}
                    onClick={invokeLegacy('batchGenerate', ['分镜图'])}
                  >
                    批量生成全部未完成
                  </button>
                  <button
                    className="btn btn-success btn-full"
                    style={{ marginTop: 6 }}
                    onClick={invokeLegacy('advanceToVideo')}
                  >
                    进入视频生成
                  </button>
                </div>
              </div>
              <div className="wf-line"></div>

              <div className="wf-step">
                <button
                  className="wf-head"
                  id="wh5"
                  onClick={invokeLegacy('handleStepFocus', 5, 'video')}
                >
                  <span className="wf-dot fut" id="wd5">
                    ▶
                  </span>
                  <span className="wf-label fut" id="wl5">
                    视频生成
                  </span>
                  <span className="wf-meta">Step 6</span>
                </button>
                <div className="wf-body" id="wb5">
                  <div className="body-note">生成可用于剪辑的分镜视频版本。</div>
                  <div className="preview-list" id="stepVideoList"></div>
                  <button
                    className="btn btn-primary btn-full"
                    id="stepVideoBatchBtn"
                    style={{ marginTop: 8 }}
                    onClick={invokeLegacy('batchGenerate', ['分镜视频'])}
                  >
                    批量生成全部未完成
                  </button>
                  <button
                    className="btn btn-success btn-full"
                    style={{ marginTop: 6 }}
                    onClick={invokeLegacy('advanceToEdit')}
                  >
                    进入剪辑
                  </button>
                </div>
              </div>
              <div className="wf-line"></div>

              <div className="wf-step">
                <button
                  className="wf-head"
                  id="wh6"
                  onClick={invokeLegacy('toggleStep', 6)}
                >
                  <span className="wf-dot fut" id="wd6">
                    ◈
                  </span>
                  <span className="wf-label fut" id="wl6">
                    剪辑合成
                  </span>
                  <span className="wf-meta">Step 7</span>
                </button>
                <div className="wf-body" id="wb6">
                  <div className="body-note" id="editEntryText">
                    当前已有 0 个视频版本可以作为剪辑输入。
                  </div>
                  <button
                    className="btn btn-success btn-full"
                    onClick={invokeLegacy('openEditorPage')}
                  >
                    打开剪辑工作台 →
                  </button>
                </div>
              </div>
            </div>
          </aside>

          <main className="right">
            <div className="canvas" id="canvas">
              <div className="canvas-inner">
                <div className="canvas-scale" id="canvasScale">
                  <svg className="links-layer" id="linksLayer"></svg>

                  <div className="c-empty" id="cEmpty">
                    <div className="ce-i">✦</div>
                    <div className="ce-t">填写产品洞察并解析，开始生成流程节点</div>
                    <div className="ce-s">
                      完成洞察后，右侧会逐步展开剧本、分镜、视频和自由节点画布。
                    </div>
                  </div>

                  <CanvasSection
                    id="cs-insight"
                    label="Insight · 产品洞察"
                    pillId="insightPill"
                    rowId="insightNodeList"
                  />
                  <CanvasSection
                    id="cs-script"
                    label="Script · 剧情脚本"
                    pillId="scriptPill"
                    rowId="scriptNodeList"
                  />
                  <CanvasSection
                    id="cs-character"
                    label="Image · 人物设定图"
                    pillId="characterPill"
                    rowId="characterNodeList"
                  />
                  <CanvasSection
                    id="cs-scene"
                    label="Image · 场景设定图"
                    pillId="scenePill"
                    rowId="sceneNodeList"
                  />
                  <CanvasSection
                    id="cs-storyboard"
                    label="Image · 分镜图"
                    pillId="storyboardPill"
                    rowId="storyboardNodeList"
                  />
                  <CanvasSection
                    id="cs-video"
                    label="Video · 分镜视频"
                    pillId="videoPill"
                    rowId="videoNodeList"
                  />
                  <CanvasSection
                    id="cs-custom"
                    label="Custom · 自定义功能节点"
                    pillId="customPill"
                    rowId="customNodeList"
                  />
                </div>
              </div>
            </div>

            <div className="czoom">
              <button onClick={invokeLegacy('adjustZoom', -0.08)}>−</button>
              <button
                className="czoom-value"
                id="zoomLabel"
                onClick={invokeLegacy('resetViewport')}
              >
                62%
              </button>
              <button onClick={invokeLegacy('adjustZoom', 0.08)}>＋</button>
            </div>

            <div className="add-menu" id="addMenu">
              <div className="add-menu-title" id="addMenuTitle">
                创建自定义功能节点
              </div>
              <button
                className="add-menu-item"
                onClick={invokeLegacy('addFreeNode', 'text')}
              >
                <span className="ami-icon">📝</span>
                添加文本节点
              </button>
              <button
                className="add-menu-item"
                onClick={invokeLegacy('addFreeNode', 'image')}
              >
                <span className="ami-icon">🖼</span>
                添加图片节点
              </button>
              <button
                className="add-menu-item"
                onClick={invokeLegacy('addFreeNode', 'video')}
              >
                <span className="ami-icon">🎬</span>
                添加视频节点
              </button>
              <button
                className="add-menu-item"
                onClick={invokeLegacy('addFreeNode', 'asset')}
              >
                <span className="ami-icon">⬆</span>
                添加资产节点
              </button>
            </div>

            <div className="node-editor" id="nodeEditor">
              <div className="ne-header">
                <div className="ne-title-wrap">
                  <span className="ne-type" id="neType"></span>
                  <span className="ne-title" id="neTitle"></span>
                </div>
                <button
                  className="ne-close"
                  onClick={invokeLegacy('closeNodeEditor')}
                >
                  ✕
                </button>
              </div>
              <div className="ne-body" id="neBody"></div>
            </div>

            <div className="reader-overlay" id="readerOverlay">
              <div className="reader-shell">
                <div className="reader-header">
                  <div>
                    <div className="reader-kicker">Immersive Script Reader</div>
                    <div className="reader-title" id="readerTitle"></div>
                  </div>
                  <button
                    className="btn btn-ghost"
                    onClick={invokeLegacy('closeReader')}
                  >
                    关闭阅读
                  </button>
                </div>
                <div className="reader-intro" id="readerIntro"></div>
                <div className="reader-scenes" id="readerScenes"></div>
              </div>
            </div>

            <div
              className="media-preview-overlay"
              id="mediaPreviewOverlay"
              onClick={invokeLegacy('closeMediaPreview')}
            >
              <div
                className="media-preview-shell"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="media-preview-header">
                  <div>
                    <div className="reader-kicker" id="mediaPreviewKicker">
                      Media Preview
                    </div>
                    <div className="media-preview-title" id="mediaPreviewTitle"></div>
                    <div className="media-preview-copy" id="mediaPreviewCopy"></div>
                  </div>
                  <button
                    className="btn btn-ghost"
                    onClick={invokeLegacy('closeMediaPreview')}
                  >
                    关闭预览
                  </button>
                </div>
                <div className="media-preview-stage" id="mediaPreviewStage"></div>
              </div>
            </div>

            <div className="edit-overlay" id="editPage">
              <div className="edit-shell">
                <div className="edit-mark">◈</div>
                <div className="edit-title">剪辑工作台</div>
                <div className="edit-copy" id="editSelectionSummary">
                  在这里汇总视频版本，进入剪辑、字幕和导出流程。
                </div>
                <div className="edit-selection-grid" id="editSelectionGrid"></div>
                <button
                  className="btn btn-ghost"
                  onClick={invokeLegacy('closeEditorPage')}
                >
                  ← 返回画布
                </button>
              </div>
            </div>

            <div className="asset-picker-overlay" id="editAssetPicker">
              <div className="asset-picker-shell" onClick={(event) => event.stopPropagation()}>
                <div className="asset-picker-header">
                  <div>
                    <div className="reader-kicker">Select Assets For Edit</div>
                    <div className="asset-picker-title">选择进入剪辑的素材</div>
                    <div className="asset-picker-copy" id="editAssetPickerSummary"></div>
                  </div>
                  <button
                    className="btn btn-ghost"
                    onClick={invokeLegacy('closeEditAssetPicker')}
                  >
                    关闭
                  </button>
                </div>

                <div className="asset-picker-tabs">
                  <button
                    className="asset-picker-tab active"
                    id="editAssetTabVideo"
                    onClick={invokeLegacy('setEditAssetPickerTab', 'video')}
                  >
                    视频
                  </button>
                  <button
                    className="asset-picker-tab"
                    id="editAssetTabImage"
                    onClick={invokeLegacy('setEditAssetPickerTab', 'image')}
                  >
                    图片
                  </button>
                </div>

                <div className="asset-picker-grid" id="editAssetPickerGrid"></div>

                <div className="asset-picker-actions">
                  <button
                    className="btn btn-secondary"
                    onClick={invokeLegacy('closeEditAssetPicker')}
                  >
                    取消
                  </button>
                  <button
                    className="btn btn-primary"
                    id="editAssetPickerConfirm"
                    onClick={invokeLegacy('confirmEditAssetPicker')}
                  >
                    确认进入剪辑
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </section>

      <div className="toast" id="toast"></div>
    </>
  );
}
