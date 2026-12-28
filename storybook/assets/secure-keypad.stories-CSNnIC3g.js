import{j as e,r as d}from"./iframe-mvuPDFBi.js";import{P as t,S as p}from"./secure-keypad-CqzgY3hB.js";import{f as C,a as f}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Bk382tBs.js";import"./icon-Km-n2jwC.js";import"./createLucideIcon-DYf8vGWY.js";import"./trash-By9wMKu6.js";import"./plus-3fc-0hm1.js";import"./heart-DlPQaZEs.js";const y={title:"Components/S/Secure Keypad",tags:["autodocs"],parameters:{design:f("8327-63046","Secure Keypad · 사용 화면"),contentWidth:335,docs:{description:{component:"간편비밀번호 입력 칸과 숫자 키패드입니다. 실제 보안 키패드 연동 방식은 TBD입니다."}}}};function o({action:u,digits:m}){const[c,i]=d.useState("");return e.jsxs("div",{className:"grid justify-items-center gap-8",children:[e.jsx(t,{filled:c.length}),e.jsx(p,{digits:m,action:{label:u,onClick:()=>i("")},onDigit:n=>i(l=>(l+n).slice(0,6)),onDelete:()=>i(n=>n.slice(0,-1)),className:"w-full"})]})}const s={name:"전체삭제 키패드",render:()=>e.jsx(o,{action:"전체삭제"}),parameters:{design:C(["8471-488","전체삭제 키패드"])}},r={name:"재배열 키패드",render:()=>e.jsx(o,{action:"재배열",digits:["7","2","9","4","0","1","8","3","6","5"]})},a={name:"입력 칸 상태",render:()=>e.jsxs("div",{className:"grid justify-items-center gap-6",children:[e.jsx(t,{filled:0}),e.jsx(t,{filled:3}),e.jsx(t,{filled:6,invalid:!0})]})},P=["Default","Shuffle","Slots"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "전체삭제 키패드",
  render: () => <Example action="전체삭제" />,
  parameters: {
    design: figmaDesign(["8471-488", "전체삭제 키패드"])
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "재배열 키패드",
  render: () => <Example action="재배열" digits={["7", "2", "9", "4", "0", "1", "8", "3", "6", "5"]} />
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "입력 칸 상태",
  render: () => <div className="grid justify-items-center gap-6"><PinSlots filled={0} /><PinSlots filled={3} /><PinSlots filled={6} invalid /></div>
}`,...a.parameters?.docs?.source}}};export{s as Default,r as Shuffle,a as Slots,P as __namedExportsOrder,y as default};
