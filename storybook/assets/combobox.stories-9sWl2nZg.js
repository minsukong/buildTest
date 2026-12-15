import{j as r}from"./iframe-BIn2ZaAT.js";import{C as c}from"./combobox-B1JYay-R.js";import{f,a as e}from"./figma-design-gKpLZAP4.js";import{c as G}from"./createLucideIcon-CYXUgMgu.js";import"./preload-helper-PPVm8Dsz.js";import"./icon-D-pRfrLA.js";import"./plus-8hGqjsbc.js";import"./heart-DtB2EeQe.js";import"./utils-Bk382tBs.js";import"./useRenderElement-Dde1lTFf.js";import"./useRegisterFieldControl-c8m5gma3.js";import"./floating-ui.utils.dom-BG9UcII5.js";import"./useBaseUiId-BZepAkLu.js";import"./useLabel-Cm4frINd.js";import"./owner-CvMgaIeV.js";import"./shadowDom-BEX6fnx1.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useCompositeListItem-DtQaQeuI.js";import"./reason-parts-7awjfhbh.js";import"./element-MDa70L-M.js";import"./constants-M0vQPnEJ.js";import"./env-BqL7ZbKB.js";import"./shared-BwuzQDa5.js";import"./ItemIndicator-YdNk_Pzx.js";import"./useOpenChangeComplete-B3rUn55j.js";import"./useAnimationFrame-fWO8uPhy.js";import"./useOnMount-DY8VRsji.js";import"./index-sSvX94-k.js";import"./getFiniteAnimations-9ZGB5sL_.js";import"./DirectionContext-BOihYZox.js";import"./event-DtnnZ48M.js";import"./getHighlightReason-W8jTk5r6.js";import"./useButton-oXETqxLm.js";import"./FloatingRootStore-hUuehmp5.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./engine-DgEYdLxV.js";import"./composite-ubP-atM2.js";import"./useTimeout-BDApyTKF.js";import"./index-CFourzTa.js";import"./getPseudoElementBounds-Db0YSWhz.js";import"./useValueAsRef-BDNgnpNE.js";import"./useOpenInteractionType-DBlYiihr.js";import"./useValueChanged-V6X-uVKo.js";import"./useClick-DyXvFICl.js";import"./inertValue-CsiahBQs.js";import"./usePositioner-DruXZghI.js";import"./useAnchoredPopupScrollLock-cXZ-qiYN.js";import"./useControlled-BQmrYWJj.js";import"./stringifyLocale-BMPUsiav.js";import"./scrollable-WjdU7QQ7.js";import"./useFloatingRootContext-wemjZ83a.js";const D={name:"globe",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]};D.node;const M=G(D),{fn:T,userEvent:g,within:A}=__STORYBOOK_MODULE_TEST__,B=["Next.js","SvelteKit","Nuxt.js","Remix","Astro"],Te={title:"Components/C/Combobox",component:c,tags:["autodocs"],args:{label:"프레임워크 선택",items:B},parameters:{design:f("5843-2255","Combobox · 컴포넌트 가이드")}},d={},a={tags:["open-state"],args:{label:"Select a framework",defaultOpen:!0}},u={tags:["open-state"],render:()=>r.jsx(c,{label:"프레임워크 선택",items:B,multiple:!0,defaultValue:["Next.js","SvelteKit"],onChange:T(),defaultOpen:!0})},t={tags:["open-state"],args:{label:"시간대 선택",defaultOpen:!0,defaultValue:"(GMT-5) 뉴욕",items:[{label:"아메리카",items:["(GMT-5) 뉴욕","(GMT-8) 로스앤젤레스","(GMT-6) 시카고","(GMT-5) 토론토","(GMT-8) 밴쿠버"]},{label:"유럽",items:["(GMT+0) 런던","(GMT+1) 파리","(GMT+1) 베를린","(GMT+1) 로마","(GMT+1) 마드리드"]},{label:"아시아·태평양",items:["(GMT+9) 도쿄","(GMT+8) 상하이","(GMT+8) 싱가포르","(GMT+4) 두바이","(GMT+11) 시드니"]}]}},s={tags:["open-state"],args:{label:"프레임워크 선택",invalid:!0,defaultOpen:!0}},o={args:{disabled:!0}},n={tags:["open-state"],args:{clearable:!0,defaultOpen:!0,defaultValue:"Next.js"}},p={tags:["open-state"],args:{autoHighlight:!0,defaultOpen:!0},play:async({canvasElement:C})=>{const b=A(C).getByRole("combobox");await g.click(b),await g.keyboard("{ArrowDown}")}},m={tags:["open-state"],render:()=>r.jsx(c,{defaultOpen:!0,label:"국가 선택…",items:["아르헨티나","호주","브라질","캐나다","중국"],renderItem:C=>r.jsxs("span",{className:"grid",children:[r.jsx("strong",{children:C}),r.jsxs("small",{children:[{호주:"오세아니아",아르헨티나:"남아메리카",브라질:"남아메리카",캐나다:"북아메리카",중국:"아시아"}[C],"(",C,")"]})]})})},i={tags:["open-state"],render:()=>r.jsx(c,{searchInPopup:!0,label:"국가 선택",defaultOpen:!0,defaultValue:"아르헨티나",items:["아르헨티나","호주","브라질","캐나다","중국","콜롬비아","이집트"]})},l={tags:["open-state"],render:()=>r.jsx(c,{...t.args,label:"시간대 선택",items:t.args?.items??[],leadingIcon:r.jsx(M,{size:16}),defaultOpen:!0})};a.parameters={...a.parameters,design:e(["5843-2279","Combobox"])};u.parameters={...u.parameters,design:e(["5851-7574","여러 항목"])};t.parameters={...t.parameters,design:e(["5851-7589","그룹 목록"])};s.parameters={...s.parameters,design:e(["5851-7601","오류 상태"])};o.parameters={...o.parameters,design:e(["5851-7607","비활성"])};n.parameters={...n.parameters,design:e(["5851-7583","초기화 버튼"])};p.parameters={...p.parameters,design:e(["5851-7627","자동 강조"])};m.parameters={...m.parameters,design:e(["5851-7595","사용자 지정 항목"])};i.parameters={...i.parameters,design:e(["5851-7633","팝업"])};l.parameters={...l.parameters,design:e(["5851-7639","입력 그룹"])};const Ae=["Default","Opened","Multiple","Grouped","Invalid","Disabled","Clearable","AutoHighlight","CustomItems","Popup","InputGroup"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    label: "Select a framework",
    defaultOpen: true
  }
}`,...a.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: () => <Combobox label="프레임워크 선택" items={frameworks} multiple defaultValue={["Next.js", "SvelteKit"]} onChange={fn()} defaultOpen />
}`,...u.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    label: "시간대 선택",
    defaultOpen: true,
    defaultValue: "(GMT-5) 뉴욕",
    items: [{
      label: "아메리카",
      items: ["(GMT-5) 뉴욕", "(GMT-8) 로스앤젤레스", "(GMT-6) 시카고", "(GMT-5) 토론토", "(GMT-8) 밴쿠버"]
    }, {
      label: "유럽",
      items: ["(GMT+0) 런던", "(GMT+1) 파리", "(GMT+1) 베를린", "(GMT+1) 로마", "(GMT+1) 마드리드"]
    }, {
      label: "아시아·태평양",
      items: ["(GMT+9) 도쿄", "(GMT+8) 상하이", "(GMT+8) 싱가포르", "(GMT+4) 두바이", "(GMT+11) 시드니"]
    }]
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    label: "프레임워크 선택",
    invalid: true,
    defaultOpen: true
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    clearable: true,
    defaultOpen: true,
    defaultValue: "Next.js"
  }
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    autoHighlight: true,
    defaultOpen: true
  },
  play: async ({
    canvasElement
  }) => {
    const input = within(canvasElement).getByRole("combobox");
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowDown}");
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: () => <Combobox defaultOpen label="국가 선택…" items={["아르헨티나", "호주", "브라질", "캐나다", "중국"]} renderItem={country => <span className="grid"><strong>{country}</strong><small>{{
        호주: "오세아니아",
        아르헨티나: "남아메리카",
        브라질: "남아메리카",
        캐나다: "북아메리카",
        중국: "아시아"
      }[country]}({country})</small></span>} />
}`,...m.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: () => <Combobox searchInPopup label="국가 선택" defaultOpen defaultValue="아르헨티나" items={["아르헨티나", "호주", "브라질", "캐나다", "중국", "콜롬비아", "이집트"]} />
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: () => <Combobox {...Grouped.args} label="시간대 선택" items={Grouped.args?.items ?? []} leadingIcon={<Globe size={16} />} defaultOpen />
}`,...l.parameters?.docs?.source}}};export{p as AutoHighlight,n as Clearable,m as CustomItems,d as Default,o as Disabled,t as Grouped,l as InputGroup,s as Invalid,u as Multiple,a as Opened,i as Popup,Ae as __namedExportsOrder,Te as default};
