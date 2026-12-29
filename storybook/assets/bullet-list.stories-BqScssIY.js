import{j as r}from"./iframe-BJe2UAbY.js";import{B as t}from"./bullet-list-BFSz5wdV.js";import{a as o}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Bk382tBs.js";const p={title:"Components/B/Bullet List",tags:["autodocs"],parameters:{design:o("7996-54594","Bullet List · 사용 화면"),contentWidth:335,docs:{description:{component:"안내·유의사항을 글머리표로 보여 줍니다. dot은 일반 안내, dash는 하위 설명입니다."}}}},a=["인천, 김포, 김해공항에 위치한 국제선 제휴 라운지만 이용 가능합니다.","라운지 이용시간은 각 라운지의 규정에 따릅니다."],e={name:"점",render:()=>r.jsx(t,{items:a})},s={name:"짧은 줄",render:()=>r.jsx(t,{marker:"dash",items:a})},u=["Default","Dash"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "점",
  render: () => <BulletList items={items} />
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "짧은 줄",
  render: () => <BulletList marker="dash" items={items} />
}`,...s.parameters?.docs?.source}}};export{s as Dash,e as Default,u as __namedExportsOrder,p as default};
