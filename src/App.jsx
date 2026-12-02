import { useState } from 'react'
import './App.css'

const valorantGalleryPath = (platform, type, fileName) => `/assets/valorant-gallery/${platform}/${type}/${encodeURIComponent(fileName)}`

const valorantGallery = [
  {
    id: 'douyin-content', title: '抖音 · 播放量案例',
    images: ['2.5万播放.jpg', '2.7万播放.jpg', '3.9万播放.jpg', '5.8万播放.jpg', '9.1万播放.jpg', '9.5万播放.jpg', '10.0万播放.jpg', '11.0万播放.jpg', '12.3万播放.jpg', '17.1万播放.jpg', '18.5万播放.jpg', '32.5万播放.jpg'].map((fileName) => ({ src: valorantGalleryPath('douyin', 'content', fileName), label: fileName.replace('.jpg', '') })),
  },
  {
    id: 'douyin-data', title: '抖音 · 单条与账号后台数据',
    images: ['2.5万播放各项数据图.png', '2.7万播放各项数据图.png', '3.9万播放各项数据图.png', '5.8万播放各项数据图.png', '9.1万播放各项数据图.png', '9.5万播放各项数据图.png', '10.0万播放数据详情.png', '11.0万播放各项数据图.png', '12.3万播放各项数据图.png', '17.1万播放各项数据图.png', '18.5万播放各项数据图.png', '32.5万播放各项数据图.png', '后台数据1.png', '后台数据2.png', '后台数据3.png', '后台数据4.png', '后台数据5.png', '后台数据6.png', '后台数据7.png', '爆款准星系列后台数据.png'].map((fileName) => ({ src: valorantGalleryPath('douyin', 'data', fileName), label: fileName.replace('.png', '') })),
  },
  {
    id: 'kuaishou-content', title: '快手 · 播放量案例',
    images: ['1.1万播放.jpg', '1.2万播放.jpg', '3.5万播放.jpg', '4.2万播放.jpg', '5.9万播放.jpg', '8.4万播放.jpg', '9.5万播放.jpg', '28.1万播放.jpg'].map((fileName) => ({ src: valorantGalleryPath('kuaishou', 'content', fileName), label: fileName.replace('.jpg', '') })),
  },
  {
    id: 'kuaishou-data', title: '快手 · 单条后台数据',
    images: ['1.1万播放各项数据.png', '1.2万播放各项数据.png', '3.5万播放各项数据.png', '4.2万播放各项数据.png', '5.9万播放各项数据.png', '8.4万播放各项数据.png', '9.5万播放各项数据.png', '28.1万播放各项数据.png'].map((fileName) => ({ src: valorantGalleryPath('kuaishou', 'data', fileName), label: fileName.replace('.png', '') })),
  },
  {
    id: 'xiaohongshu-data', title: '小红书 · 账号后台数据',
    images: [{ src: valorantGalleryPath('xiaohongshu', 'data', '小红书账号后台.png'), label: '小红书账号后台' }],
  },
]

const aiCreationPath = '/assets/ai-creation'
const aiVideo = (file, label) => ({
  src: `${aiCreationPath}/${file}.mp4`,
  poster: `${aiCreationPath}/${file}.jpg`,
  label,
})

const projects = [
  {
    id: 'ai-creation',
    number: '01',
    title: 'AI 创作',
    subtitle: '为 AI 产品海外增长制作的社媒视频广告',
    category: '海外增长 · 广告创意',
    cover: `${aiCreationPath}/one-dollar-heist.jpg`,
    results: ['1 美元广告系列', 'AI 梦核创意广告'],
    description: '面向海外社媒用户，用不同的创意形式展示 AI 视频生成能做出什么。',
    videoSections: [
      {
        title: '1 美元广告系列',
        eyebrow: 'WHAT CAN $1 MAKE?',
        description: '把「1 美元能生成多长的视频？」变成一组广告创意。以 Seedance 2.5 Flash 为例，25 秒指生成的创意正片时长，片头和片尾另计。',
        videos: [
          aiVideo('life-photo-studio', '人生照相馆'),
          aiVideo('one-dollar-heist', '一美元劫案'),
          aiVideo('budget-funeral', '预算的葬礼'),
        ],
      },
      {
        title: 'AI 梦核创意广告',
        eyebrow: 'AI DREAMCORE',
        description: '用梦核风格探索 AI 视频广告的另一种表达：从熟悉的场景出发，营造若即若离的梦境感。',
        videos: [aiVideo('dreamcore', '梦核')],
      },
    ],
  },
  {
    id: 'valorant',
    number: '02',
    title: '无畏契约账号运营',
    subtitle: '以玩家痛点驱动的游戏内容增长',
    category: '游戏内容运营',
    cover: '/assets/valorant-cover.jpg',
    results: ['32.5 万+ 单条播放', '2.2 万+ 账号获赞', '14 条抖音破万'],
    description: '独立负责选题、脚本、剪辑、发布及数据复盘，以“准星分享”等高需求栏目建立稳定爆款内容供给，并持续验证不同平台的内容偏好。',
    responsibilities: ['从用户高频问题与社区热点中提炼选题', '独立完成短视频剪辑、包装与发布', '持续复盘抖音、快手平台数据并优化分发策略'],
    links: [
      { label: '查看抖音账号', url: 'https://v.douyin.com/IIHqs_KHlHk/' },
      { label: '查看快手账号', url: 'https://v.kuaishou.com/KwSIPwtw' },
    ],
    gallerySections: valorantGallery,
  },
  {
    id: 'rongrong',
    number: '03',
    title: '绒绒旧巷 AIGC IP',
    subtitle: '让原创角色在内容里持续生长',
    category: 'AIGC 内容创作',
    cover: '/assets/rongrong-cover.png',
    results: ['2 条热点内容互动 100+', '3 条热门脚本', '单条脚本获赞 200+'],
    description: '参与原创 IP 的早期人物设定与内容搭建，围绕角色化、剧情化表达完成漫画脚本、热点短视频与 AI 动漫内容生产。',
    responsibilities: ['整理人物设定集，参与内容方向搭建', '拆解热点并产出漫画与动态漫脚本', '独立完成部分 AI 视觉生成、内容包装与视频制作'],
    links: [
      { label: '查看抖音账号', url: 'https://v.douyin.com/7K54eDXSphA/' },
      { label: '查看小红书主页', url: 'https://xhslink.cn/o/5TIRb0I1Drf' },
    ],
    videos: [
      { src: '/assets/rongrong-ep01.mp4', poster: '/assets/rongrong-cover.png', label: 'AIGC 动漫 · Episode 01' },
      { src: '/assets/rongrong-ep02.mp4', poster: '/assets/rongrong-cover.png', label: 'AIGC 动漫 · Episode 02' },
      { src: '/assets/rongrong-ep03.mp4', poster: '/assets/rongrong-cover.png', label: 'AIGC 动漫 · Episode 03' },
      { src: '/assets/rongrong-ep04.mp4', poster: '/assets/rongrong-cover.png', label: 'AIGC 动漫 · Episode 04' },
    ],
    images: [
      { src: '/assets/rongrong-cover.png', label: 'AI 动漫代表画面' },
      { src: '/assets/rongrong-comic.png', label: '四格漫画内容' },
      { src: '/assets/rongrong-comic-134.png', label: '134 赞四宫格漫画' },
      { src: '/assets/rongrong-comic-190.png', label: '190 赞四格漫画' },
      { src: '/assets/rongrong-xiaohongshu.png', label: '小红书热点内容' },
      { src: '/assets/rongrong-xiaohongshu-2.png', label: '小红书互动数据' },
      { src: '/assets/rongrong-douyin-hot.png', label: '抖音热点内容数据' },
    ],
  },
  {
    id: 'meituan',
    number: '04',
    title: '美团 AI 产品社媒运营',
    subtitle: '用内容让 AI 功能变得可感知',
    category: '产品社媒运营',
    cover: '/assets/meituan-bilibili.png',
    results: ['3 条视频播放 1 万+', '8 条图文互动 1000+', 'CPE 低至 0.92'],
    description: '围绕 AI 写作产品，负责 B 站功能解析、热点趣味内容与 AI 动态漫策划；同时运营小红书账号，推进产品种草与流量引导。',
    responsibilities: ['策划并制作多平台社媒内容', '独立运营小红书“写手人设”账号', '参与素人投放策略优化与数据监测'],
    links: [
      { label: '查看 B 站账号', url: 'https://space.bilibili.com/3546565822122536?spm_id_from=333.337.0.0' },
      { label: '查看小红书主页', url: 'https://xhslink.cn/o/1PTKUW6fPkP' },
    ],
    images: [
      { src: '/assets/meituan-bilibili.png', label: 'B 站内容数据' },
      { src: '/assets/meituan-bilibili-2.jpg', label: 'B 站案例图 02' },
      { src: '/assets/meituan-bilibili-3.jpg', label: 'B 站案例图 03' },
      { src: '/assets/meituan-xhs-1.png', label: '小红书账号数据' },
      { src: '/assets/meituan-xhs-2.png', label: '小红书内容数据' },
    ],
  },
  {
    id: 'shuidi',
    number: '05',
    title: '水滴保险口播优化',
    subtitle: '让信息密度与用户停留共同提升',
    category: '短视频内容优化',
    cover: '/assets/shuidi-data-1.png',
    results: ['2 条互动 2000+', '2 条互动 400+', '周均产出 7–8 条'],
    description: '负责保险类口播短视频的脚本拆解、内容包装、节奏优化与后期剪辑，通过更清晰的信息结构优化用户观看体验。',
    responsibilities: ['拆解口播脚本，重组信息优先级', '优化包装、节奏和用户停留节点', '响应投放需求并稳定完成高频内容制作'],
    images: [
      { src: '/assets/shuidi-data-1.png', label: '数据成果 01' },
      { src: '/assets/shuidi-data-2.png', label: '数据成果 02' },
    ],
  },
]

const skills = [
  ['内容策略', '用户痛点挖掘 · 选题策划 · 栏目化运营'],
  ['内容生产', '脚本撰写 · 短视频剪辑 · AI 视觉与动态漫'],
  ['增长复盘', '多平台分发 · 数据分析 · 投放效果复盘'],
]

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>
}

function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const selectedProjectVideos = selectedProject?.videos ?? (selectedProject?.video ? [selectedProject.video] : [])
  const videoSections = selectedProject?.videoSections ?? (selectedProjectVideos.length ? [{
    title: 'AIGC 动漫合集',
    eyebrow: 'AIGC ANIMATION',
    description: `现已收录 ${selectedProjectVideos.length} 期内容，可直接播放查看角色设定、剧情演绎与动态漫成片效果。`,
    videos: selectedProjectVideos,
  }] : [])

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="张紫琪作品集首页">
          Z. QI <i /> PORTFOLIO
        </a>
        <nav aria-label="页面导航">
          <button onClick={() => scrollTo('about')}>关于我</button>
          <button onClick={() => scrollTo('work')}>作品案例</button>
          <button onClick={() => scrollTo('contact')}>联系</button>
        </nav>
      </header>

      <section className="hero section" id="top">
        <div className="hero-copy">
          <p className="eyebrow">CONTENT OPERATOR · AIGC CREATOR</p>
          <h1>基于用户洞察<br /><span>产出有传播力的内容。</span></h1>
          <p className="intro">张紫琪，专注于游戏、AI 产品与 IP 内容运营。<br />从策略到制作、从发布到复盘，持续让内容产生真实增长。</p>
          <div className="hero-actions">
            <button className="button primary" onClick={() => scrollTo('work')}>查看案例 <ArrowIcon /></button>
            <a className="button secondary" href="mailto:isiris7@163.com">联系我 <ArrowIcon /></a>
          </div>
        </div>
        <div className="portrait-frame">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="portrait-backdrop" />
          <img src="/assets/portrait-cutout-v3.png" alt="张紫琪" className="portrait" />
          <div className="availability"><span /> OPEN TO CONNECT</div>
        </div>
        <div className="hero-facts hero-profile" aria-label="个人信息与内容定位">
          <div><strong>邮箱：isiris7@163.com</strong><span>欢迎通过邮件联系我</span></div>
          <div className="profile-statement"><strong>百万级播放量账号，多平台持续产出爆款。</strong><span>游戏内容 · AIGC 创作 · 产品社媒运营</span></div>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / ABOUT</p>
          <h2>内容运营，也是一种<br />理解人的能力。</h2>
        </div>
        <div className="about-copy">
          <p>我相信好的内容不是对热点的追随，而是从明确的受众画像出发，找到那些尚未被充分回应的细节痛点。</p>
          <p>在腾讯、美团等内容实践中，我逐步建立了从选题策划、内容制作到数据复盘的完整链路，也把 AI 工具融入日常生产流程。</p>
          <div className="education">
            <div><span>2024 — 2027</span><b>武汉大学</b><em>戏剧与影视 · 硕士在读</em></div>
            <div><span>2020 — 2024</span><b>黄冈师范学院</b><em>广播电视编导 · 本科</em></div>
          </div>
        </div>
      </section>

      <section className="strengths section">
        <div className="section-heading compact">
          <p className="eyebrow">02 / STRENGTHS</p>
          <h2>我的工作方法</h2>
        </div>
        <div className="skill-grid">
          {skills.map(([name, detail], index) => (
            <article className="skill-card" key={name}>
              <span>0{index + 1}</span>
              <h3>{name}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section work" id="work">
        <div className="work-head">
          <div>
            <p className="eyebrow">03 / SELECTED WORK</p>
            <h2>精选项目案例</h2>
          </div>
          <p>以内容为起点，以结果为证明。</p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <button className="project-visual" onClick={() => setSelectedProject(project)} aria-label={`查看${project.title}详情`}>
                <img src={project.cover} alt="" />
                <span className="open-mark"><ArrowIcon /></span>
              </button>
              <div className="project-info">
                <div className="project-meta"><span>{project.number}</span><span>{project.category}</span></div>
                <h3>{project.title}</h3>
                <p>{project.subtitle}</p>
                <div className="result-row">
                  {project.results.slice(0, 2).map((result) => <span key={result}>{result}</span>)}
                </div>
                <button className="text-button" onClick={() => setSelectedProject(project)}>查看项目详情 <ArrowIcon /></button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section experience">
        <div className="section-heading compact">
          <p className="eyebrow">04 / EXPERIENCE</p>
          <h2>持续在真实业务中学习</h2>
        </div>
        <div className="timeline">
          <div><span>2026.03 — 至今</span><b>腾讯 · 光子工作室</b><p>消费互联网营销 / 内容运营</p></div>
          <div><span>2025.12 — 2026.03</span><b>多比特信息科技</b><p>游戏广告编导</p></div>
          <div><span>2025.08 — 2025.11</span><b>美团</b><p>AI 产品社媒运营实习生</p></div>
          <div><span>2025.05 — 2025.08</span><b>水滴互联</b><p>短视频剪辑实习生</p></div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <p className="eyebrow">05 / CONTACT</p>
        <h2>期待和你一起，<br /><span>做出被看见的内容。</span></h2>
        <a className="contact-mail" href="mailto:isiris7@163.com">isiris7@163.com <ArrowIcon /></a>
        <p className="location">BASED IN SHANGHAI · AVAILABLE FOR OPPORTUNITIES</p>
      </section>

      <footer><span>© 2026 ZIQI ZHANG</span><span>CONTENT / AI / GROWTH</span></footer>

      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelectedProject(null)}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="关闭项目详情">×</button>
            <div className="modal-title"><p className="eyebrow">{selectedProject.number} / {selectedProject.category}</p><h2 id="modal-title">{selectedProject.title}</h2><p>{selectedProject.description}</p></div>
            {selectedProject.responsibilities && (
              <div className="modal-body">
                <div><h3>我的职责</h3><ul>{selectedProject.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></div>
                <div><h3>核心结果</h3><div className="modal-results">{selectedProject.results.map((result) => <span key={result}>{result}</span>)}</div></div>
              </div>
            )}
            {selectedProject.links && (
              <div className="project-links" aria-label="项目账号链接">
                {selectedProject.links.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label} <ArrowIcon /></a>)}
              </div>
            )}
            {videoSections.map((section) => (
              <section className="video-showcase" aria-label={section.title} key={section.title}>
                <div className="video-showcase-copy"><p className="eyebrow">{section.eyebrow}</p><h3>{section.title}</h3><p>{section.description}</p></div>
                <div className="video-grid">
                  {section.videos.map((video) => (
                    <article className="video-card" key={video.src}>
                      <video controls playsInline preload="none" poster={video.poster} aria-label={video.label}>
                        <source src={video.src} type="video/mp4" />
                        你的浏览器暂不支持视频播放。
                      </video>
                      <p>{video.label}</p>
                    </article>
                  ))}
                </div>
              </section>
            ))}
            {selectedProject.gallerySections ? (
              <section className="project-gallery-sections" aria-label="无畏契约完整案例与数据图集">
                <div className="gallery-intro"><p className="eyebrow">COMPLETE GALLERY</p><h3>作品与数据图集</h3><p>按平台与素材类型整理，点击任意图片可查看原图详情。</p></div>
                {selectedProject.gallerySections.map((section) => (
                  <section className="gallery-section" key={section.id}>
                    <div className="gallery-section-head"><h4>{section.title}</h4><span>{section.images.length} 张</span></div>
                    <div className="gallery gallery-dense" aria-label={`${section.title}，点击查看图片详情`}>
                      {section.images.map((image) => (
                        <button className="gallery-item" key={image.src} onClick={() => setSelectedImage({ ...image, projectTitle: selectedProject.title })}>
                          <figure><img src={image.src} alt={`${selectedProject.title}：${image.label}`} /><figcaption>{image.label}<span>点击放大 ↗</span></figcaption></figure>
                        </button>
                      ))}
                    </div>
                  </section>
                ))}
              </section>
            ) : selectedProject.images?.length > 0 && (
              <div className="gallery" aria-label="点击查看图片详情">
                {selectedProject.images.map((image) => (
                  <button className="gallery-item" key={image.src} onClick={() => setSelectedImage({ ...image, projectTitle: selectedProject.title })}>
                    <figure><img src={image.src} alt={`${selectedProject.title}：${image.label}`} /><figcaption>{image.label}<span>点击放大 ↗</span></figcaption></figure>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {selectedImage && (
        <div className="image-lightbox" role="presentation" onMouseDown={() => setSelectedImage(null)}>
          <section className="image-viewer" role="dialog" aria-modal="true" aria-label={`${selectedImage.projectTitle}：${selectedImage.label}`} onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedImage(null)} aria-label="关闭图片详情">×</button>
            <img src={selectedImage.src} alt={`${selectedImage.projectTitle}：${selectedImage.label}`} />
            <p>{selectedImage.projectTitle} · {selectedImage.label}</p>
          </section>
        </div>
      )}
    </main>
  )
}

export default App
