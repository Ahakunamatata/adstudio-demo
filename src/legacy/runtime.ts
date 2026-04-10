// @ts-nocheck

export function mountLegacyAdStudio() {
  if (window.__AD_STUDIO_RUNTIME_READY__) return;
  window.__AD_STUDIO_RUNTIME_READY__ = true;

const STEP_ICONS = ['✦','⎈','👤','🌆','🖼','▶','◈'];
const STEP_STATUS = ['Insight','Script','Characters','Scenes','Storyboard','Video','Editing'];
const STEP_SECTION_KEYS = {
  0:['insight'],
  1:['insight','script','custom'],
  2:['insight','script','character','custom'],
  3:['insight','script','character','scene','custom'],
  4:['insight','script','character','scene','storyboard','custom'],
  5:['insight','script','character','scene','storyboard','video','custom'],
  6:['insight','script','character','scene','storyboard','video','custom']
};

const KIND_META = {
  text:{label:'文本节点', icon:'📝', className:'kind-text', editorClass:'kind-text', cost:1},
  image:{label:'图片节点', icon:'🖼', className:'kind-image', editorClass:'kind-image', cost:3},
  video:{label:'视频节点', icon:'🎬', className:'kind-video', editorClass:'kind-video', cost:6},
  asset:{label:'资产节点', icon:'⬆', className:'kind-asset', editorClass:'kind-asset', cost:0}
};

const TAG_CLASS = {
  '洞察':'tag-insight',
  '剧情':'tag-script',
  '角色':'tag-character',
  '场景':'tag-scene',
  '分镜图':'tag-storyboard',
  '分镜视频':'tag-video',
  '自由':'tag-custom',
  '资产':'tag-custom'
};

const MODEL_OPTIONS = {
  text:['GVLM 3.1','GPT-4.1 Mini','Claude Sonnet'],
  image:['Nano Banana 2','Flux 1.1 Pro','Midjourney v7'],
  video:['Wan 2.7','Kling 2.1','Runway Gen-4'],
  asset:['图片资产','视频资产']
};

const SIZE_OPTIONS = ['9:16','16:9','1:1','4:5'];
const DURATION_OPTIONS = ['3s','5s','8s'];
const VIDEO_MODE_OPTIONS = ['text-to-video','image-to-video'];

const ASSET_LIBRARY = {
  image:{
    role:[
      {name:'Sarah', badge:'角色', copy:'适合双人互动、带情绪转场的口播镜头。', foot:'最近用于 Summer Campaign 2026'},
      {name:'Coach Mike', badge:'角色', copy:'适合教练、陪伴式建议和前后反差结构。', foot:'最近用于 Trainer Refresh'}
    ],
    scene:[
      {name:'Urban Loft', badge:'场景', copy:'高层城市公寓，适合产品痛点前置和夜晚情绪铺垫。', foot:'最近用于 Evening Recovery'},
      {name:'Training Room', badge:'场景', copy:'训练空间，适合动作镜头和近景产品交互。', foot:'最近用于 Fitness Sprint'}
    ],
    storyboard:[
      {name:'Shot Pack A', badge:'分镜图', copy:'包含开场问题、产品展示和转机收尾三个关键画面。', foot:'最近用于 Daily Relief'},
      {name:'Shot Pack B', badge:'分镜图', copy:'偏强节奏转化广告，适合 15 秒竖版投放。', foot:'最近用于 Trainer Refresh'}
    ]
  },
  video:{
    shot:[
      {name:'Sequence Cut 01', badge:'分镜视频', copy:'双镜头对切，适合痛点到方案的强过渡。', foot:'最近用于 SleepGlow Launch'},
      {name:'Sequence Cut 02', badge:'分镜视频', copy:'中景到特写推进，适合人物动作带出产品。', foot:'最近用于 Summer Campaign 2026'}
    ]
  }
};

const PRESET_LIBRARY = [
  {
    id:'summer-campaign',
    name:'Summer Campaign 2026',
    badge:'进行中',
    desc:'围绕睡眠改善产品做剧情广告，正在推进到视频阶段。',
    updatedAt:'最近打开于今天 10:45',
    visualTitle:'Sarah',
    visualSub:'Lead actor',
    insight:{
      productUrl:'https://shop.example.com/sleepglow',
      concept:'通过一个晚上辗转反侧的用户，过渡到产品提供的安心睡眠方案。',
      language:'英语',
      size:'9:16',
      productName:'SleepGlow',
      painPoint:'工作压力大、入睡慢、第二天状态不稳定。',
      solution:'通过声音引导、呼吸节奏和睡前程序帮助用户快速进入睡眠。'
    },
    directionIndex:0,
    step:5
  },
  {
    id:'trainer-refresh',
    name:'Trainer Refresh',
    badge:'脚本待确认',
    desc:'一个健身恢复工具的剧情方向筛选项目，已经完成产品洞察。',
    updatedAt:'最近打开于昨天 18:20',
    visualTitle:'Coach Mike',
    visualSub:'Support role',
    insight:{
      productUrl:'https://shop.example.com/recoverfit',
      concept:'从训练后疲劳恢复切入，让角色在同伴鼓励下尝试产品。',
      language:'英语',
      size:'16:9',
      productName:'RecoverFit',
      painPoint:'训练后恢复慢、身体紧绷、第二天状态下滑。',
      solution:'通过分阶段拉伸指导和恢复计划，让用户更快回到稳定状态。'
    },
    directionIndex:1,
    step:1
  },
  {
    id:'daily-relief',
    name:'Daily Relief',
    badge:'分镜迭代中',
    desc:'减压产品的温情广告版本，已经进入人物与场景拆分阶段。',
    updatedAt:'最近打开于昨天 09:14',
    visualTitle:'Mila',
    visualSub:'Main actor',
    insight:{
      productUrl:'https://shop.example.com/calmloop',
      concept:'聚焦下班后被情绪耗尽的用户，用真实日常把产品方案讲清楚。',
      language:'中文',
      size:'4:5',
      productName:'CalmLoop',
      painPoint:'下班后脑内停不下来，难以快速恢复情绪稳定。',
      solution:'通过短时声音陪伴和呼吸练习，帮助用户迅速从紧绷状态回落。'
    },
    directionIndex:2,
    step:4
  }
];

function clone(value){
  return JSON.parse(JSON.stringify(value));
}

function escapeHtml(value){
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function ellipsis(value, length = 88){
  const text = String(value || '');
  return text.length > length ? `${text.slice(0, length)}...` : text;
}

function dataUriSvg(title, subtitle, accentA, accentB){
  const safeTitle = escapeHtml(title);
  const safeSubtitle = escapeHtml(subtitle);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${accentA}"/>
          <stop offset="100%" stop-color="${accentB}"/>
        </linearGradient>
      </defs>
      <rect width="480" height="320" rx="28" fill="#121827"/>
      <circle cx="110" cy="110" r="92" fill="${accentA}" opacity=".24"/>
      <circle cx="356" cy="96" r="114" fill="${accentB}" opacity=".16"/>
      <circle cx="330" cy="242" r="80" fill="#ffffff" opacity=".05"/>
      <rect x="28" y="30" width="150" height="34" rx="17" fill="#ffffff" opacity=".09"/>
      <text x="42" y="54" fill="#ffffff" font-size="22" font-weight="700" font-family="Arial, sans-serif">${safeTitle}</text>
      <text x="42" y="280" fill="#dfe5ef" font-size="16" font-family="Arial, sans-serif">${safeSubtitle}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function makeVersionThumb(node, versionNumber){
  const accentA = node.kind === 'image' ? '#f1c56a' : node.kind === 'video' ? '#79e9b0' : node.kind === 'asset' ? '#f09ea2' : '#84b9ff';
  const accentB = node.kind === 'image' ? '#c98938' : node.kind === 'video' ? '#3fc792' : node.kind === 'asset' ? '#d76d84' : '#5b83ea';
  return dataUriSvg(node.label, `v${versionNumber} · ${node.processTag || KIND_META[node.kind].label}`, accentA, accentB);
}

function createBaseNode(config){
  return {
    id:config.id,
    kind:config.kind,
    flowRole:config.flowRole || 'workflow',
    processTag:config.processTag || '自由',
    section:config.section || 'custom',
    label:config.label,
    subtitle:config.subtitle || '',
    prompt:config.prompt || '',
    model:config.model || '',
    size:config.size || '9:16',
    duration:config.duration || '',
    videoMode:config.videoMode || 'text-to-video',
    assetType:config.assetType || '',
    content:clone(config.content || {}),
    versions:clone(config.versions || []),
    primaryVersion:config.primaryVersion || 0,
    revision:config.revision || (config.versions && config.versions.length ? config.versions.length : 1),
    status:config.status || (config.versions && config.versions.length ? 'done' : 'idle'),
    inputVersionMap:clone(config.inputVersionMap || {}),
    x:config.x || 0,
    y:config.y || 0
  };
}

function createEdge(source, target, sourceHandle, targetHandle, reason = ''){
  return {
    id:`edge-${source}-${sourceHandle}-${target}-${targetHandle}`,
    source,
    target,
    sourceHandle,
    targetHandle,
    validity:'valid',
    reason
  };
}

function buildDirectionOptions(productName){
  const name = productName || '该产品';
  return [
    {
      label:'方向 A',
      title:'先痛点，后转机',
      subtitle:'真实生活切口，适合讲清价值点',
      summary:`围绕 ${name} 的核心问题，先让用户进入真实痛点，再用一个明确的解决时刻完成转场。`,
      stats:{boards:3, roles:2, scenes:2, duration:'30s'},
      intro:`脚本会先让观众感受到问题，再用 ${name} 的方案自然接入，适合新产品首次讲述。`,
      scenes:[
        {title:'SCENE 1 — 被问题打断', desc:'主角在真实生活场景里被当前问题打断，状态明显下滑。', meta:'情绪压迫 / 开门见山 / 痛点前置'},
        {title:'SCENE 2 — 看到方案', desc:'另一位角色或界面提醒出现，主角第一次明确看到解决路径。', meta:'关系推动 / 解决方案出现 / 画面变亮'},
        {title:'SCENE 3 — 状态转正', desc:`主角完成体验，镜头落在 ${name} 带来的结果和心态变化上。`, meta:'结果展示 / 情绪释放 / 品牌收尾'}
      ],
      characters:[
        {label:'Sarah', subtitle:'Lead actor · 情绪变化明显', prompt:'Confident but tired young adult, expressive face, lifestyle ad protagonist.'},
        {label:'Coach Mike', subtitle:'Support role · 推动转机', prompt:'Warm coach/helper role, stable demeanor, gives clear suggestion.'}
      ],
      scenesPack:[
        {label:'Urban Loft', subtitle:'夜晚客厅 · 低饱和', prompt:'Modern city apartment, late evening, quiet but slightly tense.'},
        {label:'Morning Studio', subtitle:'训练角落 · 透进自然光', prompt:'Compact studio corner with morning daylight and recovery vibe.'}
      ],
      boards:[
        {label:'分镜 1 · 问题打断', subtitle:'Sarah · Urban Loft', prompt:`Wide-to-medium shot showing how ${name} solves a concrete user interruption.`, roleRefs:[0], sceneRefs:[0]},
        {label:'分镜 2 · 方案出现', subtitle:'Sarah · Coach Mike · Morning Studio', prompt:`Mid shot, helper role introduces ${name} with calm confidence.`, roleRefs:[0,1], sceneRefs:[1]},
        {label:'分镜 3 · 结果确认', subtitle:'Sarah · Morning Studio', prompt:`Close-up emotional payoff after using ${name}, subtle brand system visible.`, roleRefs:[0], sceneRefs:[1]}
      ],
      videos:[
        {label:'镜头 1 · 5s', subtitle:'文生视频', prompt:`Open on the user's frustration before ${name} appears, cinematic push in.`, duration:'5s', videoMode:'text-to-video', boardRefs:[0]},
        {label:'镜头 2 · 5s', subtitle:'图生视频', prompt:`Use storyboard as reference and animate the emotional payoff for ${name}.`, duration:'5s', videoMode:'image-to-video', boardRefs:[2]}
      ]
    },
    {
      label:'方向 B',
      title:'更快节奏的效率版',
      subtitle:'镜头碎、推进快，适合短秒数转化',
      summary:`突出 ${name} 的效率优势，把“原本很麻烦”变成“立刻解决”，适合 15 秒投放。`,
      stats:{boards:4, roles:2, scenes:2, duration:'15s'},
      intro:`这一版会把镜头节奏压得更快，让 ${name} 作为解决效率问题的关键动作进入。`,
      scenes:[
        {title:'SCENE 1 — 时间不够', desc:'主角被倒计时压迫，动作更快、镜头更碎。', meta:'快切 / 紧张 / 限时感'},
        {title:'SCENE 2 — 一步解决', desc:`${name} 出现后，流程极简，镜头迅速验证结果。`, meta:'效率感 / UI 驱动 / 快速验证'},
        {title:'SCENE 3 — 轻松收尾', desc:'主角状态明显回稳，品牌收尾只停一秒。', meta:'松弛 / 高效 / 短收尾'}
      ],
      characters:[
        {label:'Mila', subtitle:'Main actor · 节奏更急', prompt:'Fast-moving protagonist, sharp expressions, conversion ad energy.'},
        {label:'Jay', subtitle:'Side role · 一句话点醒', prompt:'Street-smart helper, light smile, quick reaction.'}
      ],
      scenesPack:[
        {label:'Transit Gate', subtitle:'通勤入口 · 时间压力', prompt:'Transit gate with directional movement and urgency.'},
        {label:'Phone Close-up', subtitle:'UI 特写场', prompt:'Stylized close-up environment built for product interface.'}
      ],
      boards:[
        {label:'分镜 1 · 快速建立问题', subtitle:'Mila · Transit Gate', prompt:`Fast handheld setup showing the urgency that ${name} will solve.`, roleRefs:[0], sceneRefs:[0]},
        {label:'分镜 2 · 看到提示', subtitle:'Mila · Jay', prompt:'Quick over-the-shoulder reveal, suggestion lands in one beat.', roleRefs:[0,1], sceneRefs:[0]},
        {label:'分镜 3 · 产品介入', subtitle:'Mila · Phone Close-up', prompt:`Clean close-up of the key action that makes ${name} feel instant.`, roleRefs:[0], sceneRefs:[1]},
        {label:'分镜 4 · 结果闭环', subtitle:'Mila · Transit Gate', prompt:'Final relief shot, one-line payoff and brand mnemonic.', roleRefs:[0], sceneRefs:[0]}
      ],
      videos:[
        {label:'镜头 1 · 3s', subtitle:'文生视频', prompt:'Quick opening beat showing transit stress and urgency.', duration:'3s', videoMode:'text-to-video', boardRefs:[0]},
        {label:'镜头 2 · 4s', subtitle:'图生视频', prompt:'Animate the product interaction using storyboard reference.', duration:'4s', videoMode:'image-to-video', boardRefs:[2]},
        {label:'镜头 3 · 3s', subtitle:'文生视频', prompt:'Short end-card payoff with immediate relief.', duration:'3s', videoMode:'text-to-video', boardRefs:[3]}
      ]
    },
    {
      label:'方向 C',
      title:'温情陪伴版',
      subtitle:'更生活化，更适合关系和情绪表达',
      summary:`把 ${name} 放进一个更柔和的日常场景里，强调“被理解”和“被照顾”的感受。`,
      stats:{boards:3, roles:3, scenes:2, duration:'30s'},
      intro:`这一版更强调陪伴关系，会让 ${name} 看起来不是工具，而是一个把状态拉回来的方案。`,
      scenes:[
        {title:'SCENE 1 — 日常消耗', desc:'主角在熟悉空间里被情绪或状态拖住，画面更静。', meta:'低刺激 / 真实 / 温情前置'},
        {title:'SCENE 2 — 方案被理解', desc:`不是直接卖点，而是通过体验让 ${name} 显得贴近用户。`, meta:'理解感 / 亲密 / 温和转机'},
        {title:'SCENE 3 — 被照顾的结果', desc:'落在陪伴感和生活节奏恢复，而不是纯功能展示。', meta:'余温 / 关系 / 轻收尾'}
      ],
      characters:[
        {label:'Nina', subtitle:'Main actor · 细节表演', prompt:'Relatable protagonist, soft expression changes, intimate camera presence.'},
        {label:'Luca', subtitle:'Partner role · 陪伴感', prompt:'Warm supportive role, gentle movement and eye contact.'},
        {label:'Store Clerk', subtitle:'背景辅助', prompt:'Friendly secondary background role, lightweight presence.'}
      ],
      scenesPack:[
        {label:'Quiet Kitchen', subtitle:'下班后厨房', prompt:'Quiet kitchen, warm household lighting, intimate details.'},
        {label:'Neighborhood Store', subtitle:'街角小店', prompt:'Neighborhood store with natural daylight and familiar textures.'}
      ],
      boards:[
        {label:'分镜 1 · 日常耗尽', subtitle:'Nina · Quiet Kitchen', prompt:`Gentle opening shot that captures the emotional drain before ${name}.`, roleRefs:[0], sceneRefs:[0]},
        {label:'分镜 2 · 陪伴式引导', subtitle:'Nina · Luca', prompt:`Partner gently introduces ${name} inside a familiar daily routine.`, roleRefs:[0,1], sceneRefs:[0]},
        {label:'分镜 3 · 生活恢复', subtitle:'Nina · Neighborhood Store', prompt:`Warm payoff shot after ${name} helps the user settle back into rhythm.`, roleRefs:[0,2], sceneRefs:[1]}
      ],
      videos:[
        {label:'镜头 1 · 4s', subtitle:'图生视频', prompt:'Animate the quiet opening from storyboard reference.', duration:'4s', videoMode:'image-to-video', boardRefs:[0]},
        {label:'镜头 2 · 5s', subtitle:'文生视频', prompt:'Create a soft emotional payoff with natural movement.', duration:'5s', videoMode:'text-to-video', boardRefs:[2]}
      ]
    }
  ];
}

const DIRECTION_LABELS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const DIRECTION_VARIANT_SETS = [
  ['故事拆解版','卖点放大型','关系推进版'],
  ['结果先行版','节奏强化版','情绪钩子版'],
  ['强转化版','场景沉浸版','角色驱动版'],
  ['问题升级版','产品演示版','收尾记忆版']
];

function getDirectionLabel(index){
  return `方向 ${DIRECTION_LABELS[index] || index + 1}`;
}

function buildMoreDirectionOptions(productName, batchIndex){
  const base = buildDirectionOptions(productName);
  const variants = DIRECTION_VARIANT_SETS[(batchIndex - 1) % DIRECTION_VARIANT_SETS.length];
  return base.map((item, index) => {
    const directionIndex = batchIndex * 3 + index;
    const variantTitle = variants[index] || `扩展版 ${batchIndex}-${index + 1}`;
    return {
      ...clone(item),
      label:getDirectionLabel(directionIndex),
      title:`${variantTitle} · ${item.title}`,
      subtitle:`${item.subtitle} · 第 ${batchIndex + 1} 组`,
      summary:`${item.summary} 这一版更偏向“${variantTitle}”的讲法。`,
      intro:`${item.intro} 当前方向强化的是“${variantTitle}”的表达，适合继续做更多差异化筛选。`
    };
  });
}

function createBlankProject(options = {}){
  const productName = options.productName || '';
  return {
    id:options.id || `project-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name:options.name || '新项目',
    badge:options.badge || '空白项目',
    desc:options.desc || '从产品洞察开始，逐步搭出剧情、分镜和视频节点。',
    updatedAt:options.updatedAt || '刚刚创建',
    visualTitle:options.visualTitle || 'New',
    visualSub:options.visualSub || 'Start here',
    currentStep:0,
    maxStep:0,
    selectedDirection:0,
    directionBatchCount:options.directionBatchCount || 1,
    insightDraft:{
      productUrl:options.insight?.productUrl || '',
      concept:options.insight?.concept || '',
      language:options.insight?.language || '英语',
      size:options.insight?.size || '9:16',
      productName:options.insight?.productName || productName,
      painPoint:options.insight?.painPoint || '',
      solution:options.insight?.solution || ''
    },
    directionOptions:buildDirectionOptions(productName),
    editSelectionIds:clone(options.editSelectionIds || []),
    nodes:[],
    edges:[]
  };
}

function buildProjectFromPreset(preset){
  const project = createBlankProject(preset);
  project.badge = preset.badge;
  project.updatedAt = preset.updatedAt;
  project.visualTitle = preset.visualTitle;
  project.visualSub = preset.visualSub;
  ensureInsightNode(project);
  project.selectedDirection = preset.directionIndex || 0;
  project.directionBatchCount = preset.directionBatchCount || 1;
  project.directionOptions = buildDirectionOptions(project.insightDraft.productName || '');
  if(preset.step >= 1){
    project.maxStep = 1;
    project.currentStep = 1;
    ensureScriptNode(project);
  }
  if(preset.step >= 2){
    project.maxStep = 2;
    project.currentStep = 2;
    rebuildWorkflowFromDirection(project);
    seedStoryboardVersions(project);
  }
  if(preset.step >= 3){
    project.maxStep = 3;
    project.currentStep = 3;
  }
  if(preset.step >= 4){
    project.maxStep = 4;
    project.currentStep = 4;
  }
  if(preset.step >= 5){
    project.maxStep = 5;
    project.currentStep = 5;
    seedVideoVersions(project);
  }
  if(preset.step >= 6){
    project.maxStep = 6;
    project.currentStep = 6;
  }
  return project;
}

function seedStoryboardVersions(project){
  getNodesBySection(project, 'character').forEach((node, index) => {
    if(!node.versions.length){
      generateNodeVersion(project, node.id, {silent:true});
      if(index === 0){
        generateNodeVersion(project, node.id, {silent:true});
      }
    }
  });
  getNodesBySection(project, 'scene').forEach((node, index) => {
    if(index === 0 && !node.versions.length){
      generateNodeVersion(project, node.id, {silent:true});
    }
  });
  getNodesBySection(project, 'storyboard').forEach((node, index) => {
    if(index === 0){
      generateNodeVersion(project, node.id, {silent:true});
    }
  });
}

function seedVideoVersions(project){
  getNodesBySection(project, 'video').forEach((node, index) => {
    if(index === 0){
      generateNodeVersion(project, node.id, {silent:true});
    }
  });
}

const state = {
  currentView:'home',
  homeTab:'projects',
  assetPrimaryTab:'image',
  assetSecondaryTab:'role',
  activeProjectId:null,
  recentProjectId:PRESET_LIBRARY[0].id,
  projects:PRESET_LIBRARY.map(buildProjectFromPreset),
  activeNodeId:null,
  expandedMediaNodeId:null,
  nodeSequence:1,
  zoom:0.62,
  addMenuPreferredKind:'image',
  addMenuContext:{sourceNodeId:null, sourceHandle:null, canvasPoint:null},
  connectionDraft:{
    active:false,
    nodeId:null,
    handle:null,
    startX:0,
    startY:0,
    endX:0,
    endY:0,
    hoverTargetId:null
  },
  handleGesture:null,
  spacePressed:false,
  canvasPanSession:null,
  dragSession:null,
  dragClickSuppressUntil:0,
  editAssetPicker:{open:false, tab:'video', selectedIds:[]},
  fullscreenReader:{open:false,nodeId:null,mode:'reading'},
  mediaPreview:{open:false, nodeId:null, versionIndex:null}
};

let toastTimer = null;
let drawLinksFrame = null;

function currentProject(){
  return state.projects.find((item) => item.id === state.activeProjectId) || null;
}

function clampZoom(value){
  return Math.max(0.1, Math.min(2, +value.toFixed(2)));
}

function getVersionId(node, index){
  return node?.versions?.[index]?.id || index + 1;
}

function getPrimaryVersionId(node){
  return getVersionId(node, node?.primaryVersion || 0);
}

function isInteractiveFieldTarget(target){
  return !!target?.closest?.('input,textarea,select,option');
}

function shouldIgnoreSpacePan(){
  const active = document.activeElement;
  return !!active?.matches?.('input,textarea,select,[contenteditable="true"]');
}

function getProject(projectId){
  return state.projects.find((item) => item.id === projectId) || null;
}

function getNode(project, nodeId){
  return project?.nodes.find((node) => node.id === nodeId) || null;
}

function getSectionElement(sectionKey){
  return document.getElementById(`cs-${sectionKey}`);
}

function getIncomingEdges(project, nodeId){
  return project.edges.filter((edge) => edge.target === nodeId);
}

function getOutgoingEdges(project, nodeId){
  return project.edges.filter((edge) => edge.source === nodeId);
}

function getIncomingRefIds(project, nodeId){
  return getIncomingEdges(project, nodeId).map((edge) => edge.source);
}

function uniqueArray(values){
  return Array.from(new Set(values.filter(Boolean)));
}

function getNodesBySection(project, section){
  return project.nodes.filter((node) => node.section === section);
}

function syncNodeInputVersionMap(project, nodeId){
  const node = getNode(project, nodeId);
  if(!node) return;
  node.inputVersionMap = Object.fromEntries(
    getIncomingRefIds(project, nodeId).map((refId) => [refId, getNodeVersionNumber(project, refId)])
  );
}

function getCustomNodes(project){
  return project.nodes.filter((node) => node.flowRole === 'custom');
}

function isWorkflowNode(node){
  return node?.flowRole === 'workflow';
}

function getNodeVersionNumber(project, nodeId){
  const node = getNode(project, nodeId);
  if(!node) return 0;
  if((node.kind === 'image' || node.kind === 'video') && node.versions.length){
    return getPrimaryVersionId(node);
  }
  return node.revision || 1;
}

function bumpNodeRevision(node){
  node.revision = (node.revision || 1) + 1;
}

function ensureInsightNode(project){
  let node = getNode(project, 'wf-insight');
  if(!node){
    node = createBaseNode({
      id:'wf-insight',
      kind:'text',
      flowRole:'workflow',
      processTag:'洞察',
      section:'insight',
      label:'产品洞察',
      subtitle:'',
      content:{fields:{}},
      model:'GVLM 3.1',
      revision:1
    });
    project.nodes.push(node);
  }
  node.content.fields = {
    productUrl:project.insightDraft.productUrl || '',
    concept:project.insightDraft.concept || '',
    language:project.insightDraft.language || '',
    size:project.insightDraft.size || '',
    productName:project.insightDraft.productName || '',
    painPoint:project.insightDraft.painPoint || '',
    solution:project.insightDraft.solution || ''
  };
  if(project.insightDraft.productName){
    project.name = project.name === '新项目' ? `${project.insightDraft.productName} · 新项目` : project.name;
  }
  return node;
}

function buildScriptContent(project){
  const direction = project.directionOptions[project.selectedDirection];
  return {
    summary:direction.intro,
    scenes:clone(direction.scenes),
    title:`${direction.title} · ${project.insightDraft.productName || '剧情脚本'}`,
    intro:`围绕 ${project.insightDraft.productName || '产品'} 的广告剧情草案，点击节点后可进入沉浸阅读。`
  };
}

function ensureScriptNode(project){
  let node = getNode(project, 'wf-script');
  if(!node){
    node = createBaseNode({
      id:'wf-script',
      kind:'text',
      flowRole:'workflow',
      processTag:'剧情',
      section:'script',
      label:'剧情脚本',
      subtitle:'点击进入全屏沉浸阅读',
      content:{summary:'', scenes:[], title:'', intro:''},
      model:'GVLM 3.1',
      revision:1
    });
    project.nodes.push(node);
  }
  node.content = buildScriptContent(project);
  node.label = node.content.title;
  node.subtitle = '点击进入全屏沉浸阅读';
  if(!project.edges.find((edge) => edge.id === 'edge-wf-insight-bottom-wf-script-top')){
    project.edges.push(createEdge('wf-insight', 'wf-script', 'bottom', 'top'));
  }
  syncNodeInputVersionMap(project, node.id);
  return node;
}

function removeWorkflowNodes(project, keepIds = ['wf-insight']){
  const keep = new Set([...keepIds, ...getCustomNodes(project).map((node) => node.id)]);
  project.nodes = project.nodes.filter((node) => keep.has(node.id));
  project.edges = project.edges.filter((edge) => keep.has(edge.source) && keep.has(edge.target));
}

function rebuildWorkflowFromDirection(project){
  removeWorkflowNodes(project, ['wf-insight']);
  ensureScriptNode(project);
  const direction = project.directionOptions[project.selectedDirection];
  const roleIds = [];
  const sceneIds = [];
  const boardIds = [];

  direction.characters.forEach((item, index) => {
    const node = createBaseNode({
      id:`wf-character-${index + 1}`,
      kind:'image',
      flowRole:'workflow',
      processTag:'角色',
      section:'character',
      label:item.label,
      subtitle:item.subtitle,
      prompt:item.prompt,
      model:'Nano Banana 2',
      size:project.insightDraft.size || '9:16'
    });
    project.nodes.push(node);
    project.edges.push(createEdge('wf-script', node.id, 'bottom', 'top'));
    roleIds.push(node.id);
  });

  direction.scenesPack.forEach((item, index) => {
    const node = createBaseNode({
      id:`wf-scene-${index + 1}`,
      kind:'image',
      flowRole:'workflow',
      processTag:'场景',
      section:'scene',
      label:item.label,
      subtitle:item.subtitle,
      prompt:item.prompt,
      model:'Nano Banana 2',
      size:project.insightDraft.size || '9:16'
    });
    project.nodes.push(node);
    project.edges.push(createEdge('wf-script', node.id, 'bottom', 'top'));
    sceneIds.push(node.id);
  });

  direction.boards.forEach((item, index) => {
    const node = createBaseNode({
      id:`wf-board-${index + 1}`,
      kind:'image',
      flowRole:'workflow',
      processTag:'分镜图',
      section:'storyboard',
      label:item.label,
      subtitle:item.subtitle,
      prompt:item.prompt,
      model:'Flux 1.1 Pro',
      size:project.insightDraft.size || '9:16'
    });
    project.nodes.push(node);
    item.roleRefs.forEach((roleIndex) => {
      if(roleIds[roleIndex]){
        project.edges.push(createEdge(roleIds[roleIndex], node.id, 'bottom', 'top'));
      }
    });
    item.sceneRefs.forEach((sceneIndex) => {
      if(sceneIds[sceneIndex]){
        project.edges.push(createEdge(sceneIds[sceneIndex], node.id, 'bottom', 'top'));
      }
    });
    boardIds.push(node.id);
  });

  direction.videos.forEach((item, index) => {
    const node = createBaseNode({
      id:`wf-video-${index + 1}`,
      kind:'video',
      flowRole:'workflow',
      processTag:'分镜视频',
      section:'video',
      label:item.label,
      subtitle:item.subtitle,
      prompt:item.prompt,
      model:'Wan 2.7',
      size:project.insightDraft.size || '9:16',
      duration:item.duration,
      videoMode:item.videoMode
    });
    project.nodes.push(node);
    item.boardRefs.forEach((boardIndex) => {
      if(boardIds[boardIndex]){
        project.edges.push(createEdge(boardIds[boardIndex], node.id, 'bottom', 'top'));
      }
    });
  });
  project.nodes.filter((node) => node.flowRole === 'workflow').forEach((node) => syncNodeInputVersionMap(project, node.id));
}

function getInsightFieldMap(){
  return {
    insightProductUrl:'productUrl',
    insightConcept:'concept',
    insightLanguage:'language',
    insightSize:'size'
  };
}

function refreshDirectionOptions(project){
  project.directionBatchCount = 1;
  project.directionOptions = buildDirectionOptions(project.insightDraft.productName || '');
  if(project.selectedDirection >= project.directionOptions.length){
    project.selectedDirection = 0;
  }
}

function getInsightMissingFields(project){
  const node = getNode(project, 'wf-insight');
  if(!node){
    return ['产品链接','语言','尺寸','产品名称','用户痛点','产品方案'];
  }
  const fields = node.content.fields || {};
  return [
    ['productUrl','产品链接'],
    ['language','语言'],
    ['size','尺寸'],
    ['productName','产品名称'],
    ['painPoint','用户痛点'],
    ['solution','产品方案']
  ].filter(([key]) => !String(fields[key] || '').trim()).map(([, label]) => label);
}

function isInsightComplete(project){
  return !!getNode(project, 'wf-insight') && getInsightMissingFields(project).length === 0;
}

function updateProjectCardMeta(project){
  project.updatedAt = '刚刚更新';
  if(project.insightDraft.productName){
    project.visualTitle = project.insightDraft.productName;
    project.desc = `${project.insightDraft.productName} 的广告素材工作台，当前聚焦 ${project.insightDraft.painPoint || '产品洞察'}。`;
  }
}

function deriveProductFields(url, concept){
  let name = '';
  try{
    const hostname = new URL(url).hostname.replace(/^www\./,'');
    const raw = hostname.split('.')[0].replace(/[-_]/g, ' ');
    name = raw.replace(/\b\w/g, (char) => char.toUpperCase());
  }catch(error){
    const raw = url.split('/').filter(Boolean).pop() || 'New Product';
    name = raw.replace(/[-_]/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
  }
  const conceptText = concept || '缓解用户当前问题';
  return {
    productName:name || 'New Product',
    painPoint:`用户当前最核心的问题是：${ellipsis(conceptText, 44)}，但现有方案不够直接、反馈也不稳定。`,
    solution:`通过更直观、更低门槛的产品体验，把“理解问题”直接转成“马上可执行的方案”。`
  };
}

function openProject(projectId){
  const project = getProject(projectId);
  if(!project) return;
  state.activeProjectId = projectId;
  state.recentProjectId = projectId;
  state.currentView = 'workspace';
  state.activeNodeId = null;
  state.expandedMediaNodeId = null;
  state.editAssetPicker.open = false;
  state.fullscreenReader.open = false;
  state.mediaPreview.open = false;
  closeAddMenu();
  closeNodeEditor();
  renderAll();
}

function startNewProject(){
  const project = createBlankProject({
    name:`新项目 ${state.projects.filter((item) => item.name.startsWith('新项目')).length + 1}`,
    badge:'草稿',
    updatedAt:'刚刚创建',
    visualTitle:'New',
    visualSub:'Blank project'
  });
  state.projects.unshift(project);
  openProject(project.id);
}

function openRecentProject(){
  if(state.recentProjectId){
    openProject(state.recentProjectId);
    return;
  }
  startNewProject();
}

function goHome(){
  state.currentView = 'home';
  state.activeNodeId = null;
  state.expandedMediaNodeId = null;
  state.editAssetPicker.open = false;
  state.fullscreenReader.open = false;
  state.mediaPreview.open = false;
  closeAddMenu();
  closeNodeEditor();
  renderAll();
}

function setHomeTab(tab){
  state.homeTab = tab;
  renderHome();
}

function setAssetPrimary(tab){
  state.assetPrimaryTab = tab;
  state.assetSecondaryTab = tab === 'image' ? 'role' : 'shot';
  renderHome();
}

function setAssetSecondary(tab){
  state.assetSecondaryTab = tab;
  renderHome();
}

function renderProjectCard(project){
  return `
    <button class="project-card" onclick="openProject('${project.id}')">
      <div class="project-visual">
        <div class="project-mini title">${escapeHtml(project.visualTitle || project.name.slice(0, 8))}</div>
        <div class="project-mini sub">${escapeHtml(project.visualSub || project.badge)}</div>
      </div>
      <div class="project-meta">
        <div class="project-top">
          <div class="project-name">${escapeHtml(project.name)}</div>
          <div class="project-badge">${escapeHtml(project.badge)}</div>
        </div>
        <div class="project-desc">${escapeHtml(project.desc)}</div>
        <div class="project-foot">${escapeHtml(project.updatedAt)}</div>
      </div>
    </button>
  `;
}

function renderHome(){
  document.getElementById('homeTab-projects').classList.toggle('active', state.homeTab === 'projects');
  document.getElementById('homeTab-assets').classList.toggle('active', state.homeTab === 'assets');
  document.getElementById('homeContentProjects').classList.toggle('show', state.homeTab === 'projects');
  document.getElementById('homeContentAssets').classList.toggle('show', state.homeTab === 'assets');

  document.getElementById('projectGrid').innerHTML = `
    <button class="project-card new" onclick="startNewProject()">
      <div class="new-plus">＋</div>
      <div class="new-title">新建项目</div>
      <div class="new-sub">从空白工作台开始</div>
    </button>
    ${state.projects.map(renderProjectCard).join('')}
  `;

  document.getElementById('assetPrimary-image').classList.toggle('active', state.assetPrimaryTab === 'image');
  document.getElementById('assetPrimary-video').classList.toggle('active', state.assetPrimaryTab === 'video');

  const secondary = state.assetPrimaryTab === 'image'
    ? [
        {id:'role', label:'角色'},
        {id:'scene', label:'场景'},
        {id:'storyboard', label:'分镜图'}
      ]
    : [
        {id:'shot', label:'分镜视频'}
      ];

  document.getElementById('assetSecondaryList').innerHTML = secondary.map((item) => `
    <button class="asset-tab ${item.id === state.assetSecondaryTab ? 'active' : ''}" onclick="setAssetSecondary('${item.id}')">${escapeHtml(item.label)}</button>
  `).join('');

  const items = state.assetPrimaryTab === 'image'
    ? ASSET_LIBRARY.image[state.assetSecondaryTab]
    : ASSET_LIBRARY.video[state.assetSecondaryTab];

  document.getElementById('assetGrid').innerHTML = items.map((item) => `
    <div class="asset-card">
      <div class="asset-preview">
        <div class="asset-pill">${escapeHtml(item.badge)}</div>
      </div>
      <div class="asset-card-body">
        <div class="asset-name">${escapeHtml(item.name)}</div>
        <div class="asset-copy">${escapeHtml(item.copy)}</div>
        <div class="asset-foot">${escapeHtml(item.foot)}</div>
      </div>
    </div>
  `).join('');
}

function renderWorkspaceMeta(){
  const project = currentProject();
  if(!project) return;
  document.getElementById('projName').textContent = project.name;
  document.getElementById('topStatus').textContent = state.currentView === 'edit' ? 'Editing' : STEP_STATUS[project.currentStep];
}

function renderLeftFields(){
  const project = currentProject();
  if(!project) return;
  document.getElementById('insightProductUrl').value = project.insightDraft.productUrl;
  document.getElementById('insightConcept').value = project.insightDraft.concept;
  document.getElementById('insightLanguage').value = project.insightDraft.language;
  document.getElementById('insightSize').value = project.insightDraft.size;
}

function renderInsightMeta(){
  const project = currentProject();
  if(!project) return;
  const enterBtn = document.getElementById('enterScriptBtn');
  enterBtn.disabled = !isInsightComplete(project);
  enterBtn.className = `btn btn-full btn-cta-primary ${isInsightComplete(project) ? 'btn-primary' : 'btn-muted'}`;
}

function renderStepHeads(){
  const project = currentProject();
  if(!project) return;
  for(let index = 0; index < STEP_ICONS.length; index += 1){
    const unlocked = index <= project.maxStep;
    const head = document.getElementById(`wh${index}`);
    const dot = document.getElementById(`wd${index}`);
    const label = document.getElementById(`wl${index}`);
    if(!head || !dot || !label) continue;
    head.classList.toggle('on', index === project.currentStep);
    head.classList.toggle('locked', !unlocked);
    dot.className = 'wf-dot';
    label.className = 'wf-label';
    if(index < project.currentStep){
      dot.classList.add('done');
      label.classList.add('done');
      dot.textContent = '✓';
    }else if(index === project.currentStep){
      dot.classList.add('cur');
      label.classList.add('cur');
      dot.textContent = STEP_ICONS[index];
    }else{
      dot.classList.add('fut');
      label.classList.add('fut');
      dot.textContent = STEP_ICONS[index];
    }
    const body = document.getElementById(`wb${index}`);
    if(body){
      body.classList.toggle('open', index === project.currentStep);
    }
  }
}

function renderDirectionCards(){
  const project = currentProject();
  if(!project) return;
  const productName = project.insightDraft.productName || '当前产品';
  document.getElementById('directionNote').textContent = `AI 已根据“${productName} / ${project.insightDraft.language} / ${project.insightDraft.size}”组织出 ${project.directionOptions.length} 个剧情方向。先选主线，再推进到角色生成。`;
  document.getElementById('directionList').innerHTML = project.directionOptions.map((item, index) => `
    <div class="prompt-preview ${index === project.selectedDirection ? 'stale' : ''}" onclick="selectDirection(${index})">
      <div class="pp-head">
        <span class="pp-name">${escapeHtml(item.label)} · ${escapeHtml(item.title)}</span>
        <span class="badge ${index === project.selectedDirection ? 'b-ing' : 'b-wait'}">${index === project.selectedDirection ? '已选中' : '候选'}</span>
      </div>
      <div class="pp-prompt">${escapeHtml(item.summary)}</div>
      <div class="pp-meta">${item.stats.boards} 分镜 · ${item.stats.roles} 角色 · ${item.stats.scenes} 场景 · ${escapeHtml(item.stats.duration)}</div>
    </div>
  `).join('');
}

function loadMoreDirections(){
  const project = currentProject();
  if(!project) return;
  const batchIndex = project.directionBatchCount || 1;
  project.directionOptions = project.directionOptions.concat(
    buildMoreDirectionOptions(project.insightDraft.productName || '', batchIndex)
  );
  project.directionBatchCount = batchIndex + 1;
  renderAll();
  showToast('已新增 3 个剧情方向');
}

function getStatusBadge(node, project){
  if(hasDirtyInputs(project, node)){
    return {className:'b-ing', text:'输入已更新'};
  }
  if(node.versions.length){
    return {className:'b-done', text:`✓ v${getPrimaryVersionId(node)}`};
  }
  return {className:'b-wait', text:'待生成'};
}

function hasDirtyInputs(project, node){
  const refs = getIncomingRefIds(project, node.id);
  if(!refs.length) return false;
  return refs.some((refId) => {
    const used = node.inputVersionMap?.[refId] ?? 0;
    return getNodeVersionNumber(project, refId) !== used;
  });
}

function renderPreviewListByTag(tag, containerId){
  const project = currentProject();
  if(!project) return;
  const nodes = project.nodes.filter((node) => node.processTag === tag);
  document.getElementById(containerId).innerHTML = nodes.map((node) => {
    const refs = getIncomingRefIds(project, node.id);
    const badge = getStatusBadge(node, project);
    return `
      <div class="prompt-preview ${hasDirtyInputs(project, node) ? 'stale' : ''}" onclick="focusNode('${node.id}')">
        <div class="pp-head">
          <span class="pp-name">${escapeHtml(node.label)}</span>
          <span class="badge ${badge.className}">${escapeHtml(badge.text)}</span>
        </div>
        <div class="pp-prompt">${escapeHtml(ellipsis(node.prompt || node.subtitle || '', 108))}</div>
        <div class="pp-meta">${escapeHtml(node.model || '—')} · ${escapeHtml(node.size || '—')} · 引用 ${refs.length} 个上游节点</div>
        ${hasDirtyInputs(project, node) ? '<div class="pp-warning">⚠ 上游主版本已变化，是否重跑由你决定。</div>' : ''}
        <div class="pp-actions">
          <button class="mini-btn" onclick="event.stopPropagation();generateNode('${node.id}')">${node.versions.length ? '重新生成' : '生成'} (${KIND_META[node.kind].cost} 积分)</button>
        </div>
      </div>
    `;
  }).join('');
}

function countPendingByTags(project, tags){
  return project.nodes.filter((node) => tags.includes(node.processTag) && (!node.versions.length || hasDirtyInputs(project, node))).length;
}

function getPendingCost(project, tags){
  return project.nodes
    .filter((node) => tags.includes(node.processTag) && (!node.versions.length || hasDirtyInputs(project, node)))
    .reduce((sum, node) => sum + KIND_META[node.kind].cost, 0);
}

function countReadyVideos(project){
  return project.nodes.filter((node) => node.processTag === '分镜视频' && node.versions.length).length;
}

function getSelectableEditAssets(project, kind = ''){
  return project.nodes.filter((node) => {
    if((kind && node.kind !== kind) || !['image','video'].includes(node.kind)) return false;
    return !!getPrimaryThumb(node);
  });
}

function ensureEditSelection(project){
  const validIds = new Set(getSelectableEditAssets(project).map((node) => node.id));
  project.editSelectionIds = (project.editSelectionIds || []).filter((id) => validIds.has(id));
  if(!project.editSelectionIds.length){
    project.editSelectionIds = Array.from(validIds);
  }
}

function renderStepPanels(){
  const project = currentProject();
  if(!project) return;
  renderPreviewListByTag('角色', 'stepRoleList');
  renderPreviewListByTag('场景', 'stepSceneList');
  renderPreviewListByTag('分镜图', 'stepBoardList');
  renderPreviewListByTag('分镜视频', 'stepVideoList');
  document.getElementById('stepRoleBatchBtn').textContent = `批量生成全部未完成 (${getPendingCost(project, ['角色'])} 积分)`;
  document.getElementById('stepSceneBatchBtn').textContent = `批量生成全部未完成 (${getPendingCost(project, ['场景'])} 积分)`;
  document.getElementById('stepBoardBatchBtn').textContent = `批量生成全部未完成 (${getPendingCost(project, ['分镜图'])} 积分)`;
  document.getElementById('stepVideoBatchBtn').textContent = `批量生成全部未完成 (${getPendingCost(project, ['分镜视频'])} 积分)`;
  document.getElementById('editEntryText').textContent = `当前已有 ${countReadyVideos(project)} / ${project.nodes.filter((node) => node.processTag === '分镜视频').length} 个视频版本可以作为剪辑输入。`;
}

function renderEditPage(){
  const project = currentProject();
  const summary = document.getElementById('editSelectionSummary');
  const grid = document.getElementById('editSelectionGrid');
  if(!project){
    summary.textContent = '';
    grid.innerHTML = '';
    return;
  }
  ensureEditSelection(project);
  const selectedNodes = project.editSelectionIds.map((id) => getNode(project, id)).filter(Boolean);
  summary.textContent = selectedNodes.length
    ? `已选择 ${selectedNodes.length} 个素材进入剪辑，可继续处理字幕、节奏和导出。`
    : '当前还没有已选素材。';
  grid.innerHTML = selectedNodes.map((node) => `
    <div class="edit-selection-card">
      <div class="edit-selection-thumb">
        ${getPrimaryThumb(node) ? `<img src="${getPrimaryThumb(node)}" alt="${escapeHtml(node.label)}">` : ''}
        ${node.kind === 'video' ? '<div class="thumb-play">▶</div>' : ''}
      </div>
      <div class="edit-selection-meta">
        <div class="edit-selection-name">${escapeHtml(node.label)}</div>
        <div class="edit-selection-sub">${escapeHtml(node.processTag)} · ${escapeHtml(node.kind === 'video' ? `${node.duration} · ${node.videoMode}` : node.size || '—')}</div>
      </div>
    </div>
  `).join('');
}

function renderEditAssetPicker(){
  const project = currentProject();
  const overlay = document.getElementById('editAssetPicker');
  if(!project || !state.editAssetPicker.open){
    overlay.classList.remove('show');
    return;
  }
  ensureEditSelection(project);
  overlay.classList.add('show');
  document.getElementById('editAssetTabVideo').classList.toggle('active', state.editAssetPicker.tab === 'video');
  document.getElementById('editAssetTabImage').classList.toggle('active', state.editAssetPicker.tab === 'image');
  const nodes = getSelectableEditAssets(project, state.editAssetPicker.tab);
  document.getElementById('editAssetPickerSummary').textContent = `已选 ${state.editAssetPicker.selectedIds.length} 个素材，默认优先展示视频主版本。`;
  document.getElementById('editAssetPickerConfirm').disabled = !state.editAssetPicker.selectedIds.length;
  document.getElementById('editAssetPickerConfirm').className = `btn ${state.editAssetPicker.selectedIds.length ? 'btn-primary' : 'btn-muted'}`;
  document.getElementById('editAssetPickerGrid').innerHTML = nodes.length ? nodes.map((node) => {
    const selected = state.editAssetPicker.selectedIds.includes(node.id);
    return `
      <button class="asset-picker-card ${selected ? 'selected' : ''}" onclick="toggleEditAssetSelection('${node.id}', event)">
        <div class="asset-picker-card-thumb">
          ${getPrimaryThumb(node) ? `<img src="${getPrimaryThumb(node)}" alt="${escapeHtml(node.label)}">` : ''}
          ${node.kind === 'video' ? '<div class="thumb-play">▶</div>' : ''}
          <span class="asset-picker-check">${selected ? '✓' : ''}</span>
        </div>
        <div class="asset-picker-card-name">${escapeHtml(node.label)}</div>
        <div class="asset-picker-card-meta">${escapeHtml(node.processTag)} · ${escapeHtml(node.kind === 'video' ? '视频主版本' : '图片主版本')}</div>
      </button>
    `;
  }).join('') : '<div class="asset-picker-empty">当前分类下还没有可选素材。</div>';
}

function openEditAssetPicker(){
  const project = currentProject();
  if(!project) return;
  const hasVideos = getSelectableEditAssets(project, 'video').length > 0;
  const defaultTab = hasVideos ? 'video' : 'image';
  ensureEditSelection(project);
  state.editAssetPicker = {
    open:true,
    tab:defaultTab,
    selectedIds:clone(project.editSelectionIds || [])
  };
  renderAll();
}

function closeEditAssetPicker(){
  state.editAssetPicker.open = false;
  renderEditAssetPicker();
}

function setEditAssetPickerTab(tab){
  state.editAssetPicker.tab = tab;
  renderEditAssetPicker();
}

function toggleEditAssetSelection(nodeId, event){
  event?.stopPropagation?.();
  const index = state.editAssetPicker.selectedIds.indexOf(nodeId);
  if(index >= 0){
    state.editAssetPicker.selectedIds.splice(index, 1);
  }else{
    state.editAssetPicker.selectedIds.push(nodeId);
  }
  renderEditAssetPicker();
}

function enterEditWorkspace(project){
  project.maxStep = Math.max(project.maxStep, 6);
  project.currentStep = 6;
  project.editSelectionIds = clone(state.editAssetPicker.selectedIds);
  state.editAssetPicker.open = false;
  state.currentView = 'edit';
  renderAll();
}

function confirmEditAssetPicker(){
  const project = currentProject();
  if(!project) return;
  if(!state.editAssetPicker.selectedIds.length){
    showToast('至少选择一个素材再进入剪辑');
    return;
  }
  enterEditWorkspace(project);
}

function getPrimaryThumb(node){
  return node.versions[node.primaryVersion]?.thumb || null;
}

function renderNodeHandles(node){
  const handles = node.flowRole === 'workflow' ? ['top','bottom'] : ['top','right','bottom','left'];
  return handles.map((handle) => {
    const active = state.handleGesture?.nodeId === node.id && state.handleGesture?.handle === handle;
    return `
      <button class="node-handle node-handle-${handle} ${active ? 'active' : ''}" data-handle="${handle}" onpointerdown="startHandleGesture(event, '${node.id}', '${handle}')">
        <span class="handle-orb">+</span>
      </button>
    `;
  }).join('');
}

function renderNodeMedia(node){
  const expanded = state.expandedMediaNodeId === node.id;
  const versionCount = node.versions.length;
  const thumb = getPrimaryThumb(node);
  const isMediaStack = ['image','video'].includes(node.kind) && versionCount > 1;
  const primaryLabel = node.kind === 'video' ? '主视频' : '主图';
  const previewGesture = ['image','video'].includes(node.kind)
    ? `ondblclick="openMediaPreview('${node.id}', ${node.primaryVersion}, event)"`
    : '';
  const visibleVersions = node.versions.filter((_, index) => index !== node.primaryVersion);
  const mediaToggle = isMediaStack ? `
    <button class="media-stack-toggle" onclick="toggleNodeVersions('${node.id}', event)">
      <span class="stack-expand">↗</span>
      <span>${versionCount}${node.kind === 'video' ? '条' : '张'}</span>
    </button>
  ` : '';
  const versionPanel = expanded && visibleVersions.length ? `
    <div class="media-version-popover" onclick="event.stopPropagation()">
      ${visibleVersions.map((version) => {
        const index = node.versions.indexOf(version);
        return `
        <div class="media-version-card" onclick="openMediaPreview('${node.id}', ${index}, event)">
          <div class="media-version-thumb">
            ${version.thumb ? `<img src="${version.thumb}" alt="${escapeHtml(node.label)} v${getVersionId(node, index)}">` : `<div class="media-placeholder media-${node.kind}">${KIND_META[node.kind].icon}</div>`}
            ${node.kind === 'video' ? '<div class="thumb-play">▶</div>' : ''}
            <button class="media-version-primary" onclick="event.stopPropagation();setPrimaryVersion('${node.id}', ${index})">设为${primaryLabel}</button>
          </div>
          <div class="media-version-label">v${getVersionId(node, index)}</div>
        </div>
      `;
      }).join('')}
    </div>
  ` : '';
  if(thumb){
    return `
      <div class="node-media ${isMediaStack ? 'is-stack' : ''} ${expanded ? 'is-expanded' : ''}" ${previewGesture}>
        ${isMediaStack ? '<span class="media-stack-layer layer-one"></span><span class="media-stack-layer layer-two"></span><span class="media-stack-layer layer-three"></span>' : ''}
        <img src="${thumb}" alt="${escapeHtml(node.label)}">
        ${node.kind === 'video' ? '<div class="thumb-play">▶</div>' : ''}
        ${versionCount > 1 ? `<span class="media-version-current">${primaryLabel}</span>` : ''}
        ${mediaToggle}
        ${versionPanel}
      </div>
    `;
  }
  return `
    <div class="node-media ${isMediaStack ? 'is-stack' : ''} ${expanded ? 'is-expanded' : ''}" ${previewGesture}>
      ${isMediaStack ? '<span class="media-stack-layer layer-one"></span><span class="media-stack-layer layer-two"></span><span class="media-stack-layer layer-three"></span>' : ''}
      <div class="media-placeholder media-${node.kind}">${KIND_META[node.kind].icon}</div>
      ${node.kind === 'video' ? '<div class="thumb-play">▶</div>' : ''}
      ${versionCount > 1 ? `<span class="media-version-current">${primaryLabel}</span>` : ''}
      ${mediaToggle}
      ${versionPanel}
    </div>
  `;
}

function renderTextNodeBody(node){
  if(node.processTag === '洞察'){
    const fields = node.content.fields || {};
    return `
      <div class="text-body insight-inline" onclick="event.stopPropagation()">
        <div class="node-title">产品洞察</div>
        <div class="insight-form">
          <div class="insight-cell">
            <span class="insight-label">产品链接</span>
            <input class="insight-input" value="${escapeHtml(fields.productUrl || '')}" placeholder="https://shop.example.com/product" onchange="updateInsightFieldFromNode('productUrl', this.value)" onclick="event.stopPropagation()">
          </div>
          <div class="insight-cell">
            <span class="insight-label">产品名称</span>
            <input class="insight-input" value="${escapeHtml(fields.productName || '')}" placeholder="识别不到可手动补充" onchange="updateInsightFieldFromNode('productName', this.value)" onclick="event.stopPropagation()">
          </div>
          <div class="insight-cell">
            <span class="insight-label">用户痛点</span>
            <textarea class="insight-textarea" rows="3" placeholder="识别不到可手动补充" onchange="updateInsightFieldFromNode('painPoint', this.value)" onclick="event.stopPropagation()">${escapeHtml(fields.painPoint || '')}</textarea>
          </div>
          <div class="insight-cell">
            <span class="insight-label">产品方案</span>
            <textarea class="insight-textarea" rows="3" placeholder="识别不到可手动补充" onchange="updateInsightFieldFromNode('solution', this.value)" onclick="event.stopPropagation()">${escapeHtml(fields.solution || '')}</textarea>
          </div>
        </div>
      </div>
    `;
  }
  if(node.processTag === '剧情'){
    return `
      <div class="text-body">
        <div class="node-title">${escapeHtml(node.content.title || node.label)}</div>
        <div class="node-sub">${escapeHtml(node.content.summary || '')}</div>
        <div class="script-scenes">
          ${(node.content.scenes || []).map((item) => `
            <div class="script-scene">
              <div class="scene-title">${escapeHtml(item.title)}</div>
              <div class="scene-desc">${escapeHtml(item.desc)}</div>
              <div class="scene-meta">${escapeHtml(item.meta)}</div>
            </div>
          `).join('')}
        </div>
        <div class="script-foot">点击节点进入全屏沉浸阅读</div>
      </div>
    `;
  }
  return `
    <div class="text-body">
      <div class="node-title">${escapeHtml(node.label)}</div>
      <div class="node-sub">${escapeHtml(node.subtitle)}</div>
      <div class="custom-text-block">${escapeHtml(node.content.text || node.prompt || '写下你希望传递的故事、结构或镜头意图。')}</div>
    </div>
  `;
}

function renderNodeCard(node){
  const project = currentProject();
  const tagClass = TAG_CLASS[node.processTag] || 'tag-custom';
  const dirty = hasDirtyInputs(project, node);
  const versionText = node.versions.length ? `✓ v${getPrimaryVersionId(node)}` : dirty ? '输入已更新' : '待生成';
  const statusClass = node.versions.length ? 'status-done' : dirty ? 'status-dirty' : 'status-wait';
  const isCustom = node.flowRole === 'custom';
  const style = isCustom ? `style="transform:translate(${node.x}px, ${node.y}px);"` : '';
  const onPointerDown = isCustom ? `onpointerdown="startNodeDrag(event, '${node.id}')"` : '';
  return `
    <div class="node-card ${node.kind} ${node.flowRole} ${dirty ? 'input-changed' : ''} ${state.activeNodeId === node.id ? 'hl' : ''}" data-node-id="${node.id}" ${style} onclick="openNode('${node.id}', event)" ${onPointerDown}>
      <span class="kind-pill ${KIND_META[node.kind].className}">${escapeHtml(KIND_META[node.kind].label)}</span>
      <span class="tag-pill ${tagClass}">${escapeHtml(node.processTag || '自由')}</span>
      <span class="dirty-banner">⚠ 输入已更新</span>
      ${renderNodeHandles(node)}
      ${node.kind === 'text'
        ? renderTextNodeBody(node)
        : (node.kind === 'asset'
          ? `${renderNodeMedia(node)}<div class="node-info"><div class="node-name">${escapeHtml(node.label)}</div><div class="node-desc">${escapeHtml(node.subtitle || node.prompt || '')}</div><div class="node-meta">${escapeHtml(node.model || '—')} · ${escapeHtml(node.size || '—')}</div></div>`
          : renderNodeMedia(node))}
      <span class="node-status ${statusClass}">${escapeHtml(versionText)}</span>
    </div>
  `;
}

function renderSection(sectionKey, containerId, pillId, fallbackKind = 'image'){
  const project = currentProject();
  if(!project) return;
  const nodes = getNodesBySection(project, sectionKey);
  const generated = nodes.filter((node) => node.versions.length).length;
  let pill = '';
  if(sectionKey === 'insight'){
    pill = isInsightComplete(project) ? '可进入剧本生成' : '待补核心字段';
  }else if(sectionKey === 'script'){
    const scriptNode = nodes[0];
    pill = scriptNode ? `${(scriptNode.content.scenes || []).length} 个段落` : '等待进入';
  }else if(sectionKey === 'custom'){
    pill = `${nodes.length} 个自由节点`;
  }else{
    pill = `${generated}/${nodes.length} 已出版本`;
  }
  document.getElementById(pillId).textContent = pill;
  document.getElementById(containerId).innerHTML = nodes.map(renderNodeCard).join('');
}

function renderCanvas(){
  const project = currentProject();
  if(!project) return;
  renderSection('insight', 'insightNodeList', 'insightPill', 'text');
  renderSection('script', 'scriptNodeList', 'scriptPill', 'text');
  renderSection('character', 'characterNodeList', 'characterPill', 'image');
  renderSection('scene', 'sceneNodeList', 'scenePill', 'image');
  renderSection('storyboard', 'storyboardNodeList', 'storyboardPill', 'image');
  renderSection('video', 'videoNodeList', 'videoPill', 'video');
  renderSection('custom', 'customNodeList', 'customPill', state.addMenuPreferredKind || 'image');

  const visible = new Set(STEP_SECTION_KEYS[project.currentStep] || []);
  if(!getCustomNodes(project).length){
    visible.delete('custom');
  }
  ['insight','script','character','scene','storyboard','video','custom'].forEach((section) => {
    const nodeCount = getNodesBySection(project, section).length;
    const shouldShow = section === 'custom' ? visible.has(section) : (visible.has(section) && nodeCount > 0);
    document.getElementById(`cs-${section}`).classList.toggle('show', shouldShow);
  });
  const hasVisibleSection = Array.from(document.querySelectorAll('.canvas-section')).some((element) => element.classList.contains('show'));
  document.getElementById('cEmpty').style.display = hasVisibleSection ? 'none' : 'flex';
}

function renderZoom(){
  document.getElementById('zoomLabel').textContent = `${Math.round(state.zoom * 100)}%`;
  document.getElementById('canvasScale').style.transform = `scale(${state.zoom})`;
  syncNodeEditorPosition();
}

function renderWorkspace(){
  renderWorkspaceMeta();
  renderLeftFields();
  renderInsightMeta();
  renderStepHeads();
  renderDirectionCards();
  renderStepPanels();
  renderCanvas();
  renderZoom();
  renderEditor();
  renderReader();
  renderMediaPreview();
  renderEditPage();
  renderEditAssetPicker();
  document.getElementById('editPage').classList.toggle('show', state.currentView === 'edit');
  syncNodeEditorPosition();
  scheduleDrawLinks();
}

function renderView(){
  const workspaceVisible = state.currentView === 'workspace' || state.currentView === 'edit';
  document.getElementById('homeView').classList.toggle('show', state.currentView === 'home');
  document.getElementById('workspaceView').classList.toggle('show', workspaceVisible);
}

function renderAll(){
  renderView();
  renderHome();
  if(state.currentView !== 'home'){
    renderWorkspace();
  }
}

function showToast(message){
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
}

function commitInsightInput(inputId, value){
  const project = currentProject();
  if(!project) return;
  const key = getInsightFieldMap()[inputId];
  if(!key) return;
  project.insightDraft[key] = value;
  renderInsightMeta();
}

function commitInsightFieldChange(key, value){
  const project = currentProject();
  if(!project) return;
  project.insightDraft[key] = value;
  const insightNode = getNode(project, 'wf-insight');
  if(insightNode){
    insightNode.content.fields[key] = value;
    bumpNodeRevision(insightNode);
  }
  if(key === 'productName'){
    refreshDirectionOptions(project);
  }
  updateProjectCardMeta(project);
  renderAll();
}

function handleInsightEnter(event){
  if(event.key === 'Enter'){
    event.preventDefault();
    handleInsightParse();
  }
}

function handleInsightParse(){
  const project = currentProject();
  if(!project) return;
  const baseDraft = project.insightDraft;
  if(!baseDraft.productUrl.trim() || !baseDraft.language.trim() || !baseDraft.size.trim()){
    showToast('请先填写产品链接、语言和尺寸');
    return;
  }
  const parsed = deriveProductFields(baseDraft.productUrl.trim(), baseDraft.concept.trim());
  project.insightDraft.productName = parsed.productName;
  project.insightDraft.painPoint = parsed.painPoint;
  project.insightDraft.solution = parsed.solution;
  const insightNode = ensureInsightNode(project);
  insightNode.content.fields = {
    productUrl:project.insightDraft.productUrl.trim(),
    concept:project.insightDraft.concept.trim(),
    language:project.insightDraft.language,
    size:project.insightDraft.size,
    productName:project.insightDraft.productName,
    painPoint:project.insightDraft.painPoint,
    solution:project.insightDraft.solution
  };
  bumpNodeRevision(insightNode);
  project.maxStep = Math.max(project.maxStep, 0);
  refreshDirectionOptions(project);
  updateProjectCardMeta(project);
  renderAll();
  showToast('已生成产品洞察节点');
}

function selectDirection(index){
  const project = currentProject();
  if(!project) return;
  project.selectedDirection = index;
  if(project.currentStep >= 2){
    rebuildWorkflowFromDirection(project);
    showToast('已按新方向重建下游流程节点');
  }else if(project.currentStep >= 1){
    ensureScriptNode(project);
  }
  state.activeNodeId = null;
  state.fullscreenReader.open = false;
  renderAll();
  requestAnimationFrame(() => {
    const scriptNode = getNode(project, 'wf-script');
    const element = scriptNode ? document.querySelector('[data-node-id="wf-script"]') : null;
    if(element){
      scrollCanvasToRect(element.getBoundingClientRect(), {paddingLeft:24, paddingTop:20});
    }
  });
}

function enterScriptGeneration(){
  const project = currentProject();
  if(!project) return;
  if(!isInsightComplete(project)){
    showToast('产品洞察仍有缺失字段，暂时不能进入剧本生成');
    return;
  }
  project.maxStep = Math.max(project.maxStep, 1);
  project.currentStep = 1;
  ensureScriptNode(project);
  renderAll();
  showToast('已进入剧本生成，并新增剧情脚本文本节点');
}

function confirmDirectionAndAdvance(){
  const project = currentProject();
  if(!project) return;
  if(project.currentStep < 1){
    showToast('请先进入剧本生成');
    return;
  }
  rebuildWorkflowFromDirection(project);
  project.maxStep = Math.max(project.maxStep, 2);
  project.currentStep = 2;
  renderAll();
  showToast(`已确认方向：${project.directionOptions[project.selectedDirection].title}`);
}

function advanceToScene(){
  const project = currentProject();
  if(!project) return;
  project.maxStep = Math.max(project.maxStep, 3);
  project.currentStep = 3;
  renderAll();
}

function advanceToStoryboard(){
  const project = currentProject();
  if(!project) return;
  project.maxStep = Math.max(project.maxStep, 4);
  project.currentStep = 4;
  renderAll();
}

function advanceToVideo(){
  const project = currentProject();
  if(!project) return;
  project.maxStep = Math.max(project.maxStep, 5);
  project.currentStep = 5;
  renderAll();
}

function advanceToEdit(){
  openEditAssetPicker();
}

function toggleStep(step){
  const project = currentProject();
  if(!project) return;
  if(step > project.maxStep){
    showToast('先完成前一步，再往下走');
    return false;
  }
  project.currentStep = step;
  state.activeNodeId = null;
  state.fullscreenReader.open = false;
  state.mediaPreview.open = false;
  if(state.currentView === 'edit'){
    state.currentView = 'workspace';
  }
  renderAll();
  return true;
}

function scrollCanvasToRect(targetRect, options = {}){
  const canvas = document.getElementById('canvas');
  const canvasRect = canvas.getBoundingClientRect();
  const paddingLeft = options.paddingLeft ?? 20;
  const paddingTop = options.paddingTop ?? 18;
  const targetLeft = Math.max(0, canvas.scrollLeft + (targetRect.left - canvasRect.left) - paddingLeft);
  const targetTop = Math.max(0, canvas.scrollTop + (targetRect.top - canvasRect.top) - paddingTop);
  canvas.scrollTo({
    left:targetLeft,
    top:targetTop,
    behavior:options.behavior || 'smooth'
  });
}

function focusSection(sectionKey){
  const section = getSectionElement(sectionKey);
  if(!section || !section.classList.contains('show')) return;
  scrollCanvasToRect(section.getBoundingClientRect(), {paddingLeft:24, paddingTop:20});
}

function handleStepFocus(step, sectionKey){
  const changed = toggleStep(step);
  if(changed === false) return;
  requestAnimationFrame(() => focusSection(sectionKey));
}

function focusNode(nodeId, options = {}){
  const project = currentProject();
  if(!project) return;
  const node = getNode(project, nodeId);
  if(!node) return;
  const requiredStep = {
    insight:0,
    script:1,
    character:2,
    scene:3,
    storyboard:4,
    video:5,
    custom:Math.min(project.maxStep, 1)
  }[node.section] ?? 0;
  if(project.currentStep < requiredStep && requiredStep <= project.maxStep){
    project.currentStep = requiredStep;
    renderAll();
  }
  requestAnimationFrame(() => {
    const element = document.querySelector(`[data-node-id="${nodeId}"]`);
    if(!element) return;
    scrollCanvasToRect(element.getBoundingClientRect(), {
      paddingLeft:options.paddingLeft ?? 24,
      paddingTop:options.paddingTop ?? 20
    });
    if(node.processTag === '剧情' && node.kind === 'text'){
      state.activeNodeId = nodeId;
      document.getElementById('nodeEditor').classList.remove('open');
      document.querySelectorAll('[data-node-id]').forEach((item) => {
        item.classList.toggle('hl', item.dataset.nodeId === nodeId);
      });
      scheduleDrawLinks();
      openReader(nodeId);
      return;
    }
    openNodeByElement(nodeId, element);
  });
}

function positionEditor(element){
  const editor = document.getElementById('nodeEditor');
  const rect = element.getBoundingClientRect();
  let left = rect.right + 14;
  let top = rect.top;
  if(left + 360 > window.innerWidth){
    left = rect.left - 372;
  }
  if(top + 580 > window.innerHeight){
    top = window.innerHeight - 592;
  }
  if(top < 12) top = 12;
  if(left < 12) left = 12;
  editor.style.left = `${left}px`;
  editor.style.top = `${top}px`;
}

function syncNodeEditorPosition(){
  const editor = document.getElementById('nodeEditor');
  if(!state.activeNodeId || !editor.classList.contains('open')) return;
  const element = getNodeElement(state.activeNodeId);
  if(!element) return;
  positionEditor(element);
}

function openNode(nodeId, event){
  event.stopPropagation();
  if(performance.now() < state.dragClickSuppressUntil){
    return;
  }
  const project = currentProject();
  const node = getNode(project, nodeId);
  if(!node) return;
  if(node.processTag === '洞察'){
    state.activeNodeId = nodeId;
    renderEditor();
    scheduleDrawLinks();
    return;
  }
  if(node.processTag === '剧情' && node.kind === 'text'){
    state.activeNodeId = nodeId;
    document.getElementById('nodeEditor').classList.remove('open');
    document.querySelectorAll('[data-node-id]').forEach((element) => {
      element.classList.toggle('hl', element.dataset.nodeId === state.activeNodeId);
    });
    scheduleDrawLinks();
    openReader(nodeId);
    return;
  }
  openNodeByElement(nodeId, event.currentTarget);
}

function openNodeByElement(nodeId, element){
  const project = currentProject();
  const node = getNode(project, nodeId);
  if(!node) return;
  state.activeNodeId = nodeId;
  renderEditor();
  if(node.processTag !== '洞察'){
    positionEditor(element);
  }
  scheduleDrawLinks();
}

function closeNodeEditor(){
  state.activeNodeId = null;
  document.getElementById('nodeEditor').classList.remove('open');
  scheduleDrawLinks();
}

function renderOptions(options, current){
  return options.map((item) => `<option ${item === current ? 'selected' : ''}>${escapeHtml(item)}</option>`).join('');
}

function getTextRefSummary(node){
  if(node.processTag === '洞察'){
    const fields = node.content.fields || {};
    return ellipsis(fields.painPoint || fields.productName || fields.productUrl || '', 44);
  }
  if(node.processTag === '剧情'){
    return ellipsis(node.content.summary || node.content.intro || '', 44);
  }
  return ellipsis(node.content.text || node.prompt || node.subtitle || '', 44);
}

function renderRefItem(project, node, refId){
  const refNode = getNode(project, refId);
  if(!refNode) return '';
  const stale = hasDirtyInputs(project, node) && (node.inputVersionMap?.[refId] ?? 0) !== getNodeVersionNumber(project, refId);
  const thumb = getPrimaryThumb(refNode);
  const isTextRef = refNode.kind === 'text';
  return `
    <div class="ref-item ${isTextRef ? 'text-ref' : 'media-ref'} ${stale ? 'stale' : ''}">
      <div class="ref-thumb">${thumb && !isTextRef ? `<img src="${thumb}" alt="${escapeHtml(refNode.label)}">` : `<span class="ref-kind">${isTextRef ? '📝' : KIND_META[refNode.kind].icon}</span>`}</div>
      <div class="ref-copy">
        <div class="ref-name">${escapeHtml(refNode.label)}</div>
        ${isTextRef ? `<div class="ref-meta">${escapeHtml(getTextRefSummary(refNode))}</div>` : ''}
        ${stale ? '<div class="ref-stale">输入已更新</div>' : ''}
      </div>
    </div>
  `;
}

function renderVersionThumb(node, version, index){
  if(version.thumb){
    return `<img src="${version.thumb}" alt="${escapeHtml(node.label)}">`;
  }
  return `<div class="ver-copy">${escapeHtml(ellipsis(version.text || node.label, 30))}</div>`;
}

function renderEditor(){
  const project = currentProject();
  const editor = document.getElementById('nodeEditor');
  if(!project || !state.activeNodeId){
    editor.classList.remove('open');
    document.querySelectorAll('[data-node-id]').forEach((element) => element.classList.remove('hl'));
    return;
  }
  const node = getNode(project, state.activeNodeId);
  if(!node){
    editor.classList.remove('open');
    return;
  }
  if(state.expandedMediaNodeId === node.id && (node.kind === 'image' || node.kind === 'video')){
    editor.classList.remove('open');
    document.querySelectorAll('[data-node-id]').forEach((element) => {
      element.classList.toggle('hl', element.dataset.nodeId === state.activeNodeId);
    });
    return;
  }
  if(node.processTag === '洞察'){
    editor.classList.remove('open');
    document.querySelectorAll('[data-node-id]').forEach((element) => {
      element.classList.toggle('hl', element.dataset.nodeId === state.activeNodeId);
    });
    return;
  }
  document.getElementById('neType').textContent = KIND_META[node.kind].label;
  document.getElementById('neType').className = `ne-type ${KIND_META[node.kind].className}`;
  document.getElementById('neTitle').classList.toggle('editable', node.kind === 'image');
  document.getElementById('neTitle').innerHTML = node.kind === 'image'
    ? `<input id="nodeLabelInline" class="ne-title-input" value="${escapeHtml(node.label)}" onclick="event.stopPropagation()" oninput="updateActiveNodeField('label', this.value)">`
    : escapeHtml(node.label);

  const refs = getIncomingRefIds(project, node.id);
  const refsBlock = refs.length ? `
    <div class="ref-block">
      <div class="block-title">输入引用</div>
      <div class="ref-strip">
        ${refs.map((refId) => renderRefItem(project, node, refId)).join('')}
      </div>
    </div>
  ` : '';

  const versionsBlock = node.versions.length ? `
    <div class="ver-block">
      <div class="block-title">版本画廊</div>
      <div class="ver-gallery">
        ${node.versions.map((version, index) => `
          <button class="ver-thumb ${index === node.primaryVersion ? 'primary' : ''}" onclick="setPrimaryVersion('${node.id}', ${index})">
            <div class="ver-frame">
              ${renderVersionThumb(node, version, index)}
              <div class="ver-star">${index === node.primaryVersion ? '★' : '☆'}</div>
            </div>
            <div class="ver-label">v${index + 1}${index === node.primaryVersion ? ' · 主版本' : ''}</div>
          </button>
        `).join('')}
      </div>
    </div>
  ` : '';

  let body = '';
  if(node.kind === 'text'){
    body = `
      ${versionsBlock}
      ${refsBlock}
      <div class="ne-fd">
        <label>节点名称</label>
        <input id="nodeLabel" value="${escapeHtml(node.label)}">
      </div>
      <div class="ne-fd">
        <label>内容文本</label>
        <textarea id="nodeText" rows="6">${escapeHtml(node.content.text || '')}</textarea>
      </div>
      <div class="ne-fd">
        <label>提示词 / 生成指令</label>
        <textarea id="nodePrompt" rows="4">${escapeHtml(node.prompt || '')}</textarea>
      </div>
      <div class="ne-fd">
        <label>模型</label>
        <select id="nodeModel">${renderOptions(MODEL_OPTIONS.text, node.model || MODEL_OPTIONS.text[0])}</select>
      </div>
      <div class="ne-cost">
        <span>生成新版本消耗</span>
        <span>${KIND_META[node.kind].cost} 积分</span>
      </div>
      <div class="editor-actions">
        <button class="btn btn-secondary" onclick="saveActiveNode()">保存设置</button>
        <button class="btn btn-primary" onclick="generateNode('${node.id}')">生成新版本</button>
      </div>
    `;
  }else if(node.kind === 'image'){
    body = `
      ${refsBlock}
      <div class="ne-fd">
        <label>提示词</label>
        <textarea id="nodePrompt" rows="4" oninput="updateActiveNodeField('prompt', this.value)">${escapeHtml(node.prompt || '')}</textarea>
      </div>
      <div class="ne-r2">
        <div class="ne-fd">
          <label>模型</label>
          <select id="nodeModel" onchange="updateActiveNodeField('model', this.value)">${renderOptions(MODEL_OPTIONS.image, node.model || MODEL_OPTIONS.image[0])}</select>
        </div>
        <div class="ne-fd">
          <label>尺寸</label>
          <select id="nodeSize" onchange="updateActiveNodeField('size', this.value)">${renderOptions(SIZE_OPTIONS, node.size || '9:16')}</select>
        </div>
      </div>
      <div class="editor-actions">
        <button class="btn btn-primary" onclick="generateNode('${node.id}')">生成新版本 · ${KIND_META[node.kind].cost} 积分</button>
      </div>
    `;
  }else if(node.kind === 'asset'){
    body = `
      ${refsBlock}
      <div class="ne-fd">
        <label>节点名称</label>
        <input id="nodeLabel" value="${escapeHtml(node.label)}">
      </div>
      <div class="ne-r2">
        <div class="ne-fd">
          <label>资产类型</label>
          <select id="assetType">${renderOptions(['image','video'], node.assetType || 'image')}</select>
        </div>
        <div class="ne-fd">
          <label>展示尺寸</label>
          <select id="nodeSize">${renderOptions(SIZE_OPTIONS, node.size || '9:16')}</select>
        </div>
      </div>
      <div class="ne-fd">
        <label>备注</label>
        <textarea id="nodeText" rows="4">${escapeHtml(node.content.text || '')}</textarea>
      </div>
      <div class="editor-actions">
        <button class="btn btn-secondary" onclick="saveActiveNode()">保存设置</button>
      </div>
    `;
  }else{
    body = `
      ${refsBlock}
      <div class="ne-fd">
        <label>节点名称</label>
        <input id="nodeLabel" value="${escapeHtml(node.label)}">
      </div>
      <div class="ne-fd">
        <label>提示词</label>
        <textarea id="nodePrompt" rows="4">${escapeHtml(node.prompt || '')}</textarea>
      </div>
      <div class="ne-r2">
        <div class="ne-fd">
          <label>模型</label>
          <select id="nodeModel">${renderOptions(MODEL_OPTIONS[node.kind], node.model || MODEL_OPTIONS[node.kind][0])}</select>
        </div>
        <div class="ne-fd">
          <label>尺寸</label>
          <select id="nodeSize">${renderOptions(SIZE_OPTIONS, node.size || '9:16')}</select>
        </div>
      </div>
      ${node.kind === 'video' ? `
        <div class="ne-r2">
          <div class="ne-fd">
            <label>时长</label>
            <select id="nodeDuration">${renderOptions(DURATION_OPTIONS, node.duration || '5s')}</select>
          </div>
          <div class="ne-fd">
            <label>视频模式</label>
            <select id="nodeVideoMode">${renderOptions(VIDEO_MODE_OPTIONS, node.videoMode || 'text-to-video')}</select>
          </div>
        </div>
      ` : ''}
      <div class="ne-cost">
        <span>生成新版本消耗</span>
        <span>${KIND_META[node.kind].cost} 积分</span>
      </div>
      <div class="editor-actions">
        <button class="btn btn-secondary" onclick="saveActiveNode()">保存设置</button>
        <button class="btn btn-primary" onclick="generateNode('${node.id}')">生成新版本</button>
      </div>
    `;
  }

  document.getElementById('neBody').innerHTML = body;
  editor.classList.add('open');
  document.querySelectorAll('[data-node-id]').forEach((element) => {
    element.classList.toggle('hl', element.dataset.nodeId === state.activeNodeId);
  });
  syncNodeEditorPosition();
}

function syncInsightNodeFromDraft(project){
  const insightNode = ensureInsightNode(project);
  insightNode.content.fields.productUrl = project.insightDraft.productUrl;
  insightNode.content.fields.concept = project.insightDraft.concept;
  insightNode.content.fields.language = project.insightDraft.language;
  insightNode.content.fields.size = project.insightDraft.size;
  insightNode.content.fields.productName = project.insightDraft.productName;
  insightNode.content.fields.painPoint = project.insightDraft.painPoint;
  insightNode.content.fields.solution = project.insightDraft.solution;
  return insightNode;
}

function updateInsightFieldFromNode(key, value){
  const project = currentProject();
  if(!project) return;
  project.insightDraft[key] = value;
  const insightNode = syncInsightNodeFromDraft(project);
  bumpNodeRevision(insightNode);
  if(key === 'productName'){
    refreshDirectionOptions(project);
  }
  updateProjectCardMeta(project);
  renderAll();
}

function updateInsightFieldFromEditor(key, value){
  updateInsightFieldFromNode(key, value);
}

function updateActiveNodeField(field, value){
  const project = currentProject();
  const node = getNode(project, state.activeNodeId);
  if(!project || !node || node.processTag === '洞察') return;
  if(field === 'label'){
    node.label = value;
  }else if(field === 'prompt'){
    node.prompt = value;
  }else if(field === 'model'){
    node.model = value;
  }else if(field === 'size'){
    node.size = value;
  }
}

function saveActiveNode(options = {}){
  const project = currentProject();
  const node = getNode(project, state.activeNodeId);
  if(!project || !node) return;
  if(node.processTag === '洞察') return;
  const label = document.getElementById('nodeLabelInline')?.value?.trim() || document.getElementById('nodeLabel')?.value?.trim();
  const prompt = document.getElementById('nodePrompt')?.value ?? node.prompt;
  const model = document.getElementById('nodeModel')?.value ?? node.model;
  const size = document.getElementById('nodeSize')?.value ?? node.size;
  const text = document.getElementById('nodeText')?.value ?? node.content.text;
  const duration = document.getElementById('nodeDuration')?.value ?? node.duration;
  const videoMode = document.getElementById('nodeVideoMode')?.value ?? node.videoMode;
  const assetType = document.getElementById('assetType')?.value ?? node.assetType;
  if(label){
    node.label = label;
  }
  node.prompt = prompt;
  node.model = model;
  node.size = size;
  if(node.kind === 'text' || node.kind === 'asset'){
    node.content.text = text;
    bumpNodeRevision(node);
  }
  if(node.kind === 'video'){
    node.duration = duration;
    node.videoMode = videoMode;
  }
  if(node.kind === 'asset'){
    node.assetType = assetType;
  }
  updateProjectCardMeta(project);
  renderAll();
  if(!options.silent){
    showToast(`已保存 ${node.label} 的设置`);
  }
}

function generateNodeVersion(project, nodeId, options = {}){
  const node = getNode(project, nodeId);
  if(!node || node.kind === 'asset') return;
  const versionNumber = node.versions.length + 1;
  const version = {
    id:versionNumber,
    thumb:(node.kind === 'image' || node.kind === 'video') ? makeVersionThumb(node, versionNumber) : '',
    text:node.kind === 'text' ? `${node.content.text || node.prompt || node.label} · v${versionNumber}` : ''
  };
  node.versions.push(version);
  if(node.versions.length === 1){
    node.primaryVersion = 0;
  }
  node.status = 'done';
  node.revision = versionNumber;
  node.inputVersionMap = Object.fromEntries(getIncomingRefIds(project, node.id).map((refId) => [refId, getNodeVersionNumber(project, refId)]));
  if(!options.silent){
    showToast(`${node.label} 已生成 v${versionNumber}`);
  }
}

function generateNode(nodeId, options = {}){
  const project = currentProject();
  if(!project) return;
  const node = getNode(project, nodeId);
  if(!node || node.kind === 'asset' || (node.kind === 'text' && node.processTag === '洞察')) return;
  if(state.activeNodeId === nodeId){
    saveActiveNode({silent:true});
  }
  generateNodeVersion(project, nodeId, options);
  renderAll();
  if(state.activeNodeId === nodeId){
    requestAnimationFrame(() => {
      const element = document.querySelector(`[data-node-id="${nodeId}"]`);
      if(element){
        positionEditor(element);
      }
    });
  }
}

function batchGenerate(tags){
  const project = currentProject();
  if(!project) return;
  const targets = project.nodes.filter((node) => tags.includes(node.processTag) && (!node.versions.length || hasDirtyInputs(project, node)));
  if(!targets.length){
    showToast('当前没有需要批量生成的节点');
    return;
  }
  targets.forEach((node) => generateNodeVersion(project, node.id, {silent:true}));
  renderAll();
  showToast(`已批量生成 ${targets.length} 个节点`);
}

function setPrimaryVersion(nodeId, index){
  const project = currentProject();
  const node = getNode(project, nodeId);
  if(!project || !node || !node.versions[index]) return;
  if(index !== 0){
    const [selectedVersion] = node.versions.splice(index, 1);
    node.versions.unshift(selectedVersion);
  }
  node.primaryVersion = 0;
  node.revision = getPrimaryVersionId(node);
  state.expandedMediaNodeId = nodeId;
  renderAll();
  showToast(`${node.label} 已切换主版本为 v${getPrimaryVersionId(node)}`);
  requestAnimationFrame(() => {
    const element = document.querySelector(`[data-node-id="${nodeId}"]`);
    if(element){
      positionEditor(element);
    }
  });
}

function openReader(nodeId){
  state.mediaPreview.open = false;
  state.fullscreenReader = {open:true, nodeId, mode:'reading'};
  renderReader();
}

function closeReader(){
  state.fullscreenReader.open = false;
  document.getElementById('readerOverlay').classList.remove('show');
}

function renderReader(){
  const project = currentProject();
  const overlay = document.getElementById('readerOverlay');
  if(!project || !state.fullscreenReader.open){
    overlay.classList.remove('show');
    return;
  }
  const node = getNode(project, state.fullscreenReader.nodeId);
  if(!node){
    overlay.classList.remove('show');
    return;
  }
  overlay.classList.add('show');
  document.getElementById('readerTitle').textContent = node.content.title || node.label;
  document.getElementById('readerIntro').textContent = node.content.intro || node.content.summary || '';
  document.getElementById('readerScenes').innerHTML = (node.content.scenes || []).map((scene) => `
    <div class="reader-scene">
      <div class="reader-scene-title">${escapeHtml(scene.title)}</div>
      <div class="reader-scene-copy">${escapeHtml(scene.desc)}</div>
      <div class="reader-scene-meta">${escapeHtml(scene.meta)}</div>
    </div>
  `).join('');
}

function openMediaPreview(nodeId, versionIndex = null, event){
  event?.stopPropagation?.();
  const project = currentProject();
  const node = getNode(project, nodeId);
  if(!project || !node || !['image','video'].includes(node.kind)) return;
  state.fullscreenReader.open = false;
  state.mediaPreview = {
    open:true,
    nodeId,
    versionIndex:versionIndex ?? node.primaryVersion
  };
  renderMediaPreview();
}

function closeMediaPreview(){
  state.mediaPreview.open = false;
  document.getElementById('mediaPreviewOverlay').classList.remove('show');
}

function renderMediaPreview(){
  const project = currentProject();
  const overlay = document.getElementById('mediaPreviewOverlay');
  if(!project || !state.mediaPreview.open){
    overlay.classList.remove('show');
    return;
  }
  const node = getNode(project, state.mediaPreview.nodeId);
  const version = node?.versions?.[state.mediaPreview.versionIndex ?? node?.primaryVersion ?? 0];
  if(!node || !version){
    overlay.classList.remove('show');
    return;
  }
  overlay.classList.add('show');
  document.getElementById('mediaPreviewKicker').textContent = node.kind === 'video' ? '视频预览' : '图片预览';
  document.getElementById('mediaPreviewTitle').textContent = node.label;
  document.getElementById('mediaPreviewCopy').textContent = `${node.processTag || KIND_META[node.kind].label} · v${version.id || (state.mediaPreview.versionIndex + 1)} · ${node.kind === 'video' ? `${node.duration || '5s'} · ${node.videoMode || 'text-to-video'}` : (node.size || '9:16')}`;
  document.getElementById('mediaPreviewStage').innerHTML = `
    <div class="media-preview-card ${node.kind}">
      <div class="media-preview-frame">
        ${version.thumb ? `<img src="${version.thumb}" alt="${escapeHtml(node.label)}">` : `<div class="media-placeholder media-${node.kind}">${KIND_META[node.kind].icon}</div>`}
        ${node.kind === 'video' ? '<div class="media-preview-play">▶</div>' : ''}
      </div>
      <div class="media-preview-meta">
        <div class="media-preview-kind">
          <span class="kind-pill ${KIND_META[node.kind].className}">${escapeHtml(KIND_META[node.kind].label)}</span>
          <span>${escapeHtml(node.processTag || '自由')}</span>
        </div>
        <div>${escapeHtml(node.kind === 'video' ? (node.prompt || node.subtitle || '') : (node.subtitle || node.prompt || ''))}</div>
      </div>
    </div>
  `;
}

function openEditorPage(){
  const project = currentProject();
  if(project){
    state.editAssetPicker.selectedIds = clone(project.editSelectionIds || []);
  }
  openEditAssetPicker();
}

function closeEditorPage(){
  state.currentView = 'workspace';
  state.editAssetPicker.open = false;
  renderAll();
}

function adjustZoom(delta){
  state.zoom = clampZoom(state.zoom + delta);
  renderZoom();
  scheduleDrawLinks();
}

function adjustZoomAt(delta, clientX, clientY){
  const canvas = document.getElementById('canvas');
  const rect = canvas.getBoundingClientRect();
  const nextZoom = clampZoom(state.zoom + delta);
  if(nextZoom === state.zoom) return;
  const localX = Math.max(0, Math.min(rect.width, clientX - rect.left));
  const localY = Math.max(0, Math.min(rect.height, clientY - rect.top));
  const originX = canvas.scrollLeft + localX;
  const originY = canvas.scrollTop + localY;
  const ratio = nextZoom / state.zoom;
  state.zoom = nextZoom;
  renderZoom();
  canvas.scrollLeft = originX * ratio - localX;
  canvas.scrollTop = originY * ratio - localY;
  scheduleDrawLinks();
}

function resetViewport(){
  state.zoom = 0.62;
  renderZoom();
  document.getElementById('canvas').scrollTo({left:0, top:0, behavior:'smooth'});
  scheduleDrawLinks();
}

function toggleNodeVersions(nodeId, event){
  event?.stopPropagation?.();
  state.expandedMediaNodeId = state.expandedMediaNodeId === nodeId ? null : nodeId;
  renderAll();
}

function openAddMenuAt(clientX, clientY, preferredKind = 'image', context = {}){
  state.addMenuPreferredKind = preferredKind;
  state.addMenuContext = {
    sourceNodeId:context.sourceNodeId || null,
    sourceHandle:context.sourceHandle || null,
    canvasPoint:context.canvasPoint || null
  };
  const menu = document.getElementById('addMenu');
  menu.style.left = `${clientX}px`;
  menu.style.top = `${clientY}px`;
  const sourceNode = context.sourceNodeId ? getNode(currentProject(), context.sourceNodeId) : null;
  document.getElementById('addMenuTitle').textContent = sourceNode
    ? `从 ${sourceNode.label} 创建关联节点`
    : `创建自定义功能节点 · 默认 ${KIND_META[preferredKind].label}`;
  menu.classList.add('open');
}

function showAddMenu(event, preferredKind = 'image'){
  event.stopPropagation();
  openAddMenuAt(event.clientX, event.clientY, preferredKind, {});
}

function closeAddMenu(){
  document.getElementById('addMenu').classList.remove('open');
  state.addMenuContext = {sourceNodeId:null, sourceHandle:null, canvasPoint:null};
}

function inferPreferredKind(node, handle){
  if(!node) return 'image';
  if(node.kind === 'text' && (handle === 'bottom' || handle === 'right')) return 'image';
  if(node.kind === 'image' && (handle === 'bottom' || handle === 'right')) return 'video';
  if(node.kind === 'video' && (handle === 'top' || handle === 'left')) return 'image';
  return 'text';
}

function addFreeNode(kind){
  const project = currentProject();
  if(!project) return;
  const context = state.addMenuContext;
  const customRow = document.getElementById('customNodeList');
  const rowRect = customRow?.getBoundingClientRect?.();
  const rowCanvasPoint = rowRect ? clientToCanvasPoint(rowRect.left, rowRect.top) : {x:0, y:0};
  const targetPoint = context.canvasPoint || {x:0, y:0};
  const count = project.nodes.filter((node) => node.kind === kind && node.flowRole === 'custom').length + 1;
  const node = createBaseNode({
    id:`custom-${kind}-${state.nodeSequence++}`,
    kind,
    flowRole:'custom',
    processTag:kind === 'asset' ? '资产' : '自由',
    section:'custom',
    label:{
      text:`文本节点 ${count}`,
      image:`图片节点 ${count}`,
      video:`视频节点 ${count}`,
      asset:`资产节点 ${count}`
    }[kind],
    subtitle:{
      text:'自由文本输入，可作为下游提示词来源',
      image:'自定义图片参考节点',
      video:'自定义视频生成节点',
      asset:'导入 / 上传的参考素材'
    }[kind],
    prompt:{
      text:'写下故事、结构或镜头说明，作为后续输入。',
      image:'Describe the image content, composition, mood, and camera angle.',
      video:'Describe motion, pacing, shot composition, and emotional beat.',
      asset:'Imported asset reference.'
    }[kind],
    model:kind === 'text' ? MODEL_OPTIONS.text[0] : kind === 'image' ? MODEL_OPTIONS.image[0] : kind === 'video' ? MODEL_OPTIONS.video[0] : MODEL_OPTIONS.asset[0],
    size:currentProject().insightDraft.size || '9:16',
    duration:'5s',
    videoMode:'text-to-video',
    assetType:kind === 'asset' ? 'image' : '',
    content:kind === 'text' || kind === 'asset' ? {text:''} : {},
    x:Math.round(targetPoint.x - rowCanvasPoint.x),
    y:Math.round(targetPoint.y - rowCanvasPoint.y)
  });
  project.nodes.push(node);
  if(context.sourceNodeId){
    if(context.sourceHandle === 'bottom' || context.sourceHandle === 'right'){
      connectNodes(context.sourceNodeId, context.sourceHandle, node.id, {silent:true, preferAutoTarget:true});
    }else{
      connectNodes(node.id, 'right', context.sourceNodeId, {silent:true, forceTargetHandle:'top'});
    }
  }
  project.maxStep = Math.max(project.maxStep, 1);
  if(project.currentStep < 1){
    project.currentStep = 1;
  }
  closeAddMenu();
  renderAll();
  showToast(`已添加 ${node.label}`);
  requestAnimationFrame(() => focusNode(node.id));
}

function getOutputMediaType(node){
  if(node.kind === 'asset'){
    return node.assetType || 'image';
  }
  return node.kind;
}

function getTargetInputProfile(node){
  if(node.kind === 'asset'){
    return {accepts:[]};
  }
  if(node.kind === 'text'){
    return {accepts:['text']};
  }
  if(node.kind === 'image'){
    return {accepts:['text','image']};
  }
  if(node.kind === 'video'){
    return {accepts:node.videoMode === 'image-to-video' ? ['text','image'] : ['text']};
  }
  return {accepts:['text']};
}

function inferTargetHandle(sourceHandle, targetNode){
  if(targetNode.flowRole === 'workflow'){
    return sourceHandle === 'top' || sourceHandle === 'left' ? 'bottom' : 'top';
  }
  const opposite = {top:'bottom', bottom:'top', left:'right', right:'left'};
  return opposite[sourceHandle] || 'left';
}

function isDuplicateEdge(project, source, target){
  return project.edges.some((edge) => edge.source === source && edge.target === target);
}

function validateConnection(project, sourceId, sourceHandle, targetId){
  if(!sourceId || !targetId) return {ok:false, reason:'未找到目标节点'};
  if(sourceId === targetId) return {ok:false, reason:'节点不能连接到自己'};
  if(isDuplicateEdge(project, sourceId, targetId)) return {ok:false, reason:'这条连线已经存在'};
  const sourceNode = getNode(project, sourceId);
  const targetNode = getNode(project, targetId);
  if(!sourceNode || !targetNode) return {ok:false, reason:'节点不存在'};
  if(targetNode.kind === 'asset') return {ok:false, reason:'资产节点只作为输入源，不能作为下游目标'};
  const outputType = getOutputMediaType(sourceNode);
  const profile = getTargetInputProfile(targetNode);
  if(!profile.accepts.includes(outputType)){
    if(targetNode.kind === 'video' && targetNode.videoMode === 'text-to-video' && outputType === 'image'){
      return {ok:false, reason:'目标视频节点当前是“文生视频”模式，不能接入图片节点'};
    }
    return {ok:false, reason:`${KIND_META[targetNode.kind].label} 当前不支持接入 ${KIND_META[outputType]?.label || outputType}`};
  }
  return {ok:true};
}

function connectNodes(sourceId, sourceHandle, targetId, options = {}){
  const project = currentProject();
  if(!project) return false;
  const validation = validateConnection(project, sourceId, sourceHandle, targetId);
  if(!validation.ok){
    if(!options.silent){
      showToast(validation.reason);
    }
    return false;
  }
  const targetNode = getNode(project, targetId);
  const targetHandle = options.forceTargetHandle || inferTargetHandle(sourceHandle, targetNode);
  project.edges.push(createEdge(sourceId, targetId, sourceHandle, targetHandle));
  const node = getNode(project, targetId);
  node.inputVersionMap = {
    ...(node.inputVersionMap || {}),
    [sourceId]:getNodeVersionNumber(project, sourceId)
  };
  renderAll();
  if(!options.silent){
    showToast(`已把 ${getNode(project, sourceId).label} 接到 ${targetNode.label}`);
  }
  return true;
}

function disconnectEdge(edgeId){
  const project = currentProject();
  if(!project) return;
  const edge = project.edges.find((item) => item.id === edgeId);
  if(!edge) return;
  project.edges = project.edges.filter((item) => item.id !== edgeId);
  const targetNode = getNode(project, edge.target);
  if(targetNode?.inputVersionMap){
    delete targetNode.inputVersionMap[edge.source];
  }
  renderAll();
  showToast('已剪断连线');
}

function clientToCanvasPoint(clientX, clientY){
  const scaleRoot = document.getElementById('canvasScale');
  const rect = scaleRoot.getBoundingClientRect();
  return {
    x:(clientX - rect.left) / state.zoom,
    y:(clientY - rect.top) / state.zoom
  };
}

function getNodeElement(nodeId){
  return document.querySelector(`[data-node-id="${nodeId}"]`);
}

function getHandleCenter(nodeId, handle){
  const handleElement = document.querySelector(`[data-node-id="${nodeId}"] .node-handle-${handle}`);
  if(!handleElement){
    return {x:0, y:0};
  }
  const rect = handleElement.getBoundingClientRect();
  return clientToCanvasPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
}

function buildBezierPath(startX, startY, endX, endY, sourceHandle){
  const dx = Math.abs(endX - startX);
  const dy = Math.abs(endY - startY);
  const spread = Math.max(48, Math.max(dx, dy) * 0.35);
  let c1x = startX;
  let c1y = startY;
  let c2x = endX;
  let c2y = endY;
  if(sourceHandle === 'right'){
    c1x += spread;
    c2x -= spread;
  }else if(sourceHandle === 'left'){
    c1x -= spread;
    c2x += spread;
  }else if(sourceHandle === 'bottom'){
    c1y += spread;
    c2y -= spread;
  }else{
    c1y -= spread;
    c2y += spread;
  }
  return `M ${startX} ${startY} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${endX} ${endY}`;
}

function getBezierMidPoint(startX, startY, endX, endY){
  return {
    x:(startX + endX) / 2,
    y:(startY + endY) / 2
  };
}

function clearConnectionTargetHighlight(){
  document.querySelectorAll('.connect-target').forEach((element) => element.classList.remove('connect-target'));
}

function setConnectionTargetHighlight(nodeId){
  clearConnectionTargetHighlight();
  if(!nodeId) return;
  const element = getNodeElement(nodeId);
  if(element){
    element.classList.add('connect-target');
  }
}

function getConnectionTargetAtPoint(clientX, clientY, sourceId){
  const target = document.elementFromPoint(clientX, clientY)?.closest('[data-node-id]');
  const targetId = target?.dataset?.nodeId || null;
  if(!targetId || targetId === sourceId){
    return null;
  }
  return targetId;
}

function startHandleGesture(event, nodeId, handle){
  if(state.spacePressed) return;
  event.preventDefault();
  event.stopPropagation();
  closeAddMenu();
  state.handleGesture = {
    nodeId,
    handle,
    startClientX:event.clientX,
    startClientY:event.clientY,
    moved:false
  };
}

function stopHandleGesture(){
  state.handleGesture = null;
  state.connectionDraft = {
    active:false,
    nodeId:null,
    handle:null,
    startX:0,
    startY:0,
    endX:0,
    endY:0,
    hoverTargetId:null
  };
  clearConnectionTargetHighlight();
  renderAll();
}

function startNodeDrag(event, nodeId){
  if(event.button !== 0) return;
  if(state.spacePressed) return;
  if(event.target.closest('.node-handle')) return;
  const project = currentProject();
  const node = getNode(project, nodeId);
  if(!node || node.flowRole !== 'custom') return;
  state.dragSession = {
    nodeId,
    element:event.currentTarget,
    startX:event.clientX,
    startY:event.clientY,
    baseX:node.x,
    baseY:node.y,
    moved:false
  };
}

function startCanvasPan(event){
  if(event.button !== 0 || shouldIgnoreSpacePan()) return;
  const canPanByBlankDrag = !state.spacePressed && isCanvasBlankPointerTarget(event.target);
  if(!state.spacePressed && !canPanByBlankDrag) return;
  event.preventDefault();
  event.stopPropagation();
  const canvas = document.getElementById('canvas');
  state.canvasPanSession = {
    startClientX:event.clientX,
    startClientY:event.clientY,
    startScrollLeft:canvas.scrollLeft,
    startScrollTop:canvas.scrollTop,
    moved:false
  };
  canvas.classList.add('panning');
}

function handleGlobalPointerMove(event){
  if(state.canvasPanSession){
    const canvas = document.getElementById('canvas');
    const dx = event.clientX - state.canvasPanSession.startClientX;
    const dy = event.clientY - state.canvasPanSession.startClientY;
    if(!state.canvasPanSession.moved && Math.hypot(dx, dy) < 3){
      return;
    }
    state.canvasPanSession.moved = true;
    canvas.scrollLeft = state.canvasPanSession.startScrollLeft - dx;
    canvas.scrollTop = state.canvasPanSession.startScrollTop - dy;
    scheduleDrawLinks();
    return;
  }
  const project = currentProject();
  if(state.dragSession && project){
    const node = getNode(project, state.dragSession.nodeId);
    if(!node) return;
    const nextX = state.dragSession.baseX + (event.clientX - state.dragSession.startX) / state.zoom;
    const nextY = state.dragSession.baseY + (event.clientY - state.dragSession.startY) / state.zoom;
    if(!state.dragSession.moved && Math.hypot(nextX - state.dragSession.baseX, nextY - state.dragSession.baseY) < 4){
      return;
    }
    state.dragSession.moved = true;
    node.x = Math.round(nextX);
    node.y = Math.round(nextY);
    state.dragSession.element.classList.add('dragging');
    state.dragSession.element.style.transform = `translate(${node.x}px, ${node.y}px)`;
    scheduleDrawLinks();
    return;
  }

  if(state.handleGesture){
    const distance = Math.hypot(event.clientX - state.handleGesture.startClientX, event.clientY - state.handleGesture.startClientY);
    if(!state.handleGesture.moved && distance < 5){
      return;
    }
    if(!state.handleGesture.moved){
      const start = getHandleCenter(state.handleGesture.nodeId, state.handleGesture.handle);
      state.handleGesture.moved = true;
      state.connectionDraft.active = true;
      state.connectionDraft.nodeId = state.handleGesture.nodeId;
      state.connectionDraft.handle = state.handleGesture.handle;
      state.connectionDraft.startX = start.x;
      state.connectionDraft.startY = start.y;
    }
    const point = clientToCanvasPoint(event.clientX, event.clientY);
    state.connectionDraft.endX = point.x;
    state.connectionDraft.endY = point.y;
    state.connectionDraft.hoverTargetId = getConnectionTargetAtPoint(event.clientX, event.clientY, state.handleGesture.nodeId);
    setConnectionTargetHighlight(state.connectionDraft.hoverTargetId);
    scheduleDrawLinks();
  }
}

function handleGlobalPointerUp(event){
  if(state.canvasPanSession){
    const canvas = document.getElementById('canvas');
    if(state.canvasPanSession.moved){
      state.dragClickSuppressUntil = performance.now() + 180;
    }
    canvas.classList.remove('panning');
    state.canvasPanSession = null;
    return;
  }
  if(state.dragSession){
    if(state.dragSession.moved){
      state.dragClickSuppressUntil = performance.now() + 180;
    }
    state.dragSession.element.classList.remove('dragging');
    state.dragSession = null;
    scheduleDrawLinks();
    return;
  }
  if(!state.handleGesture) return;

  if(state.handleGesture.moved && state.connectionDraft.active){
    const targetId = getConnectionTargetAtPoint(event.clientX, event.clientY, state.handleGesture.nodeId);
    if(targetId){
      connectNodes(state.handleGesture.nodeId, state.handleGesture.handle, targetId);
    }else{
      showToast('已取消连线');
    }
    stopHandleGesture();
    return;
  }

  const project = currentProject();
  const sourceNode = getNode(project, state.handleGesture.nodeId);
  openAddMenuAt(event.clientX, event.clientY, inferPreferredKind(sourceNode, state.handleGesture.handle), {
    sourceNodeId:state.handleGesture.nodeId,
    sourceHandle:state.handleGesture.handle
  });
  stopHandleGesture();
}

function drawLinks(){
  const project = currentProject();
  const layer = document.getElementById('linksLayer');
  const scaleRoot = document.getElementById('canvasScale');
  if(!project){
    layer.innerHTML = '';
    return;
  }
  const width = Math.max(scaleRoot.scrollWidth, scaleRoot.offsetWidth);
  const height = Math.max(scaleRoot.scrollHeight, scaleRoot.offsetHeight);
  layer.setAttribute('width', width);
  layer.setAttribute('height', height);
  layer.setAttribute('viewBox', `0 0 ${width} ${height}`);
  const paths = [];
  const rootRect = scaleRoot.getBoundingClientRect();

  project.edges.forEach((edge) => {
    const fromEl = getNodeElement(edge.source);
    const toEl = getNodeElement(edge.target);
    if(!fromEl || !toEl || fromEl.offsetParent === null || toEl.offsetParent === null) return;
    const fromHandle = document.querySelector(`[data-node-id="${edge.source}"] .node-handle-${edge.sourceHandle}`);
    const toHandle = document.querySelector(`[data-node-id="${edge.target}"] .node-handle-${edge.targetHandle}`);
    if(!fromHandle || !toHandle) return;
    const fromRect = fromHandle.getBoundingClientRect();
    const toRect = toHandle.getBoundingClientRect();
    const startX = (fromRect.left - rootRect.left + fromRect.width / 2) / state.zoom;
    const startY = (fromRect.top - rootRect.top + fromRect.height / 2) / state.zoom;
    const endX = (toRect.left - rootRect.left + toRect.width / 2) / state.zoom;
    const endY = (toRect.top - rootRect.top + toRect.height / 2) / state.zoom;
    const sourceNode = getNode(project, edge.source);
    const isActiveEdge = state.activeNodeId === edge.source || state.activeNodeId === edge.target;
    const path = buildBezierPath(startX, startY, endX, endY, edge.sourceHandle);
    const midPoint = getBezierMidPoint(startX, startY, endX, endY);
    paths.push(`
      <g class="${isActiveEdge ? 'active-edge-group' : ''}">
        <path class="link-path ${sourceNode.kind}" d="${path}"></path>
        ${isActiveEdge ? `
          <path class="link-path active-glow" d="${path}"></path>
          <path class="link-path active-flow ${sourceNode.kind}" d="${path}"></path>
          <path class="edge-hit" d="${path}"></path>
          <g class="edge-cut-anchor" transform="translate(${midPoint.x}, ${midPoint.y})" onclick="disconnectEdge('${edge.id}')">
            <circle class="edge-cut-ring" r="12"></circle>
            <text class="edge-cut-icon" text-anchor="middle" dominant-baseline="middle">✂</text>
          </g>
        ` : ''}
        <circle class="link-dot" cx="${endX}" cy="${endY}" r="2.6"></circle>
      </g>
    `);
  });

  if(state.connectionDraft.active){
    const targetId = state.connectionDraft.hoverTargetId;
    let endX = state.connectionDraft.endX;
    let endY = state.connectionDraft.endY;
    if(targetId){
      const targetNode = getNode(project, targetId);
      const targetHandle = inferTargetHandle(state.connectionDraft.handle, targetNode);
      const handleCenter = getHandleCenter(targetId, targetHandle);
      endX = handleCenter.x;
      endY = handleCenter.y;
    }
    const path = buildBezierPath(
      state.connectionDraft.startX,
      state.connectionDraft.startY,
      endX,
      endY,
      state.connectionDraft.handle
    );
    paths.push(`
      <path class="link-path draft-glow" d="${path}"></path>
      <path class="link-path draft-core" d="${path}"></path>
    `);
  }

  layer.innerHTML = paths.join('');
}

function scheduleDrawLinks(){
  cancelAnimationFrame(drawLinksFrame);
  drawLinksFrame = requestAnimationFrame(drawLinks);
}

function handleCanvasDblClick(event){
  if(event.target.closest('[data-node-id]')) return;
  const fallback = currentProject()?.currentStep >= 3 ? 'video' : currentProject()?.currentStep >= 1 ? 'image' : 'text';
  openAddMenuAt(event.clientX, event.clientY, fallback, {canvasPoint:clientToCanvasPoint(event.clientX, event.clientY)});
}

function handleCanvasWheel(event){
  if(isInteractiveFieldTarget(event.target) || event.target.closest('[contenteditable="true"]')) return;
  const wantsZoom = event.ctrlKey || event.metaKey;
  if(wantsZoom){
    event.preventDefault();
    const delta = event.deltaY > 0 ? -0.06 : 0.06;
    adjustZoomAt(delta, event.clientX, event.clientY);
    return;
  }
  if(event.currentTarget?.id === 'nodeEditor'){
    event.preventDefault();
    const canvas = document.getElementById('canvas');
    canvas.scrollLeft += event.deltaX;
    canvas.scrollTop += event.deltaY;
    handleCanvasScroll();
  }
}

function handleCanvasScroll(){
  syncNodeEditorPosition();
  scheduleDrawLinks();
}

function handleWindowKeyDown(event){
  if(event.code === 'Escape' && state.mediaPreview.open){
    closeMediaPreview();
    event.preventDefault();
    return;
  }
  if(event.code !== 'Space' || shouldIgnoreSpacePan()) return;
  state.spacePressed = true;
  document.body.classList.add('space-pan');
  event.preventDefault();
}

function handleWindowKeyUp(event){
  if(event.code !== 'Space') return;
  state.spacePressed = false;
  document.body.classList.remove('space-pan');
}

function isCanvasBlankPointerTarget(target){
  return !target?.closest?.('[data-node-id], #nodeEditor, .node-handle, .media-stack-toggle, .media-version-popover, .edge-hit, .edge-cut-anchor, #addMenu');
}

function bindStaticInputs(){
  Object.entries(getInsightFieldMap()).forEach(([id, key]) => {
    const element = document.getElementById(id);
    element.addEventListener('input', (event) => commitInsightInput(id, event.target.value));
    element.addEventListener('change', (event) => commitInsightFieldChange(key, event.target.value));
    element.addEventListener('focus', () => focusNode('wf-insight'));
    element.addEventListener('click', () => focusNode('wf-insight'));
  });
  document.getElementById('insightProductUrl').addEventListener('keydown', handleInsightEnter);
}

document.addEventListener('click', (event) => {
  if(!event.target.closest('#addMenu') && !event.target.closest('.node-handle')){
    closeAddMenu();
  }
  if(!event.target.closest('#nodeEditor') && !event.target.closest('[data-node-id]') && !event.target.closest('.prompt-preview') && !event.target.closest('.node-handle')){
    closeNodeEditor();
  }
  if(state.expandedMediaNodeId && !event.target.closest('.media-stack-toggle') && !event.target.closest('.media-version-popover')){
    state.expandedMediaNodeId = null;
    renderAll();
  }
});

document.getElementById('canvas').addEventListener('dblclick', handleCanvasDblClick);
document.getElementById('canvas').addEventListener('wheel', handleCanvasWheel, {passive:false});
document.getElementById('canvas').addEventListener('pointerdown', startCanvasPan);
document.getElementById('canvas').addEventListener('scroll', handleCanvasScroll);
document.getElementById('nodeEditor').addEventListener('wheel', handleCanvasWheel, {passive:false});
window.addEventListener('resize', () => {
  syncNodeEditorPosition();
  scheduleDrawLinks();
});
window.addEventListener('pointermove', handleGlobalPointerMove);
window.addEventListener('pointerup', handleGlobalPointerUp);
window.addEventListener('keydown', handleWindowKeyDown);
window.addEventListener('keyup', handleWindowKeyUp);

bindStaticInputs();
renderAll();

  Object.assign(window, {
    startNewProject,
    openRecentProject,
    setHomeTab,
    setAssetPrimary,
    goHome,
    toggleStep,
    handleStepFocus,
    handleInsightParse,
    loadMoreDirections,
    enterScriptGeneration,
    confirmDirectionAndAdvance,
    batchGenerate,
    advanceToScene,
    advanceToStoryboard,
    advanceToVideo,
    advanceToEdit,
    openEditorPage,
    adjustZoom,
    resetViewport,
    addFreeNode,
    closeNodeEditor,
    closeReader,
    closeMediaPreview,
    closeEditorPage,
    openProject,
    setAssetSecondary,
    selectDirection,
    focusNode,
    generateNode,
    startHandleGesture,
    updateInsightFieldFromNode,
    startNodeDrag,
    openNode,
    openMediaPreview,
    showAddMenu,
    setPrimaryVersion,
    toggleNodeVersions,
    updateInsightFieldFromEditor,
    saveActiveNode,
    closeEditAssetPicker,
    setEditAssetPickerTab,
    toggleEditAssetSelection,
    confirmEditAssetPicker,
    updateActiveNodeField,
    disconnectEdge
  });
}
