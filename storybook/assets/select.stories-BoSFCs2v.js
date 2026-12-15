import{j as e,r as d}from"./iframe-Dt9teZ-U.js";import{S as C}from"./select-xPgnzQ9o.js";import{S as c}from"./switch-BLnf6rTj.js";import{f as D,a as o}from"./figma-design-gKpLZAP4.js";import"./preload-helper-PPVm8Dsz.js";import"./icon-CF2dmgIz.js";import"./createLucideIcon-o7lVLiUF.js";import"./plus-CMoN1yOi.js";import"./heart-DM4Hc0BR.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useRenderElement-CnG_mxDU.js";import"./ItemIndicator-ilARRXiW.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useOpenChangeComplete-LEAPXRHl.js";import"./floating-ui.utils.dom-E3M_1weB.js";import"./useAnimationFrame-CvHeir9e.js";import"./useOnMount-DXfXvy0u.js";import"./index--pTtpzVx.js";import"./getFiniteAnimations-9ZGB5sL_.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-D6gl9EfS.js";import"./useValueAsRef-BR8W32TS.js";import"./useRegisterFieldControl-DtVqBj2o.js";import"./useBaseUiId-Cly4JnpH.js";import"./FloatingRootStore-BQ0oGkB8.js";import"./addEventListener-C7Nm7Zds.js";import"./event-DtnnZ48M.js";import"./shared-BwuzQDa5.js";import"./env-BqL7ZbKB.js";import"./engine-DgEYdLxV.js";import"./owner-CvMgaIeV.js";import"./shadowDom-Dbo8Eic3.js";import"./composite-C2VzkfTJ.js";import"./constants-M0vQPnEJ.js";import"./reason-parts-zaJxIf6P.js";import"./useTimeout-DQOcDSPR.js";import"./element-6iDx3nUF.js";import"./index-BXjPtiyd.js";import"./useValueChanged-CNlUX1pI.js";import"./useOpenInteractionType-BMN0FtVU.js";import"./scrollEdges-m1OcvI6M.js";import"./clamp-DyuOe9kr.js";import"./useFloatingRootContext--RgNV3ai.js";import"./useClick-BUnoewW_.js";import"./getPseudoElementBounds-CW0dwRMx.js";import"./useButton-BG3h_6WU.js";import"./inertValue-Dl4WA_3z.js";import"./useCompositeListItem-Dr-FN9C2.js";import"./usePositioner-C3UgoOQZ.js";import"./DirectionContext-DKRhMNoF.js";import"./useAnchoredPopupScrollLock-BdC4uMhv.js";import"./ToolbarRootContext-DlfGdZGR.js";import"./composite-B3CuY9O_.js";import"./CSPContext-SPK_Uq7O.js";import"./utils-Bk382tBs.js";import"./useAriaLabelledBy-CYgJ04Et.js";function l(m){const[i,n]=d.useState(!1);return e.jsxs("div",{className:"grid w-full max-w-80 gap-5",children:[e.jsx(c,{label:"Align Item",description:"Toggle to align the item with the trigger.",checked:i,onChange:n}),e.jsx(C,{label:"Fruit",options:["Apple","Banana","Blueberry","Grapes","Pineapple"],defaultValue:"Banana",alignItemWithTrigger:i,...m})]})}const Ae={title:"Components/S/Select",tags:["autodocs"],parameters:{design:D("5843-6555","Select · 컴포넌트 가이드"),docs:{description:{component:"트리거와 목록의 선택 상태를 연결하고 현재 항목에 체크를 표시합니다."}}}},u={tags:["open-state"],render:()=>e.jsx(l,{defaultOpen:!0})},p={tags:["open-state"],render:()=>e.jsx(l,{defaultOpen:!0})},t={render:()=>e.jsx(C,{label:"과일 선택",placeholder:"과일 선택",options:["Apple","바나나","블루베리"],disabled:!0})},r={tags:["open-state"],render:()=>e.jsxs("div",{className:"max-w-80",children:[e.jsx("span",{children:"과일"}),e.jsx(C,{invalid:!0,defaultOpen:!0,defaultValue:"바나나",label:"과일 선택",placeholder:"과일 선택",options:["Apple","바나나","블루베리"]}),e.jsx("p",{className:"text-sm text-destructive",children:"과일을 선택해 주세요."})]})},a={tags:["open-state"],render:()=>e.jsx(C,{label:"과일 선택",defaultOpen:!0,defaultValue:"바나나",options:[{label:"과일",items:["Apple","바나나","블루베리"]},{label:"채소",items:["당근","브로콜리","시금치"]}]})},s={tags:["open-state"],render:()=>e.jsx("div",{className:"max-w-xs [&_[role=listbox]]:max-h-60",children:e.jsx(C,{defaultOpen:!0,label:"시간대",defaultValue:"동부 표준시",options:[{label:"북아메리카",items:["동부 표준시","중부 표준시","산악 표준시","태평양 표준시","알래스카 표준시"]},{label:"유럽 및 아프리카",items:["그리니치 표준시","중앙유럽 표준시","동유럽 표준시","서유럽 서머타임","중앙아프리카 표준시","모스크바 시간"]},{label:"아시아",items:["인도 표준시","중국 표준시","일본 표준시","한국 표준시"]}]})})};u.parameters={...u.parameters,design:o(["5843-6579","Field group"])};t.parameters={...t.parameters,design:o(["5851-15936","비활성"])};r.parameters={...r.parameters,design:o(["5851-15946","오류 상태"])};a.parameters={...a.parameters,design:o(["5851-15924","그룹 목록"])};s.parameters={...s.parameters,design:o(["5851-15930","스크롤 가능"])};const xe=["Default","Opened","Disabled","Invalid","Groups","Scrollable"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: () => <Example defaultOpen />
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: () => <Example defaultOpen />
}`,...p.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <Select label="과일 선택" placeholder="과일 선택" options={["Apple", "바나나", "블루베리"]} disabled />
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: () => <div className="max-w-80"><span>과일</span><Select invalid defaultOpen defaultValue="바나나" label="과일 선택" placeholder="과일 선택" options={["Apple", "바나나", "블루베리"]} /><p className="text-sm text-destructive">과일을 선택해 주세요.</p></div>
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: () => <Select label="과일 선택" defaultOpen defaultValue="바나나" options={[{
    label: "과일",
    items: ["Apple", "바나나", "블루베리"]
  }, {
    label: "채소",
    items: ["당근", "브로콜리", "시금치"]
  }]} />
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: () => <div className="max-w-xs [&_[role=listbox]]:max-h-60"><Select defaultOpen label="시간대" defaultValue="동부 표준시" options={[{
      label: "북아메리카",
      items: ["동부 표준시", "중부 표준시", "산악 표준시", "태평양 표준시", "알래스카 표준시"]
    }, {
      label: "유럽 및 아프리카",
      items: ["그리니치 표준시", "중앙유럽 표준시", "동유럽 표준시", "서유럽 서머타임", "중앙아프리카 표준시", "모스크바 시간"]
    }, {
      label: "아시아",
      items: ["인도 표준시", "중국 표준시", "일본 표준시", "한국 표준시"]
    }]} /></div>
}`,...s.parameters?.docs?.source}}};export{u as Default,t as Disabled,a as Groups,r as Invalid,p as Opened,s as Scrollable,xe as __namedExportsOrder,Ae as default};
