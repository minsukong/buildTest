import{j as e}from"./iframe-BMOFWW1G.js";import{n as y}from"./image-DjRSTb2V.js";import{a as g}from"./home-media-C5EBvdK-.js";import{B as S}from"./button-Dkno9CyF.js";import{L as j,A as w}from"./icon-BMzbuAxn.js";import{P as x}from"./personalization-DZug791-.js";import{f as D,a as C}from"./figma-design-gKpLZAP4.js";import{D as v}from"./download-Dv8bNzTM.js";import"./preload-helper-PPVm8Dsz.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-Ck2r-KRL.js";import"./useButton-BSibgcKL.js";import"./floating-ui.utils.dom-dn0MnhOD.js";import"./useRenderElement-D3ATE0Qj.js";import"./createLucideIcon-DeU_-GEf.js";import"./plus-CXtrf8o8.js";import"./heart-P_Q7JTAu.js";import"./swiper-DhP_5Tj4.js";/* empty css                  */import"./indicator-DJls-b9N.js";import"./banner-BDKJu-pM.js";import"./heading-DoiijCd-.js";import"./layer-state-Oa2CCCOa.js";const{fn:c}=__STORYBOOK_MODULE_TEST__,r=[{id:"sh",name:"신한카드 The BEST-F (SKYPASS)",image:g.shinhan,allowance:"회수 제한 없음",uses:"사용 5회",cta:"전세계 라운지 받기",ctaIcon:"download"},{id:"samsung",name:"메리어트 본보이 더 프레스티지™ 삼성카드",image:g.marriott,allowance:"월 6회 / 연 12회",uses:"사용 3회",cta:"이용권 보기",ctaIcon:"arrow"},{id:"woori",name:"우리카드 다이너스클럽 포인트",image:g.diners,allowance:"월 6회 / 연 12회",uses:"사용 3회",cta:"이용권 받기",ctaIcon:"download"}].map(({image:a,cta:p,ctaIcon:h,...B})=>({...B,artwork:e.jsx(y,{unoptimized:!0,width:68,height:107,src:a,alt:""}),action:e.jsxs(S,{size:"xs",variant:"outline",className:"w-full justify-between bg-muted/50 text-sm",children:[e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx(j,{name:"ticket",size:18,"aria-hidden":!0,className:"text-primary"}),p]}),h==="download"?e.jsx(v,{"aria-hidden":!0}):e.jsx(w,{"aria-hidden":!0})]})})),l={passenger:"GIL DONG HONG",passLabel:"BOARDING PASS",countdown:"여행 D-7",date:"2026.10.01 14:00",flight:"OZ745",from:"ICN 인천",to:"MEL 멜버른",details:[{label:"출발",value:"T1"},{label:"체크인카운터",value:"H"},{label:"출국장",value:"3번"},{label:"탑승구",value:"(-)"}]},f={...l,tone:"today",countdown:"여행 D-day",details:[{label:"출발",value:"T2"},{label:"체크인카운터",value:"H"},{label:"출국장",value:"3번"},{label:"탑승구",value:"222"}]},t={name:"출발 당일",args:{cards:r,journey:f}},Q={title:"Components/P–R/Personalization",component:x,tags:["autodocs"],args:{onAddCard:c(),onAddJourney:c(),onDiscoverCards:c()},parameters:{design:D("6166-15038","Personalization · 컴포넌트 가이드"),contentWidth:335}},m={},d={args:{cards:r}},u={args:{cards:r,journey:l}},n={args:{cards:r,journey:l,esim:{title:"더라운지 eSIM",remaining:"4.5GB 남음",total:"10GB",fraction:.45,updated:"29초전 업데이트",onRefresh:c()}}};function i({title:a,...p}){return e.jsxs("div",{className:"grid w-[var(--storybook-content-width,335px)] max-w-full shrink-0 gap-3",children:[e.jsx("h3",{className:"font-bold",children:a}),e.jsx(x,{...p})]})}const s={parameters:{contentWidth:335,contentWidthLayout:"columns"},render:a=>e.jsxs("div",{className:"flex w-max flex-wrap gap-6",children:[e.jsx(i,{...a,title:"로그인 · 미등록"}),e.jsx(i,{...a,title:"카드 등록 후",cards:r})]})},o={parameters:{contentWidth:335,contentWidthLayout:"columns"},render:a=>e.jsxs("div",{className:"flex w-max flex-wrap gap-6",children:[e.jsx(i,{...a,title:"여정 등록 후",cards:r,journey:l}),e.jsx(i,{...a,title:"출발 당일",cards:r,journey:f}),e.jsx(i,{...a,...n.args,title:"eSIM 등록 후"})]})};s.parameters={...s.parameters,design:C(["6166-15115","홈 적용 예시 1"])};o.parameters={...o.parameters,design:C(["6166-15232","홈 적용 예시 2"])};t.parameters={...t.parameters,design:C(["6958-29051","출발 당일 탑승권"])};const V=["JourneyToday","Default","CardRegistered","JourneyRegistered","EsimRegistered","CardStates","JourneyStates"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "출발 당일",
  args: {
    cards,
    journey: departureDay
  }
}`,...t.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    cards
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    cards,
    journey
  }
}`,...u.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};export{d as CardRegistered,s as CardStates,m as Default,n as EsimRegistered,u as JourneyRegistered,o as JourneyStates,t as JourneyToday,V as __namedExportsOrder,Q as default};
