import{j as r}from"./iframe-CVWDboLH.js";import{C as c}from"./combobox-Cdnmq5qs.js";import{f as b,a as e}from"./figma-design-gKpLZAP4.js";import{G as f}from"./icon-Cu6SgnqQ.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Bk382tBs.js";import"./useRenderElement-DN1Lgk4c.js";import"./useRegisterFieldControl-CqDtbBk2.js";import"./floating-ui.utils.dom-762ZwEkn.js";import"./useBaseUiId-D-ksC4kW.js";import"./useLabel-DYb1yUjF.js";import"./owner-CvMgaIeV.js";import"./shadowDom-DE_fVTKo.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useCompositeListItem-DfGYn1xZ.js";import"./reason-parts-BtB2jLYj.js";import"./element-sR57-_9g.js";import"./constants-M0vQPnEJ.js";import"./env-BqL7ZbKB.js";import"./shared-BwuzQDa5.js";import"./ItemIndicator-DtCV4qN6.js";import"./useOpenChangeComplete-BjIhPNAp.js";import"./useAnimationFrame-DrGazLtJ.js";import"./useOnMount-Cr4yum2h.js";import"./index-BB_vpaf8.js";import"./getFiniteAnimations-9ZGB5sL_.js";import"./DirectionContext-C0kvvWbE.js";import"./event-DtnnZ48M.js";import"./getHighlightReason-CL2aMwBL.js";import"./useButton-CHo1ZSaz.js";import"./FloatingRootStore-DhfiSBYl.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./engine-DgEYdLxV.js";import"./composite-Bj8NU7JI.js";import"./useTimeout-DwOtXYHt.js";import"./index-BVGZZSiU.js";import"./getPseudoElementBounds-bUDHyCTE.js";import"./useValueAsRef-DYBqc8kn.js";import"./useOpenInteractionType-Iqv1bYRZ.js";import"./useValueChanged-D3ZTA8P_.js";import"./useClick-CgrsGQYD.js";import"./inertValue-BqSLtdft.js";import"./usePositioner-w3uQ3Im_.js";import"./useAnchoredPopupScrollLock-Ci-ClXIc.js";import"./useControlled-DN7RecTB.js";import"./stringifyLocale-BMPUsiav.js";import"./scrollable-B2Hq-uf1.js";import"./useFloatingRootContext-BFuI0wft.js";import"./createLucideIcon-DXbRIFlB.js";import"./plus-DN_aAHBU.js";import"./heart-BgeS_os4.js";const{fn:G,userEvent:g,within:M}=__STORYBOOK_MODULE_TEST__,D=["Next.js","SvelteKit","Nuxt.js","Remix","Astro"],Ge={title:"Components/C/Combobox",component:c,tags:["autodocs"],args:{label:"프레임워크 선택",items:D},parameters:{design:b("5843-2255","Combobox · 컴포넌트 가이드")}},d={},a={tags:["open-state"],args:{label:"Select a framework",defaultOpen:!0}},u={tags:["open-state"],render:()=>r.jsx(c,{label:"프레임워크 선택",items:D,multiple:!0,defaultValue:["Next.js","SvelteKit"],onChange:G(),defaultOpen:!0})},t={tags:["open-state"],args:{label:"시간대 선택",defaultOpen:!0,defaultValue:"(GMT-5) 뉴욕",items:[{label:"아메리카",items:["(GMT-5) 뉴욕","(GMT-8) 로스앤젤레스","(GMT-6) 시카고","(GMT-5) 토론토","(GMT-8) 밴쿠버"]},{label:"유럽",items:["(GMT+0) 런던","(GMT+1) 파리","(GMT+1) 베를린","(GMT+1) 로마","(GMT+1) 마드리드"]},{label:"아시아·태평양",items:["(GMT+9) 도쿄","(GMT+8) 상하이","(GMT+8) 싱가포르","(GMT+4) 두바이","(GMT+11) 시드니"]}]}},s={tags:["open-state"],args:{label:"프레임워크 선택",invalid:!0,defaultOpen:!0}},o={args:{disabled:!0}},n={tags:["open-state"],args:{clearable:!0,defaultOpen:!0,defaultValue:"Next.js"}},p={tags:["open-state"],args:{autoHighlight:!0,defaultOpen:!0},play:async({canvasElement:C})=>{const B=M(C).getByRole("combobox");await g.click(B),await g.keyboard("{ArrowDown}")}},m={tags:["open-state"],render:()=>r.jsx(c,{defaultOpen:!0,label:"국가 선택…",items:["아르헨티나","호주","브라질","캐나다","중국"],renderItem:C=>r.jsxs("span",{className:"grid",children:[r.jsx("strong",{children:C}),r.jsxs("small",{children:[{호주:"오세아니아",아르헨티나:"남아메리카",브라질:"남아메리카",캐나다:"북아메리카",중국:"아시아"}[C],"(",C,")"]})]})})},i={tags:["open-state"],render:()=>r.jsx(c,{searchInPopup:!0,label:"국가 선택",defaultOpen:!0,defaultValue:"아르헨티나",items:["아르헨티나","호주","브라질","캐나다","중국","콜롬비아","이집트"]})},l={tags:["open-state"],render:()=>r.jsx(c,{...t.args,label:"시간대 선택",items:t.args?.items??[],leadingIcon:r.jsx(f,{size:16}),defaultOpen:!0})};a.parameters={...a.parameters,design:e(["5843-2279","Combobox"])};u.parameters={...u.parameters,design:e(["5851-7574","여러 항목"])};t.parameters={...t.parameters,design:e(["5851-7589","그룹 목록"])};s.parameters={...s.parameters,design:e(["5851-7601","오류 상태"])};o.parameters={...o.parameters,design:e(["5851-7607","비활성"])};n.parameters={...n.parameters,design:e(["5851-7583","초기화 버튼"])};p.parameters={...p.parameters,design:e(["5851-7627","자동 강조"])};m.parameters={...m.parameters,design:e(["5851-7595","사용자 지정 항목"])};i.parameters={...i.parameters,design:e(["5851-7633","팝업"])};l.parameters={...l.parameters,design:e(["5851-7639","입력 그룹"])};const Me=["Default","Opened","Multiple","Grouped","Invalid","Disabled","Clearable","AutoHighlight","CustomItems","Popup","InputGroup"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};export{p as AutoHighlight,n as Clearable,m as CustomItems,d as Default,o as Disabled,t as Grouped,l as InputGroup,s as Invalid,u as Multiple,a as Opened,i as Popup,Me as __namedExportsOrder,Ge as default};
