import{j as e}from"./iframe-mvuPDFBi.js";import{L as u}from"./icon-Km-n2jwC.js";import{H as a,a as r,b as H}from"./header-0dvuPROY.js";import{a as S,f as p}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./createLucideIcon-DYf8vGWY.js";import"./trash-By9wMKu6.js";import"./plus-3fc-0hm1.js";import"./heart-DlPQaZEs.js";import"./heading-B6jf9Z7_.js";import"./utils-Bk382tBs.js";import"./button-D65gMDHJ.js";import"./index-N0acosZN.js";import"./Button-l3ZTOwYb.js";import"./useButton-Cqh5Oigy.js";import"./floating-ui.utils.dom-CsWCMhL8.js";import"./useRenderElement-TZDNAfox.js";const I={title:"Components/H–I/Header",tags:["autodocs"],parameters:{design:S("5843-3609","Header · 컴포넌트 가이드"),contentWidth:375,docs:{description:{component:"앱 화면 상단에서 서비스나 화면 제목과 탐색 동작을 보여줍니다."}}}},t=e.jsxs(e.Fragment,{children:[e.jsx(r,{icon:"search",label:"검색"}),e.jsx(r,{icon:"bell",unread:!0,label:"새 알림"})]}),g=e.jsx("button",{type:"button","aria-label":"뒤로",className:"-me-1 grid size-6 place-items-center rounded-sm focus-visible:ring-2",children:e.jsx(u,{name:"chevron-left","aria-hidden":!0,className:"size-6"})}),s={render:()=>e.jsx("div",{className:"w-full",children:e.jsx(a,{variant:"main",title:"THE LOUNGE",action:e.jsxs(e.Fragment,{children:[t,e.jsx(r,{icon:"cart",label:"장바구니"}),e.jsx(r,{icon:"qr",label:"보유 이용권 1개",count:1})]})})})},v=e.jsx(a,{variant:"main",title:"THE LOUNGE",action:e.jsxs(e.Fragment,{children:[t,e.jsx(r,{icon:"cart",label:"장바구니"}),e.jsx(r,{icon:"qr",label:"보유 이용권 1개",count:1})]})}),b=e.jsx(a,{title:"전체 메뉴",action:e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button","aria-label":"설정",className:"grid size-6 place-items-center rounded-sm focus-visible:ring-2",children:e.jsx(u,{name:"settings","aria-hidden":!0,className:"size-6"})}),t]})}),x=e.jsx(a,{title:"페이지 제목",action:t}),j=e.jsx(a,{title:"페이지 제목",leading:g,action:t}),f=e.jsx(a,{title:"페이지 제목",leading:g}),h=e.jsx(a,{variant:"guest",title:"THE LOUNGE",action:e.jsxs(e.Fragment,{children:[e.jsx(H,{children:"주문조회"}),e.jsx(r,{icon:"search",label:"검색"}),e.jsx(r,{icon:"cart",label:"장바구니"})]})}),o=T=>e.jsx("div",{className:"w-full",children:T}),n={render:()=>e.jsxs("div",{className:"grid w-full gap-4",children:[v,b,x,j,f,h]})},i={name:"Type=All Menu",render:()=>o(b)},c={name:"Type=Sub",render:()=>o(x)},m={name:"Type=Sub 2Depth",render:()=>o(j)},l={name:"Type=Login",render:()=>o(f)},d={name:"Type=Guest Order Lookup",render:()=>o(h)};s.parameters={...s.parameters,design:p(["5843-3813","Header"])};n.parameters={...n.parameters,design:p(["5851-11876","헤더 · 사용 예시"])};const _=["Default","Types","AllMenu","Sub","Sub2Depth","Login","GuestOrderLookup"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-full">
  <Header variant="main" title="THE LOUNGE" action={<>{actions}<HeaderAction icon="cart" label="장바구니" /><HeaderAction icon="qr" label="보유 이용권 1개" count={1} /></>} />
</div>
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <div className="grid w-full gap-4">{main}{allMenu}{sub}{sub2Depth}{login}{guest}</div>
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Type=All Menu",
  render: () => frame(allMenu)
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Type=Sub",
  render: () => frame(sub)
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Type=Sub 2Depth",
  render: () => frame(sub2Depth)
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Type=Login",
  render: () => frame(login)
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Type=Guest Order Lookup",
  render: () => frame(guest)
}`,...d.parameters?.docs?.source}}};export{i as AllMenu,s as Default,d as GuestOrderLookup,l as Login,c as Sub,m as Sub2Depth,n as Types,_ as __namedExportsOrder,I as default};
