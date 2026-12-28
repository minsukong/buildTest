import{j as r}from"./iframe-mvuPDFBi.js";import{n as C}from"./image-CMwlupF8.js";import{P as a,a as D}from"./product-display-CKa7HaMY.js";import{B as h}from"./button-D65gMDHJ.js";import{f as e,a as f}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./use-countdown-25x1xuB-.js";import"./heading-B6jf9Z7_.js";import"./utils-Bk382tBs.js";import"./icon-Km-n2jwC.js";import"./createLucideIcon-DYf8vGWY.js";import"./trash-By9wMKu6.js";import"./plus-3fc-0hm1.js";import"./heart-DlPQaZEs.js";import"./index-N0acosZN.js";import"./Button-l3ZTOwYb.js";import"./useButton-Cqh5Oigy.js";import"./floating-ui.utils.dom-CsWCMhL8.js";import"./useRenderElement-TZDNAfox.js";const A=new URL(""+new URL("lounge-product-CCoRorFv.jpg",import.meta.url).href,import.meta.url).href,i={title:"Components/P–R/Product Display",component:a,tags:["autodocs"],args:{name:"국내 공항 라운지 이용권",subtitle:"인천/김포/김해공항 라운지 이용",image:r.jsx(C,{unoptimized:!0,width:363,height:197,src:A,alt:""}),price:38e3,originalPrice:6e4,discount:"37%",priceAlign:"end"},parameters:{design:f("5843-5660","Product Display · 컴포넌트 가이드"),contentWidth:363}},s={decorators:[l=>r.jsxs("section",{className:"grid justify-items-start gap-3",children:[r.jsx("h3",{className:"font-bold",children:"리스트형"}),r.jsx(l,{})]})]},t={args:{variant:"hero",originalPrice:void 0}},n={args:{variant:"grid",className:"max-w-[10.40625rem]"}},o={args:{action:r.jsx(h,{children:"구매하기"})}},c={name:"회색 바탕 위 카드",render:()=>r.jsxs("div",{className:"grid gap-4 bg-sidebar p-5",children:[r.jsx(a,{...i.args,variant:"list",appearance:"card",priceAlign:"start"}),r.jsx(a,{...i.args,variant:"hero",appearance:"card",priceAlign:"start"})]}),parameters:{design:e(["8363-68017","회색 바탕 위 카드"])}},p={name:"타임딜",render:()=>r.jsx(a,{...i.args,variant:"hero",appearance:"card",priceAlign:"start",dealSeconds:19937}),parameters:{design:e(["8363-68017","타임딜"])}},m={name:"판매 예정",render:()=>r.jsx(a,{...i.args,variant:"hero",appearance:"card",priceAlign:"start",status:{deal:!0,eyebrow:"Coming Soon!",title:"매주 월요일 오전 10시"}}),parameters:{design:e(["8427-38777","판매 예정"])}},u={name:"타임딜 종료",render:()=>r.jsx(a,{...i.args,variant:"hero",appearance:"card",priceAlign:"start",status:{title:"타임딜 종료"}}),parameters:{design:e(["8427-38786","타임딜 종료"])}},d={name:"품절",render:()=>r.jsx(a,{...i.args,variant:"hero",appearance:"card",priceAlign:"start",status:{title:"SOLD OUT"}}),parameters:{design:e(["8427-38790","품절"])}},g={name:"가격만",render:()=>r.jsx(D,{price:38e3,originalPrice:6e4,discount:"37%",size:"lg"}),parameters:{design:e(["8192-44411","가격만"])}};s.parameters={...s.parameters,design:e(["5843-5738","리스트형"])};t.parameters={...t.parameters,design:e(["5851-14987","유형 · 강조 카드"])};n.parameters={...n.parameters,design:e(["5851-15000","유형 · 기본 그리드"])};const W=["Default","Hero","Grid","WithAction","Card","TimeDeal","ComingSoon","Ended","SoldOut","Price"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">리스트형</h3><Story /></section>]
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "hero",
    originalPrice: undefined
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "grid",
    className: "max-w-[10.40625rem]"
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    action: <Button>구매하기</Button>
  }
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "회색 바탕 위 카드",
  render: () => <div className="grid gap-4 bg-sidebar p-5"><ProductDisplay {...meta.args} variant="list" appearance="card" priceAlign="start" /><ProductDisplay {...meta.args} variant="hero" appearance="card" priceAlign="start" /></div>,
  parameters: {
    design: figmaDesign(["8363-68017", "회색 바탕 위 카드"])
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "타임딜",
  render: () => <ProductDisplay {...meta.args} variant="hero" appearance="card" priceAlign="start" dealSeconds={19937} />,
  parameters: {
    design: figmaDesign(["8363-68017", "타임딜"])
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "판매 예정",
  render: () => <ProductDisplay {...meta.args} variant="hero" appearance="card" priceAlign="start" status={{
    deal: true,
    eyebrow: "Coming Soon!",
    title: "매주 월요일 오전 10시"
  }} />,
  parameters: {
    design: figmaDesign(["8427-38777", "판매 예정"])
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "타임딜 종료",
  render: () => <ProductDisplay {...meta.args} variant="hero" appearance="card" priceAlign="start" status={{
    title: "타임딜 종료"
  }} />,
  parameters: {
    design: figmaDesign(["8427-38786", "타임딜 종료"])
  }
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "품절",
  render: () => <ProductDisplay {...meta.args} variant="hero" appearance="card" priceAlign="start" status={{
    title: "SOLD OUT"
  }} />,
  parameters: {
    design: figmaDesign(["8427-38790", "품절"])
  }
}`,...d.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "가격만",
  render: () => <ProductPrice price={38000} originalPrice={60000} discount="37%" size="lg" />,
  parameters: {
    design: figmaDesign(["8192-44411", "가격만"])
  }
}`,...g.parameters?.docs?.source}}};export{c as Card,m as ComingSoon,s as Default,u as Ended,n as Grid,t as Hero,g as Price,d as SoldOut,p as TimeDeal,o as WithAction,W as __namedExportsOrder,i as default};
