import{j as s,r as i}from"./iframe-mvuPDFBi.js";import{Q as u}from"./quantity-stepper-CcbeCsSE.js";import{f as n,a as c}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Bk382tBs.js";import"./icon-Km-n2jwC.js";import"./createLucideIcon-DYf8vGWY.js";import"./trash-By9wMKu6.js";import"./plus-3fc-0hm1.js";import"./heart-DlPQaZEs.js";const B={title:"Components/P–R/Quantity Stepper",tags:["autodocs"],parameters:{design:c("7996-55188","Quantity Stepper · 사용 화면"),contentWidth:335,docs:{description:{component:"수량을 하나씩 늘리고 줄입니다. 최소·최대에 닿으면 그쪽 버튼이 꺼집니다."}}}};function t(m){const[o,p]=i.useState(1);return s.jsx(u,{label:"매수",value:o,onChange:p,...m})}const e={name:"기본 40px",render:()=>s.jsx(t,{}),parameters:{design:n(["8427-12235","기본 40px"])}},r={name:"작은 크기 32px",render:()=>s.jsx(t,{size:"sm"})},a={name:"수량 제한",render:()=>s.jsx(t,{max:1}),parameters:{design:n(["8427-12235","수량 제한"])}},Q=["Default","Small","Limited"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "기본 40px",
  render: () => <Example />,
  parameters: {
    design: figmaDesign(["8427-12235", "기본 40px"])
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "작은 크기 32px",
  render: () => <Example size="sm" />
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "수량 제한",
  render: () => <Example max={1} />,
  parameters: {
    design: figmaDesign(["8427-12235", "수량 제한"])
  }
}`,...a.parameters?.docs?.source}}};export{e as Default,a as Limited,r as Small,Q as __namedExportsOrder,B as default};
