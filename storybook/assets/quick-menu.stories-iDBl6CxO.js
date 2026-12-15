import{j as r}from"./iframe-Dt9teZ-U.js";import{B as s}from"./bottom-menu-Bk7I0W1N.js";import{a as n}from"./figma-design-gKpLZAP4.js";import{A as m}from"./app-device-frame-CCTKnYOB.js";import{A as c}from"./app-layout-DYpRwMKw.js";import{M as i,m as l}from"./main-header-CdBzzkeK.js";import{Q as a}from"./quick-menu-vEun_-cj.js";const{userEvent:u,within:p}=__STORYBOOK_MODULE_TEST__,d={title:"Features/공통/퀵 메뉴",component:a,parameters:{layout:"fullscreen",docs:{description:{component:"메인 화면 하단의 퀵 메뉴입니다. 열면 화면 전체에 딤을 깔고 바로가기 목록과 닫기 버튼을 보여 줍니다. 딤을 누르거나 Esc로도 닫습니다. 항목별 이동 경로는 TBD입니다."}}},render:()=>r.jsx(m,{children:r.jsx(c,{className:"h-full supports-[height:100dvh]:h-full",header:r.jsx(i,{currentMenu:l[0].href,ticketCount:1,unread:!0}),footer:r.jsx(s,{items:[{label:"홈",href:"#home",kind:"home",current:!0},{label:"사용처 탐색",href:"#locations",kind:"locations"},{label:"이용권 구매",href:"#ticket",kind:"ticket"},{label:"마이",href:"#account",kind:"account"},{label:"전체 메뉴",href:"#more",kind:"more"}]}),floating:r.jsx(a,{}),children:r.jsx("div",{className:"grid h-[59.5rem] place-items-start justify-center bg-border pt-60 text-lg font-bold text-muted-foreground",children:"Contents Area"})})})},e={name:"닫힘"},t={name:"열림",play:async({canvasElement:o})=>{await u.click(p(o).getByRole("button",{name:"퀵 메뉴"}))}};e.parameters={...e.parameters,design:n(["6467-36110","퀵 메뉴 · 닫힘"])};t.parameters={...t.parameters,design:n(["6467-35444","퀵 메뉴 · 열림"])};const f=["Closed","Open"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "닫힘"
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "열림",
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "퀵 메뉴"
    }));
  }
}`,...t.parameters?.docs?.source}}};const k=Object.freeze(Object.defineProperty({__proto__:null,Closed:e,Open:t,__namedExportsOrder:f,default:d},Symbol.toStringTag,{value:"Module"}));export{k as _};
