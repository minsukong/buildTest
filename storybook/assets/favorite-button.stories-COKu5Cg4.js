import{j as s}from"./iframe-BJe2UAbY.js";import{F as o}from"./favorite-button-DFDSqeVG.js";import{a as n,f as a}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Bk382tBs.js";import"./heart-pwn9Aadt.js";import"./createLucideIcon-CHcugZU6.js";const{fn:m}=__STORYBOOK_MODULE_TEST__,f={title:"Components/F–G/Favorite Button",component:o,tags:["autodocs"],args:{label:"전세계 라운지 이용권",onPressedChange:m()},decorators:[t=>s.jsx("div",{className:"inline-grid size-16 place-items-center rounded-md bg-foreground/40",children:s.jsx(t,{})})],parameters:{design:n("6435-32895","찜 버튼 · 메인 구성 요소 참고"),docs:{description:{component:"상품 사진 위에 올리는 찜 버튼입니다. 기본은 흰 선 하트, 누르면 빨간 채움 하트로 바뀝니다. 찜 저장은 사용하는 화면에서 onPressedChange로 연결합니다."}}}},e={name:"기본"},r={name:"선택",args:{defaultPressed:!0}};e.parameters={...e.parameters,design:a(["6644-18115","찜 버튼 · default"])};r.parameters={...r.parameters,design:a(["6644-18117","찜 버튼 · selected"])};const _=["Default","Selected"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "기본"
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "선택",
  args: {
    defaultPressed: true
  }
}`,...r.parameters?.docs?.source}}};export{e as Default,r as Selected,_ as __namedExportsOrder,f as default};
