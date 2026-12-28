import{j as e}from"./iframe-mvuPDFBi.js";import{L as m}from"./icon-Km-n2jwC.js";import{S as g}from"./spinner-Cqwh4FWL.js";import{B as a}from"./badge-CR-_sCF-.js";import{a as p,f as c}from"./figma-design-r11OZ9PX.js";import{A as u}from"./arrow-up-right-BI3pVN6Y.js";import"./preload-helper-PPVm8Dsz.js";import"./createLucideIcon-DYf8vGWY.js";import"./trash-By9wMKu6.js";import"./plus-3fc-0hm1.js";import"./heart-DlPQaZEs.js";import"./utils-Bk382tBs.js";import"./index-N0acosZN.js";import"./useRenderElement-TZDNAfox.js";const A={id:"components-badge",title:"Components/B/Badge",component:a,tags:["autodocs"],args:{children:"안내"},parameters:{design:p("5843-906","Badge · 컴포넌트 가이드")}},r={render:()=>e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs(a,{variant:"secondary",children:[e.jsx(m,{name:"badge-check","aria-hidden":!0}),"Verified"]}),e.jsxs(a,{variant:"outline",children:["Bookmark",e.jsx(m,{name:"bookmark","aria-hidden":!0})]})]})},o={args:{variant:"secondary"}},i={args:{variant:"destructive",children:"사용 중지"}},d={args:{variant:"outline"}},s={render:()=>e.jsxs("div",{className:"flex gap-2",children:[e.jsxs(a,{variant:"destructive",children:[e.jsx(g,{size:"xs"}),"삭제 중"]}),e.jsxs(a,{variant:"secondary",children:["생성 중",e.jsx(g,{size:"xs"})]})]})},n={render:()=>e.jsxs(a,{render:e.jsx("a",{href:"#badge-link"}),children:["링크 열기",e.jsx(u,{})]})},t={render:()=>e.jsxs("div",{className:"flex gap-2",children:[e.jsx(a,{className:"bg-[#e7f1ff] text-[#085691]",children:"파랑"}),e.jsx(a,{className:"bg-[#eaf6ec] text-[#285d33]",children:"초록"}),e.jsx(a,{className:"bg-[#f0f9ff] text-[#0369a1]",children:"하늘색"}),e.jsx(a,{className:"bg-[#faf5ff] text-[#7e22ce]",children:"보라"}),e.jsx(a,{className:"bg-[#fdefec] text-[#8a240f]",children:"빨강"})]})};r.parameters={...r.parameters,design:c(["5843-980","With icon"])};s.parameters={...s.parameters,design:c(["5851-4709","스피너 포함"])};n.parameters={...n.parameters,design:c(["5851-4715","링크"])};t.parameters={...t.parameters,design:c(["5851-4724","사용자 지정 색상"])};const L=["Default","Secondary","Destructive","Outline","WithSpinner","Link","CustomColors"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-2"><Badge variant="secondary"><LoungeIcon name="badge-check" aria-hidden />Verified</Badge><Badge variant="outline">Bookmark<LoungeIcon name="bookmark" aria-hidden /></Badge></div>
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary"
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "destructive",
    children: "사용 중지"
  }
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "outline"
  }
}`,...d.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex gap-2"><Badge variant="destructive"><Spinner size="xs" />삭제 중</Badge><Badge variant="secondary">생성 중<Spinner size="xs" /></Badge></div>
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <Badge render={<a href="#badge-link" />}>링크 열기<ArrowUpRight /></Badge>
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex gap-2"><Badge className="bg-[#e7f1ff] text-[#085691]">파랑</Badge>
    <Badge className="bg-[#eaf6ec] text-[#285d33]">초록</Badge>
    <Badge className="bg-[#f0f9ff] text-[#0369a1]">하늘색</Badge>
    <Badge className="bg-[#faf5ff] text-[#7e22ce]">보라</Badge>
    <Badge className="bg-[#fdefec] text-[#8a240f]">빨강</Badge></div>
}`,...t.parameters?.docs?.source}}};export{t as CustomColors,r as Default,i as Destructive,n as Link,d as Outline,o as Secondary,s as WithSpinner,L as __namedExportsOrder,A as default};
