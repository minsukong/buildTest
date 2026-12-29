import{j as e}from"./iframe-BJe2UAbY.js";import{d as m,s as u,a as c}from"./screen-story-BKtwx1Ut.js";import{S as l,P as C}from"./detail-screen-fNgRl9As.js";import{L as i}from"./sales-webview-screens-g7KKmfp0.js";import{d,s as o,p,a as D}from"./sales-content-BW4cK2kZ.js";const S={title:"Screens/판매채널/상품 상세",decorators:[m],parameters:{layout:"fullscreen",docs:{description:{component:"상단 안내 띠, 사용처 보기 버튼, 타임딜, 옵션 선택 시트와 외부로 여는 화면 자리입니다."}}}},r={name:"기본 (안내 띠)",render:()=>e.jsx(l,{className:c,...o,notice:d}),parameters:u("8192-44411","기본 (안내 띠)",["SC-MAI-B010000"])},a={name:"사용처 보기 버튼",render:()=>e.jsx(l,{className:c,...o,loungeFinder:!0}),parameters:u("8219-60798","사용처 보기 버튼",["SC-MAI-B010000"])},s={name:"상품 옵션 선택",render:()=>e.jsxs(e.Fragment,{children:[e.jsx(l,{className:c,...o,benefit:{...o.benefit,title:"혜택 안내"}}),e.jsx(C,{open:!0,options:p,onClose:()=>{}})]}),parameters:u("8219-51744","상품 옵션 선택",["SC-MAI-B010000"])},n={name:"타임딜",render:()=>e.jsx(l,{className:c,...o,dealSeconds:D,loungeFinder:!0}),parameters:u("8465-65864","타임딜",["SC-MAI-B010000"])},t={name:"사용처 검색 호출 자리",render:()=>e.jsx(i,{className:c}),parameters:u("8427-26929","사용처 검색 호출 자리",["SC-MAI-B010000"])},B=["Default","LoungeFinder","Options","TimeDeal","Finder"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "기본 (안내 띠)",
  render: () => <SalesDetailScreen className={screenFill} {...salesDetail} notice={detailNotice} />,
  parameters: screenParameters("8192-44411", "기본 (안내 띠)", ["SC-MAI-B010000"])
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "사용처 보기 버튼",
  render: () => <SalesDetailScreen className={screenFill} {...salesDetail} loungeFinder />,
  parameters: screenParameters("8219-60798", "사용처 보기 버튼", ["SC-MAI-B010000"])
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "상품 옵션 선택",
  render: () => <><SalesDetailScreen className={screenFill} {...salesDetail} benefit={{
      ...salesDetail.benefit!,
      title: "혜택 안내"
    }} /><ProductOptionSheet open options={productOptions} onClose={() => {}} /></>,
  parameters: screenParameters("8219-51744", "상품 옵션 선택", ["SC-MAI-B010000"])
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "타임딜",
  render: () => <SalesDetailScreen className={screenFill} {...salesDetail} dealSeconds={dealSeconds} loungeFinder />,
  parameters: screenParameters("8465-65864", "타임딜", ["SC-MAI-B010000"])
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "사용처 검색 호출 자리",
  render: () => <LoungeFinderScreen className={screenFill} />,
  parameters: screenParameters("8427-26929", "사용처 검색 호출 자리", ["SC-MAI-B010000"])
}`,...t.parameters?.docs?.source}}};const _=Object.freeze(Object.defineProperty({__proto__:null,Default:r,Finder:t,LoungeFinder:a,Options:s,TimeDeal:n,__namedExportsOrder:B,default:S},Symbol.toStringTag,{value:"Module"}));export{_};
