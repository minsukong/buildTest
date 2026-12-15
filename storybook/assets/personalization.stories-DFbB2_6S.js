import{j as e}from"./iframe-BJCqelJP.js";import{n as w}from"./image-BLEzALVa.js";import{B as y}from"./button-CngJ0eIi.js";import{L as B,A as S}from"./icon-7KJnBoKV.js";import{P as f}from"./personalization-B0vIdPpo.js";import{f as j,a as g}from"./figma-design-gKpLZAP4.js";import{D}from"./download-DpbOCO_q.js";import"./preload-helper-PPVm8Dsz.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-M5LAZHLR.js";import"./useButton-C-SipVnp.js";import"./floating-ui.utils.dom-fdL_FqU1.js";import"./useRenderElement-By3d2Hn_.js";import"./createLucideIcon-C3odZqhd.js";import"./plus-CD7IFxFx.js";import"./heart-Kwl8QMjs.js";import"./swiper-BT8uOtha.js";/* empty css                  */import"./indicator--nLGLBDu.js";import"./banner-CSFhfidx.js";import"./heading-DAj8qREB.js";const{fn:c}=__STORYBOOK_MODULE_TEST__,r=[{id:"sh",name:"신한카드 The BEST-F (SKYPASS)",image:new URL(""+new URL("card-sh-best-CNrdyfMt.png",import.meta.url).href,import.meta.url).href,allowance:"회수 제한 없음",uses:"사용 5회",cta:"전세계 라운지 받기",ctaIcon:"download"},{id:"samsung",name:"메리어트 본보이 더 프레스티지™ 삼성카드",image:new URL(""+new URL("card-marriott-cv_O9oT8.png",import.meta.url).href,import.meta.url).href,allowance:"월 6회 / 연 12회",uses:"사용 3회",cta:"이용권 보기",ctaIcon:"arrow"},{id:"woori",name:"우리카드 다이너스클럽 포인트",image:new URL(""+new URL("card-diners-SHEnuy69.png",import.meta.url).href,import.meta.url).href,allowance:"월 6회 / 연 12회",uses:"사용 3회",cta:"이용권 받기",ctaIcon:"download"}].map(({image:a,cta:p,ctaIcon:x,...h})=>({...h,artwork:e.jsx(w,{unoptimized:!0,width:68,height:107,src:a,alt:""}),action:e.jsxs(y,{size:"xs",variant:"outline",className:"w-full justify-between bg-muted/50 text-sm",children:[e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx(B,{name:"ticket",size:18,"aria-hidden":!0,className:"text-primary"}),p]}),x==="download"?e.jsx(D,{"aria-hidden":!0}):e.jsx(S,{"aria-hidden":!0})]})})),l={passenger:"GIL DONG HONG",passLabel:"BOARDING PASS",countdown:"여행 D-7",date:"2026.10.01 14:00",flight:"OZ745",from:"ICN 인천",to:"MEL 멜버른",details:[{label:"출발",value:"T1"},{label:"체크인카운터",value:"H"},{label:"출국장",value:"3번"},{label:"탑승구",value:"(-)"}]},C={...l,tone:"today",countdown:"여행 D-day",details:[{label:"출발",value:"T2"},{label:"체크인카운터",value:"H"},{label:"출국장",value:"3번"},{label:"탑승구",value:"222"}]},t={name:"출발 당일",args:{cards:r,journey:C}},Y={title:"Components/P–R/Personalization",component:f,tags:["autodocs"],args:{onAddCard:c(),onAddJourney:c(),onDiscoverCards:c()},parameters:{design:j("6166-15038","Personalization · 컴포넌트 가이드"),contentWidth:335}},m={},u={args:{cards:r}},d={args:{cards:r,journey:l}},n={args:{cards:r,journey:l,esim:{title:"더라운지 eSIM",remaining:"4.5GB 남음",total:"10GB",fraction:.45,updated:"29초전 업데이트",onRefresh:c()}}};function i({title:a,...p}){return e.jsxs("div",{className:"grid w-[var(--storybook-content-width,335px)] max-w-full shrink-0 gap-3",children:[e.jsx("h3",{className:"font-bold",children:a}),e.jsx(f,{...p})]})}const s={parameters:{contentWidth:335,contentWidthLayout:"columns"},render:a=>e.jsxs("div",{className:"flex w-max flex-wrap gap-6",children:[e.jsx(i,{...a,title:"로그인 · 미등록"}),e.jsx(i,{...a,title:"카드 등록 후",cards:r})]})},o={parameters:{contentWidth:335,contentWidthLayout:"columns"},render:a=>e.jsxs("div",{className:"flex w-max flex-wrap gap-6",children:[e.jsx(i,{...a,title:"여정 등록 후",cards:r,journey:l}),e.jsx(i,{...a,title:"출발 당일",cards:r,journey:C}),e.jsx(i,{...a,...n.args,title:"eSIM 등록 후"})]})};s.parameters={...s.parameters,design:g(["6166-15115","홈 적용 예시 1"])};o.parameters={...o.parameters,design:g(["6166-15232","홈 적용 예시 2"])};t.parameters={...t.parameters,design:g(["6958-29051","출발 당일 탑승권"])};const Z=["JourneyToday","Default","CardRegistered","JourneyRegistered","EsimRegistered","CardStates","JourneyStates"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "출발 당일",
  args: {
    cards,
    journey: departureDay
  }
}`,...t.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    cards
  }
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    cards,
    journey
  }
}`,...d.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    cards,
    journey,
    esim: {
      title: "더라운지 eSIM",
      remaining: "4.5GB 남음",
      total: "10GB",
      fraction: 0.45,
      updated: "29초전 업데이트",
      onRefresh: fn()
    }
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: {
    contentWidth: 335,
    contentWidthLayout: "columns"
  },
  render: args => <div className="flex w-max flex-wrap gap-6">
    <HomeState {...args} title="로그인 · 미등록" />
    <HomeState {...args} title="카드 등록 후" cards={cards} />
  </div>
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  parameters: {
    contentWidth: 335,
    contentWidthLayout: "columns"
  },
  render: args => <div className="flex w-max flex-wrap gap-6">
    <HomeState {...args} title="여정 등록 후" cards={cards} journey={journey} />
    <HomeState {...args} title="출발 당일" cards={cards} journey={departureDay} />
    <HomeState {...args} {...EsimRegistered.args} title="eSIM 등록 후" />
  </div>
}`,...o.parameters?.docs?.source}}};export{u as CardRegistered,s as CardStates,m as Default,n as EsimRegistered,d as JourneyRegistered,o as JourneyStates,t as JourneyToday,Z as __namedExportsOrder,Y as default};
