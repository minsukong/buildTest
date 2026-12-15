import{j as e}from"./iframe-Dt9teZ-U.js";import{B as l}from"./bottom-menu-Bk7I0W1N.js";import{H as m}from"./header-C8OYmDis.js";import{L as u}from"./icon-CF2dmgIz.js";import{a as n}from"./figma-design-gKpLZAP4.js";import{A as d}from"./app-device-frame-CCTKnYOB.js";import{A as p}from"./app-layout-DYpRwMKw.js";import{M as f,m as g}from"./main-header-CdBzzkeK.js";import{Q as h}from"./quick-menu-vEun_-cj.js";const{within:i}=__STORYBOOK_MODULE_TEST__,b=e.jsx(f,{currentMenu:g[0].href,ticketCount:1,unread:!0}),x=e.jsx(m,{title:"Title",leading:e.jsx("button",{type:"button","aria-label":"뒤로",className:"-me-1 grid size-6 place-items-center rounded-sm focus-visible:ring-2",children:e.jsx(u,{name:"chevron-left",className:"size-6"})})}),_=e.jsx(l,{items:[{label:"홈",href:"#home",kind:"home",current:!0},{label:"사용처 탐색",href:"#locations",kind:"locations"},{label:"이용권 구매",href:"#ticket",kind:"ticket"},{label:"마이",href:"#account",kind:"account"},{label:"전체 메뉴",href:"#more",kind:"more"}]}),B=e.jsx("div",{className:"grid h-[59.5rem] place-items-start justify-center bg-border pt-60 text-lg font-bold text-muted-foreground",children:"Contents Area"}),C={title:"Features/공통/화면 틀",component:p,parameters:{layout:"fullscreen",docs:{description:{component:"헤더 고정 · 본문 스크롤 · 하단 고정 화면 틀입니다. 본문을 스크롤하면 Top 버튼이 나타납니다(노출 기준 거리 TBD)."}}},decorators:[a=>e.jsx(d,{children:e.jsx(a,{})})],args:{header:b,footer:_,floating:e.jsx(h,{}),children:B,className:"h-full supports-[height:100dvh]:h-full"}},c=async({canvasElement:a})=>{const s=i(a).getByRole("main");s.scrollTo({top:200}),s.dispatchEvent(new Event("scroll")),await i(a).findByRole("button",{name:"맨 위로"})},r={name:"메인 · 기본"},t={name:"메인 · 스크롤",play:c},o={name:"서브 · 스크롤",args:{header:x,footer:void 0,floating:void 0},play:c};r.parameters={...r.parameters,design:n(["6467-33907","메인 · 기본"])};t.parameters={...t.parameters,design:n(["6467-33919","메인 · 스크롤"])};o.parameters={...o.parameters,design:n(["6467-33941","서브 · 스크롤"])};const j=["MainDefault","MainScroll","SubScroll"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "메인 · 기본"
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "메인 · 스크롤",
  play: scrollContent
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "서브 · 스크롤",
  args: {
    header: subHeader,
    footer: undefined,
    floating: undefined
  },
  play: scrollContent
}`,...o.parameters?.docs?.source}}};const O=Object.freeze(Object.defineProperty({__proto__:null,MainDefault:r,MainScroll:t,SubScroll:o,__namedExportsOrder:j,default:C},Symbol.toStringTag,{value:"Module"}));export{O as _};
