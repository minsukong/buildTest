import{r as p,j as n}from"./iframe-mvuPDFBi.js";import{B as s}from"./bottom-menu-D46t91iM.js";import{a as l,f as u}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./icon-Km-n2jwC.js";import"./createLucideIcon-DYf8vGWY.js";import"./trash-By9wMKu6.js";import"./plus-3fc-0hm1.js";import"./heart-DlPQaZEs.js";const k={title:"Components/B/Bottom Menu",component:s,tags:["autodocs"],args:{items:[{label:"홈",href:"#home",kind:"home"},{label:"사용처 탐색",href:"#locations",kind:"locations"},{label:"이용권 구매",href:"#ticket",kind:"ticket"},{label:"마이",href:"#account",kind:"account"},{label:"전체 메뉴",href:"#more",kind:"more"}]},decorators:[a=>n.jsx("div",{style:{maxWidth:375},children:n.jsx(a,{})})],parameters:{design:l("5843-1145","Bottom Menu · 컴포넌트 가이드")}},t={render:function({items:i}){const[m,c]=p.useState("#home");return n.jsx("div",{onClick:r=>{const o=r.target.closest("a");o&&(r.preventDefault(),c(o.hash))},children:n.jsx(s,{items:i.map(r=>({...r,current:r.href===m}))})})}},e={...t,name:"탭 Ripple"};t.parameters={...t.parameters,design:u(["5843-1169","Bottom Menu"],["5851-4754","하단 메뉴 · 적용 예시"])};e.parameters={...e.parameters,design:u(["6467-33918","메뉴 탭 Ripple Effect"])};const v=["Default","Ripple"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: function Example({
    items
  }) {
    const [current, setCurrent] = useState("#home");
    return <div onClick={event => {
      const anchor = (event.target as Element).closest("a");
      if (anchor) {
        event.preventDefault();
        setCurrent(anchor.hash);
      }
    }}>
        <BottomMenu items={items.map(item => ({
        ...item,
        current: item.href === current
      }))} />
      </div>;
  }
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  ...Default,
  name: "탭 Ripple"
}`,...e.parameters?.docs?.source},description:{story:"메뉴를 누른 위치에서 원이 퍼졌다가 사라집니다(Figma: 메뉴 탭 했을 때, Ripple Effect). 직접 눌러 확인합니다.",...e.parameters?.docs?.description}}};export{t as Default,e as Ripple,v as __namedExportsOrder,k as default};
