import{j as t}from"./iframe-Dt9teZ-U.js";import{a as o}from"./figma-design-gKpLZAP4.js";import{m as C,M as B}from"./main-header-CdBzzkeK.js";function m({children:e}){return t.jsx("div",{className:"mx-auto w-full max-w-3xl",children:e})}m.__docgenInfo={description:`앱 화면 틀(AppLayout width="app")과 같은 최대 폭(48rem)으로 블록 Story를 감싸는 Storybook 검수용 틀입니다.
헤더처럼 화면 틀 없이 단독으로 보는 블록도 실제 앱에서와 같은 폭으로 늘어나고 줄어듭니다.`,methods:[],displayName:"AppWidthFrame",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}};const i={title:"Features/공통/메인 헤더",component:B,parameters:{docs:{description:{component:"메인 화면 상단에 고정되는 브랜드 헤더와 메뉴 탭입니다. 메뉴 탭은 공통 Navigation Menu와 간격·색이 달라 메인 전용으로 둡니다."}}},decorators:[e=>t.jsx(m,{children:t.jsx(e,{})})],args:{currentMenu:C[0].href,ticketCount:1,unread:!0},argTypes:{currentMenu:{control:"select",options:C.map(e=>e.href)}}},r={name:"기본(라운지 선택)"},n={name:"다른 메뉴 선택",args:{currentMenu:C[2].href}},u={name:"비로그인",args:{signedIn:!1,ticketCount:0,unread:!0}},a={name:"메뉴가 많을 때(스크롤 검수)",args:{menuItems:[...C,...["렌터카","공항주차","여행자보험","면세점","환전","공항철도 할인","라운지 예약","기프트샵"].map((e,c)=>({label:e,href:`#example-menu-${c+1}`}))]}},s={name:"메뉴가 적을 때(스크롤 없음)",args:{menuItems:C.slice(0,4)}};r.parameters={...r.parameters,design:o(["6467-33908","메인 헤더"])};u.parameters={...u.parameters,design:o(["6151-20457","비로그인 헤더"],["7213-26783","태블릿 헤더"])};const p=["Default","OtherMenu","Guest","ManyMenus","FewMenus"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "기본(라운지 선택)"
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "다른 메뉴 선택",
  args: {
    currentMenu: mainMenuItems[2].href
  }
}`,...n.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "비로그인",
  args: {
    signedIn: false,
    ticketCount: 0,
    unread: true
  }
}`,...u.parameters?.docs?.source},description:{story:"비로그인: 주문조회·검색·장바구니. 태블릿(md) 이상에서는 알림·로그인 아이콘이 더 나옵니다.",...u.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "메뉴가 많을 때(스크롤 검수)",
  args: {
    menuItems: [...mainMenuItems, ...["렌터카", "공항주차", "여행자보험", "면세점", "환전", "공항철도 할인", "라운지 예약", "기프트샵"].map((label, index) => ({
      label,
      href: \`#example-menu-\${index + 1}\`
    }))]
  }
}`,...a.parameters?.docs?.source},description:{story:"가로 스크롤·끌기·오른쪽 흐림 검수용. 추가한 메뉴 이름은 예시입니다.",...a.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "메뉴가 적을 때(스크롤 없음)",
  args: {
    menuItems: mainMenuItems.slice(0, 4)
  }
}`,...s.parameters?.docs?.source},description:{story:"메뉴가 화면 안에 다 들어가면 스크롤·흐림 없이 고정됩니다.",...s.parameters?.docs?.description}}};const l=Object.freeze(Object.defineProperty({__proto__:null,Default:r,FewMenus:s,Guest:u,ManyMenus:a,OtherMenu:n,__namedExportsOrder:p,default:i},Symbol.toStringTag,{value:"Module"}));export{l as _};
