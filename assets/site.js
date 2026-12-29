(() => {
  const translations = {
    "Main navigation": "主导航",
    "Projects": "项目",
    "About": "关于",
    "Contact": "联系",
    "Artists": "艺术家",
    "Commissioned by": "委约方",
    "Photography": "摄影",
    "Artist websites": "艺术家个人网站",
    "Toronto, Canada": "加拿大，多伦多",
    "For exhibitions, commissions and collaborations": "展览、委约与合作洽询",
    "Wearable sound sculpture": "可穿戴声音雕塑",
    "Toronto waterfront": "多伦多湖滨",
    "Photography by Kaijie Liu": "摄影 Kaijie Liu",
    "What does polluted air sound like?": "被污染的空气听起来是什么样的？",
    "Helmet, tubing and portable CALM sensor": "头盔、软管与 CALM 便携式传感器",
    "The relay": "骑行接力",
    "← Projects": "← 项目",
    "Fragments of Autonomy →": "自主性的碎片 →",
    "BrAde on the Toronto waterfront": "多伦多湖滨的 BrAde 骑行现场",
    "York University & OCAD University": "约克大学与安大略艺术设计大学",
    "Toronto, 12 December 2026": "多伦多，2026 年 12 月 12 日",
    "BrAde is a wearable sound sculpture for cyclists. As a rider moves through Toronto, a portable sensor measures air pollution. The readings become live music that people on the street can hear as the bicycle passes.": "BrAde 是一件为骑行者设计的可穿戴声音雕塑。骑行者穿过多伦多的街道，随身携带的传感器沿途测量空气污染水平。读数实时转化为音乐，自行车驶过时，街边的行人也能听见。",
    "Each rider’s sensor gives one voice to the music. When cyclists ride together, the voices overlap. As they spread out, a listener on the sidewalk hears them pass one by one.": "每位骑行者的传感器都对应一个声部。大家并行时，声音交叠在一起。队伍拉开距离后，站在人行道上的人就能听见一个个声部依次经过。",
    "Coils of translucent medical tubing wrap around a helmet and a soft pack. The tubes shift in the wind as the cyclist pedals. In the relay, the instrument passes from one rider to the next, each listening to a different stretch of the city.": "半透明的医用软管盘绕在头盔和软包上，骑行时随风摆动。接力过程中，骑行者将这件乐器传给下一位，每个人都听到城市里不同路段的声音。",
    "On 12 December 2026, riders set out from East Bayfront in Toronto and followed the waterfront towards the Leslie Street Spit.": "2026 年 12 月 12 日，骑行队伍从多伦多的 East Bayfront 出发，沿湖岸向 Leslie Street Spit 骑行。",
    "A cyclist wearing BrAde leads a group along a Toronto waterfront trail.": "穿戴 BrAde 的骑行者带领队伍沿多伦多湖滨小径前行。",
    "Translucent tubes loop over the rider’s helmet and down their back.": "半透明软管绕过骑行者的头盔，垂向背部。",
    "A sensor in a clear pouch and two flared tubes mounted on the handlebars.": "透明袋里的传感器和固定在车把上的两个喇叭口。",
    "Seen from above, cyclists and their long shadows cross a waterfront path.": "从空中俯瞰，骑行者和长长的影子穿过湖滨小道。",
    "Antiphōnon is a Toronto-based artist duo formed by Kathy H. Zhou and Ailin Dong. Their participatory installations bring different voices into conversation through sound, textiles, moving images and public performance.": "Antiphōnon 是由 Kathy H. Zhou 与 Ailin Dong 在多伦多组成的艺术家双人组合。她们以声音、织物、动态影像和公共表演创作参与式装置，让不同的声音彼此回应。",
    "Projects — Antiphōnon": "项目 — Antiphōnon",
    "About — Antiphōnon": "关于 — Antiphōnon",
    "Contact — Antiphōnon": "联系 — Antiphōnon",
    "Fragments of Autonomy — Antiphōnon": "自主性的碎片 — Antiphōnon",
    "Made for": "这件装置为",
    ", the installation stages three tensions of shared public life: Safety and Freedom, Now and Future, Culture and Utility.": "而作，呈现了公共生活中的三组张力，分别是安全与自由、当下与未来、文化与效用。",
    "Skip to content": "跳转到正文",
    "Video installation": "录像装置",
    "Fragments of Autonomy: The Dystopian Altarpiece": "自主性的碎片：反乌托邦祭坛画",
    "Six-channel video installation": "六频道影像装置",
    "Year": "年份",
    "Format": "形式",
    "Location": "地点",
    "With": "合作",
    "Installation view, Dupont Rail Gallery, 2026": "Dupont Rail Gallery 展览现场，2026",
    "Six symbolic figures — the Eye, the Ship, the Garden, the Seed, the Book and the Stamp — form paired visual dialogues. The work brings cultural and theoretical references, fictional world-building documents and the lived testimony of young people into relation.": "六个象征性形象——眼睛、船、花园、种子、书与印章——构成成对的视觉对话。作品将文化与理论参照、虚构的世界构建文档，以及年轻人的亲身叙述并置起来。",
    "New media artist and researcher working across textiles, robotics, interactive systems and installation. Her practice explores identity, wayfaring and liminality.": "新媒体艺术家与研究者，创作涉及纺织、机器人、交互系统与装置。她的实践探索身份、行旅与阈限状态。",
    "Interdisciplinary artist and researcher working across painting, printmaking, soft sculpture, participatory design and critical game worlds.": "跨学科艺术家与研究者，创作涉及绘画、版画、软雕塑、参与式设计与批判性游戏世界。",
    "Toronto": "多伦多",
    "Next": "下一个",
    "Previous": "上一个"
  };
  const root = document.documentElement;
  const toggle = document.querySelector('[data-language-toggle]');
  const title = document.title;
  const updates = [];
  // Remember the original English strings so language changes are reversible.
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const current = node;
    const english = current.nodeValue;
    const key = english.trim();
    if (Object.hasOwn(translations, key)) {
      const chinese = english.replace(key, translations[key]);
      updates.push(zh => { current.nodeValue = zh ? chinese : english; });
    }
  }
  for (const attr of ['alt', 'aria-label']) {
    document.querySelectorAll('[' + attr + ']').forEach(element => {
      const english = element.getAttribute(attr);
      if (Object.hasOwn(translations, english)) {
        updates.push(zh => element.setAttribute(attr, zh ? translations[english] : english));
      }
    });
  }
  function render(zh) {
    root.lang = zh ? 'zh-CN' : 'en';
    document.body.classList.toggle('is-chinese', zh);
    document.title = zh && translations[title] || title;
    updates.forEach(update => update(zh));
    toggle.textContent = zh ? 'EN' : '中文';
    toggle.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
  }
  let zh = false;
  try { zh = localStorage.getItem('antiphonon-language') === 'zh'; } catch {}
  toggle.addEventListener('click', () => {
    zh = !zh;
    try { localStorage.setItem('antiphonon-language', zh ? 'zh' : 'en'); } catch {}
    render(zh);
  });
  document.getElementById('year').textContent = new Date().getFullYear();
  render(zh);
})();
