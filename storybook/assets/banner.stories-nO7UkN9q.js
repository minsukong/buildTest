import{j as e}from"./iframe-BJe2UAbY.js";import{B as D,a as r,b as a,c as d,d as A,e as F}from"./banner-BpRRoQy1.js";import{B as E}from"./button-BTmM6DoZ.js";import{a as j,f as l}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./heading-D303JGwl.js";import"./layer-state-Bomi-Miy.js";import"./utils-Bk382tBs.js";import"./indicator-VcBCOV9O.js";import"./icon-BgzEs8ps.js";import"./createLucideIcon-CHcugZU6.js";import"./trash-Mg0i_OTz.js";import"./plus-BrIU1qCC.js";import"./heart-pwn9Aadt.js";import"./swiper-mH7yMa9V.js";/* empty css                  */import"./index-N0acosZN.js";import"./Button-BVeP3l1b.js";import"./useButton-B70ybO0l.js";import"./floating-ui.utils.dom-CcCKGxdF.js";import"./useRenderElement-Dqk3gsYn.js";const K={title:"Components/B/Banner",component:D,tags:["autodocs"],parameters:{design:j("5843-999","Banner · 컴포넌트 가이드"),contentWidth:335},args:{variant:"actions",artwork:e.jsx(A,{kind:"affiliate"}),children:e.jsxs(e.Fragment,{children:["더라운지 ",e.jsx("b",{children:"회원 10명 중 9명"}),"은",e.jsx("br",{}),"제휴카드로 ",e.jsx("b",{children:"라운지를 무료 이용"}),"하고 있어요"]}),actions:e.jsxs(e.Fragment,{children:[e.jsx(E,{variant:"secondary",size:"sm",children:"Button"}),e.jsx(E,{size:"sm",children:"Button"})]})}},i={decorators:[u=>e.jsxs("section",{className:"grid justify-items-start gap-3",children:[e.jsx("h3",{className:"font-bold",children:"CTA형 · 카드 등록 안내 예시"}),e.jsx("p",{className:"text-sm text-muted-foreground",children:"이미지와 안내 문구, 주요 CTA 및 보조 CTA를 배치합니다. 등록 상태는 Personalization에서 관리합니다."}),e.jsx(u,{})]})]},x=e.jsx(D,{variant:"info",heading:"광고 보고 포인트 받기",artwork:e.jsx(A,{kind:"points"}),children:"매일 선물상자 열고 포인트 받아가세요."}),f=[["인천국제공항 라운지 위치","탑승게이트에서 가까운 라운지는 어디?"],["김포국제공항 라운지 위치","출발 전 잠깐 쉬어갈 라운지를 찾아보세요."],["김해국제공항 라운지 위치","국제선 출국장 근처 라운지를 안내해요."]].map(([u,w])=>e.jsx(D,{variant:"info",heading:u,artwork:e.jsx(A,{kind:"location"}),children:w},u)),p={name:"안내형 · 포인트 (한 장)",render:()=>e.jsx(r,{type:"info","aria-label":"포인트 안내",children:x})},m={name:"안내형 · 라운지 위치 (여러 장)",render:()=>e.jsx(r,{type:"info","aria-label":"라운지 위치 안내",children:f})},c={name:"안내형 · 예시 모음",render:()=>e.jsxs("section",{className:"grid gap-4",children:[e.jsx("h3",{className:"font-bold",children:"안내형 · 포인트 / 라운지 위치"}),e.jsx("p",{className:"text-sm",children:'짧은 제목과 보조 설명, 이미지로 정보를 전달합니다. 여러 장이면 BannerSwiper type="info"로 넘기고 번호를 보여 줍니다.'}),e.jsx(r,{type:"info","aria-label":"포인트 안내",children:x}),e.jsx(r,{type:"info","aria-label":"라운지 위치 안내",children:f})]})},h=new URL(""+new URL("banner-hero-lounge-Dvq1bkTH.png",import.meta.url).href,import.meta.url).href,S=new URL(""+new URL("banner-hero-sample-zWq4fbiN.png",import.meta.url).href,import.meta.url).href,g=e.jsxs(e.Fragment,{children:[e.jsx("b",{children:"돌아오는 공항"}),"에서도",e.jsx("br",{}),e.jsx(F,{children:"해외라운지"})," 쉽게 찾기!"]}),b=[{src:new URL(""+new URL("banner-ad-sample-1-yAsQYv88.png",import.meta.url).href,import.meta.url).href,alt:"라운지 이용권 첫 구매 시 10% 캐시백 (최대 3만원)"},{src:new URL(""+new URL("banner-ad-sample-2-D9D3wHGC.png",import.meta.url).href,import.meta.url).href,alt:"공항 라운지 지금 예약하면 2,000P 적립 (선착순 1,000명)"},{src:new URL(""+new URL("banner-ad-sample-3-C2HSq-Iu.png",import.meta.url).href,import.meta.url).href,alt:"해외여행자 보험 가입 고객 전원 라운지 무료 (기간 한정)"}],n={name:"히어로 · 코드형 (배경색 + 글자)",parameters:{contentWidth:"full"},render:()=>e.jsx(r,{type:"hero","aria-label":"이벤트 배너",children:d.map(u=>e.jsx(a,{background:u,accent:"#2169EF",artwork:h,title:g,href:"#"},u))})},C={name:"히어로 · 이미지형 (배너 전체 이미지)",parameters:{contentWidth:"full"},render:()=>e.jsx(r,{type:"hero","aria-label":"이벤트 배너",children:d.map(u=>e.jsx(a,{variant:"image",src:S,alt:"돌아오는 공항에서도 해외라운지 쉽게 찾기!",background:"#D8E4F3",href:"#"},u))})},t={name:"히어로 · 코드형 + 이미지형",parameters:{contentWidth:"full"},render:()=>e.jsxs(r,{type:"hero","aria-label":"이벤트 배너",children:[e.jsx(a,{background:d[0],accent:"#2169EF",artwork:h,title:g}),e.jsx(a,{variant:"image",src:S,alt:"돌아오는 공항에서도 해외라운지 쉽게 찾기!",background:"#D8E4F3"})]})},s={name:"히어로 · 한 장",parameters:{contentWidth:"full"},render:()=>e.jsx(r,{type:"hero",children:e.jsx(a,{background:d[2],accent:"#2169EF",artwork:h,title:g})})},o={name:"광고 · 이미지 여러 장",render:()=>e.jsx(r,{type:"ad","aria-label":"오퍼월 광고",children:b.map(u=>e.jsx(a,{variant:"image",...u,href:"#"},u.src))})},B={name:"광고 · 한 장",render:()=>e.jsx(r,{type:"ad",children:e.jsx(a,{variant:"image",...b[0]})})};i.parameters={...i.parameters,design:l(["5851-4735","버튼이 있는 배너"])};c.parameters={...c.parameters,design:l(["5851-4743","안내 배너"])};for(const u of[n,C,t,s])u.parameters={...u.parameters,design:l(["6435-33629","히어로 배너"])};for(const u of[o,B])u.parameters={...u.parameters,design:l(["6435-33628","광고 배너"])};const V=["Default","Points","Location","InfoExamples","HeroCode","HeroImage","HeroMixed","HeroSingle","Ad","AdSingle"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">CTA형 · 카드 등록 안내 예시</h3><p className="text-sm text-muted-foreground">이미지와 안내 문구, 주요 CTA 및 보조 CTA를 배치합니다. 등록 상태는 Personalization에서 관리합니다.</p><Story /></section>]
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "안내형 · 포인트 (한 장)",
  render: () => <BannerSwiper type="info" aria-label="포인트 안내">{pointsSlide}</BannerSwiper>
}`,...p.parameters?.docs?.source},description:{story:"안내형 · 한 장: 넘길 항목이 없으면 번호와 정지 버튼을 숨깁니다.",...p.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "안내형 · 라운지 위치 (여러 장)",
  render: () => <BannerSwiper type="info" aria-label="라운지 위치 안내">{locationSlides}</BannerSwiper>
}`,...m.parameters?.docs?.source},description:{story:"안내형 · 여러 장: 오른쪽 아래 작은 번호(20px)와 정지 버튼, 자동 넘김 4초(임시).",...m.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "안내형 · 예시 모음",
  render: () => <section className="grid gap-4">
      <h3 className="font-bold">안내형 · 포인트 / 라운지 위치</h3>
      <p className="text-sm">짧은 제목과 보조 설명, 이미지로 정보를 전달합니다. 여러 장이면 BannerSwiper type=&quot;info&quot;로 넘기고 번호를 보여 줍니다.</p>
      <BannerSwiper type="info" aria-label="포인트 안내">{pointsSlide}</BannerSwiper>
      <BannerSwiper type="info" aria-label="라운지 위치 안내">{locationSlides}</BannerSwiper>
    </section>
}`,...c.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "히어로 · 코드형 (배경색 + 글자)",
  parameters: {
    contentWidth: "full"
  },
  render: () => <BannerSwiper type="hero" aria-label="이벤트 배너">
      {bannerHeroBackgrounds.map(background => <BannerSlide key={background} background={background} accent="#2169EF" artwork={heroArtwork} title={heroTitle} href="#" />)}
    </BannerSwiper>
}`,...n.parameters?.docs?.source},description:{story:"히어로 · 코드형: 배경색(운영 콘텐츠 값) + 글자(Pretendard) + 그림. Figma 배경색 5종 예시. 자동 넘김 4초(임시), 정지 버튼.",...n.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "히어로 · 이미지형 (배너 전체 이미지)",
  parameters: {
    contentWidth: "full"
  },
  render: () => <BannerSwiper type="hero" aria-label="이벤트 배너">
      {bannerHeroBackgrounds.map(background => <BannerSlide key={background} variant="image" src={heroImage} alt="돌아오는 공항에서도 해외라운지 쉽게 찾기!" background="#D8E4F3" href="#" />)}
    </BannerSwiper>
}`,...C.parameters?.docs?.source},description:{story:"히어로 · 이미지형: 글자를 포함한 배너 전체를 이미지 한 장으로 넣습니다. 디자인 글꼴이 필요한 배너는 이 방식.",...C.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "히어로 · 코드형 + 이미지형",
  parameters: {
    contentWidth: "full"
  },
  render: () => <BannerSwiper type="hero" aria-label="이벤트 배너">
      <BannerSlide background={bannerHeroBackgrounds[0]} accent="#2169EF" artwork={heroArtwork} title={heroTitle} />
      <BannerSlide variant="image" src={heroImage} alt="돌아오는 공항에서도 해외라운지 쉽게 찾기!" background="#D8E4F3" />
    </BannerSwiper>
}`,...t.parameters?.docs?.source},description:{story:"히어로 · 코드형과 이미지형 섞기",...t.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "히어로 · 한 장",
  parameters: {
    contentWidth: "full"
  },
  render: () => <BannerSwiper type="hero">
      <BannerSlide background={bannerHeroBackgrounds[2]} accent="#2169EF" artwork={heroArtwork} title={heroTitle} />
    </BannerSwiper>
}`,...s.parameters?.docs?.source},description:{story:"히어로 · 한 장이면 번호와 정지 버튼을 숨깁니다.",...s.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "광고 · 이미지 여러 장",
  render: () => <BannerSwiper type="ad" aria-label="오퍼월 광고">
      {adSamples.map(sample => <BannerSlide key={sample.src} variant="image" {...sample} href="#" />)}
    </BannerSwiper>
}`,...o.parameters?.docs?.source},description:{story:"광고(오퍼월): 광고 이미지를 넘기고 AD 표시와 번호를 덧씌웁니다. Figma에 정지 버튼이 없어 자동 넘김은 꺼져 있습니다.",...o.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: "광고 · 한 장",
  render: () => <BannerSwiper type="ad">
      <BannerSlide variant="image" {...adSamples[0]} />
    </BannerSwiper>
}`,...B.parameters?.docs?.source},description:{story:"광고 · 한 장이면 번호를 숨기고 AD 표시만 남깁니다.",...B.parameters?.docs?.description}}};export{o as Ad,B as AdSingle,i as Default,n as HeroCode,C as HeroImage,t as HeroMixed,s as HeroSingle,c as InfoExamples,m as Location,p as Points,V as __namedExportsOrder,K as default};
