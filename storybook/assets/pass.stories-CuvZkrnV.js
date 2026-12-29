import{j as e}from"./iframe-BJe2UAbY.js";import{P as i,a as t,b as u,c as d,d as m}from"./pass-B4z5zyuQ.js";import{b as c}from"./home-media-Ci6FSJgj.js";import{f as n,a as C}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./heading-D303JGwl.js";import"./use-countdown-DefLRseG.js";import"./utils-Bk382tBs.js";import"./icon-BgzEs8ps.js";import"./createLucideIcon-CHcugZU6.js";import"./trash-Mg0i_OTz.js";import"./plus-BrIU1qCC.js";import"./heart-pwn9Aadt.js";const b={title:"Components/P–R/Pass",tags:["autodocs"],parameters:{design:C("7996-55060","Pass · 사용 화면"),contentWidth:335,docs:{description:{component:"라운지·커피·eSIM 이용권의 그림, 받기 카드, QR 티켓, 남은 시간입니다."}}}},s={name:"이용권 카드",render:()=>e.jsxs("div",{className:"grid gap-2",children:[e.jsx(t,{kind:"lounge",title:"국내 라운지",description:"통합 연 4회 제공 (본인 +동반 1인)",uses:"사용 4회"}),e.jsx(t,{kind:"world",title:"전세계 라운지",issued:!0}),e.jsx(t,{kind:"coffee",title:"공항 커피",selected:!0})]}),parameters:{design:n(["7996-55060","이용권 카드"])}},a={name:"이용권 그림",render:()=>e.jsxs("div",{className:"flex flex-wrap gap-3",children:[["lounge","world","coffee","esim","gift"].map(o=>e.jsx(i,{kind:o},o)),e.jsx(i,{kind:"lounge",boxed:!0})]})},r={name:"QR 티켓",render:()=>e.jsx("div",{className:"bg-sidebar p-5",children:e.jsx(u,{sections:[e.jsx("p",{className:"text-center text-lg font-bold",children:"국내 라운지"},"name"),e.jsx(d,{src:c,code:"8570 0178 9899 0386",people:"본인 + 동반 1인"},"qr"),e.jsx(m,{seconds:3600,total:7200,onCancel:()=>{}},"time")]})}),parameters:{design:n(["7996-55721","QR 티켓"])}},v=["Cards","Artworks","Ticket"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "이용권 카드",
  render: () => <div className="grid gap-2"><PassCard kind="lounge" title="국내 라운지" description="통합 연 4회 제공 (본인 +동반 1인)" uses="사용 4회" /><PassCard kind="world" title="전세계 라운지" issued /><PassCard kind="coffee" title="공항 커피" selected /></div>,
  parameters: {
    design: figmaDesign(["7996-55060", "이용권 카드"])
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "이용권 그림",
  render: () => <div className="flex flex-wrap gap-3">{(["lounge", "world", "coffee", "esim", "gift"] as const).map(kind => <PassArtwork key={kind} kind={kind} />)}<PassArtwork kind="lounge" boxed /></div>
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "QR 티켓",
  render: () => <div className="bg-sidebar p-5"><PassTicket sections={[<p key="name" className="text-center text-lg font-bold">국내 라운지</p>, <PassCode key="qr" src={samplePassQr} code="8570 0178 9899 0386" people="본인 + 동반 1인" />, <PassRemainingTime key="time" seconds={3600} total={7200} onCancel={() => {}} />]} /></div>,
  parameters: {
    design: figmaDesign(["7996-55721", "QR 티켓"])
  }
}`,...r.parameters?.docs?.source}}};export{a as Artworks,s as Cards,r as Ticket,v as __namedExportsOrder,b as default};
