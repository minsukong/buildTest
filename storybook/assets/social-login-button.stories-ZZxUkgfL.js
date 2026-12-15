import{j as s,r as n}from"./iframe-BJCqelJP.js";import{S as i}from"./social-login-button-BGbD173b.js";import{f as m,a as p}from"./figma-design-gKpLZAP4.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CngJ0eIi.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-M5LAZHLR.js";import"./useButton-C-SipVnp.js";import"./floating-ui.utils.dom-fdL_FqU1.js";import"./useRenderElement-By3d2Hn_.js";import"./icon-7KJnBoKV.js";import"./createLucideIcon-C3odZqhd.js";import"./plus-CD7IFxFx.js";import"./heart-Kwl8QMjs.js";const{fn:c}=__STORYBOOK_MODULE_TEST__,_={title:"Components/S/Social Login Button",component:i,tags:["autodocs"],args:{provider:"kakao",size:"lg",onClick:c()},parameters:{design:m("5843-7020","Social Login Button · 컴포넌트 가이드"),contentWidth:295}},e={decorators:[a=>s.jsxs("section",{className:"grid justify-items-start gap-3",children:[s.jsx("h3",{className:"font-bold",children:"제공자별 로그인"}),s.jsx(a,{})]})],render:a=>s.jsx("div",{className:"grid gap-2",children:["kakao","naver","google","apple"].map(o=>n.createElement(i,{...a,provider:o,key:o}))})},t={...e,args:{size:"default"}},r={render:a=>s.jsx("div",{className:"grid gap-2",children:["kakao","naver","google","apple"].map(o=>n.createElement(i,{...a,key:o,provider:o,recent:!0}))})};e.parameters={...e.parameters,design:p(["5843-7042","제공자별 로그인"])};r.parameters={...r.parameters,design:p(["5851-16559","소셜 로그인 버튼 · 최근 로그인 검토"])};const E=["Default","Medium","Recent"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">제공자별 로그인</h3><Story /></section>],
  render: args => <div className="grid gap-2">
      {["kakao", "naver", "google", "apple"].map(provider => <SocialLoginButton {...args} provider={provider} key={provider} />)}
    </div>
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    size: "default"
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <div className="grid gap-2">
    {["kakao", "naver", "google", "apple"].map(provider => <SocialLoginButton {...args} key={provider} provider={provider} recent />)}
  </div>
}`,...r.parameters?.docs?.source}}};export{e as Default,t as Medium,r as Recent,E as __namedExportsOrder,_ as default};
