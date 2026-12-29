import{j as e}from"./iframe-BJe2UAbY.js";import{L as p}from"./icon-BgzEs8ps.js";import{S as C,a as f,b as j}from"./sales-channel-header-4FxwpIJg.js";import{B as d}from"./button-BTmM6DoZ.js";import{a as b,f as a}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./createLucideIcon-CHcugZU6.js";import"./trash-Mg0i_OTz.js";import"./plus-BrIU1qCC.js";import"./heart-pwn9Aadt.js";import"./heading-D303JGwl.js";import"./utils-Bk382tBs.js";import"./index-N0acosZN.js";import"./Button-BVeP3l1b.js";import"./useButton-B70ybO0l.js";import"./floating-ui.utils.dom-CcCKGxdF.js";import"./useRenderElement-Dqk3gsYn.js";const g=e.jsx(d,{variant:"ghost",size:"icon-sm","aria-label":"뒤로",children:e.jsx(p,{name:"chevron-left",className:"size-6"})}),h=e.jsx(d,{variant:"ghost",size:"icon-sm","aria-label":"홈",children:e.jsx(p,{name:"house",className:"size-6"})}),l=e.jsx(j,{countLabel:"9+","aria-label":"장바구니, 상품 9개 이상"}),k=e.jsx(d,{variant:"ghost",size:"icon-sm","aria-label":"더보기",children:e.jsx(p,{name:"ellipsis-vertical",className:"size-6"})}),G={title:"Components/S/Sales Channel Header",component:C,tags:["autodocs"],args:{title:"THE LOUNGE",variant:"main",action:e.jsxs(e.Fragment,{children:[l,k]})},decorators:[(s,x)=>e.jsx("div",{style:{maxWidth:x.args.surface==="desktop"?void 0:375},children:e.jsx(s,{})})],parameters:{design:b("5843-6296","Sales Channel Header · 컴포넌트 가이드")}},r={decorators:[s=>e.jsxs("section",{className:"grid justify-items-start gap-3",children:[e.jsx("h3",{className:"font-bold",children:"모바일 메인"}),e.jsx(s,{})]})]},t={args:{variant:"member"}},o={args:{variant:"sub",title:"화면 타이틀",leading:g,action:e.jsxs(e.Fragment,{children:[l,h]})}},n={args:{variant:"checkout",title:"화면 타이틀",leading:g,action:h}};function u({member:s=!1}){return e.jsxs(e.Fragment,{children:[l,e.jsx(f,{member:s})]})}const i={decorators:[s=>e.jsxs("section",{className:"grid justify-items-start gap-3",children:[e.jsx("h3",{className:"font-bold",children:"PC 메인 · 실제 크기 · 좌측 일부"}),e.jsx("div",{className:"w-full max-w-[904px] overflow-hidden",children:e.jsx("div",{className:"w-[1919px]",children:e.jsx(s,{})})})]})],args:{surface:"desktop",action:e.jsx(u,{})}},c={args:{surface:"desktop",action:e.jsx(u,{})}},m={args:{surface:"desktop",variant:"member",action:e.jsx(u,{member:!0})}};r.parameters={...r.parameters,design:a(["5843-6401","모바일 메인"])};t.parameters={...t.parameters,design:a(["5851-15880","모바일 · 회원"])};o.parameters={...o.parameters,design:a(["5851-15895","모바일 · 하위 화면"])};n.parameters={...n.parameters,design:a(["5851-15912","모바일 · 결제"])};i.parameters={...i.parameters,design:a(["5843-6416","PC 메인 · 실제 크기 · 좌측 일부"])};c.parameters={...c.parameters,design:a(["5851-15781","PC · 메인"])};m.parameters={...m.parameters,design:a(["5851-15820","PC · 회원"])};const I=["Default","Member","Sub","Checkout","Desktop","DesktopMain","DesktopMember"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">모바일 메인</h3><Story /></section>]
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "member"
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "sub",
    title: "화면 타이틀",
    leading: back,
    action: <>
        {cart}
        {home}
      </>
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "checkout",
    title: "화면 타이틀",
    leading: back,
    action: home
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">PC 메인 · 실제 크기 · 좌측 일부</h3><div className="w-full max-w-[904px] overflow-hidden"><div className="w-[1919px]"><Story /></div></div></section>],
  args: {
    surface: "desktop",
    action: <DesktopActions />
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "desktop",
    action: <DesktopActions />
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "desktop",
    variant: "member",
    action: <DesktopActions member />
  }
}`,...m.parameters?.docs?.source}}};export{n as Checkout,r as Default,i as Desktop,c as DesktopMain,m as DesktopMember,t as Member,o as Sub,I as __namedExportsOrder,G as default};
