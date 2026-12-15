import{j as e}from"./iframe-Dt9teZ-U.js";import{F as t}from"./floating-button-CSDN96Nr.js";import{L as m}from"./icon-CF2dmgIz.js";import{a as n}from"./figma-design-gKpLZAP4.js";import"./preload-helper-PPVm8Dsz.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-COY7lo_R.js";import"./useButton-BG3h_6WU.js";import"./floating-ui.utils.dom-E3M_1weB.js";import"./useRenderElement-CnG_mxDU.js";import"./createLucideIcon-o7lVLiUF.js";import"./plus-CMoN1yOi.js";import"./heart-DM4Hc0BR.js";const v={title:"Components/F–G/Floating Button",component:t,tags:["autodocs"],parameters:{docs:{description:{component:"화면 하단 오른쪽에 떠 있는 퀵 메뉴·Top·닫기 버튼입니다. 위치와 노출 조건은 화면 틀에서 정합니다."}}}},i=e.jsxs(t,{"aria-haspopup":"menu",children:[e.jsx(m,{name:"plus",size:18}),"퀵 메뉴"]}),p=e.jsx(t,{variant:"outline","aria-label":"맨 위로",children:e.jsx(m,{name:"arrow-up-to-line",size:16})}),c=e.jsx(t,{variant:"surface",size:"icon","aria-label":"퀵 메뉴 닫기",children:e.jsx(m,{name:"x",size:16})}),r={name:"퀵 메뉴",render:()=>i},a={name:"Top",render:()=>p},s={name:"닫기",render:()=>c},o={name:"스크롤 시 함께 노출",render:()=>e.jsxs("div",{className:"grid justify-items-end gap-2",children:[i,p]})};r.parameters={...r.parameters,design:n(["6467-33930","퀵 메뉴 버튼"])};a.parameters={...a.parameters,design:n(["6467-33935","Top 버튼"])};s.parameters={...s.parameters,design:n(["6467-35471","퀵 메뉴 닫기"])};o.parameters={...o.parameters,design:n(["6467-33929","퀵 메뉴 + Top"])};const E=["QuickMenu","Top","Close","Stack"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "퀵 메뉴",
  render: () => quick
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Top",
  render: () => top
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "닫기",
  render: () => close
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "스크롤 시 함께 노출",
  render: () => <div className="grid justify-items-end gap-2">{quick}{top}</div>
}`,...o.parameters?.docs?.source}}};export{s as Close,r as QuickMenu,o as Stack,a as Top,E as __namedExportsOrder,v as default};
