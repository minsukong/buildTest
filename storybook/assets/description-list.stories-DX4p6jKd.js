import{j as n}from"./iframe-mvuPDFBi.js";import{D as s}from"./description-list-BZO9sgKs.js";import{f as r,a as t}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Bk382tBs.js";const p={title:"Components/D–F/Description List",tags:["autodocs"],parameters:{design:t("8475-3027","Description List · 사용 화면"),contentWidth:335,docs:{description:{component:"이름과 값을 짝지어 보여 줍니다. 결제정보, 영수증, 회원정보 요약에 씁니다."}}}},e={name:"금액 요약",render:()=>n.jsx(s,{items:[{label:"상품 금액",value:"120,000원"},{label:"즉시 할인",value:"-50,000원",tone:"discount"},{label:"결제 예정 금액",value:"70,000원",tone:"total"}]}),parameters:{design:r(["5736-29628","금액 요약"])}},u={name:"회원정보 상자",render:()=>n.jsx(s,{className:"gap-4 rounded-md bg-muted px-4 py-4.5",items:[{label:"이름",value:"홍*순"},{label:"휴대폰번호",value:"010-****-0000"}]})},a={name:"값을 이름 옆에",render:()=>n.jsx(s,{layout:"start",items:[{label:"주문번호",value:"채널코드_123456789"},{label:"주문상품",value:"국내 라운지 이용권"}]}),parameters:{design:r(["5737-3232","값을 이름 옆에"])}},d=["Default","Boxed","Start"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "금액 요약",
  render: () => <DescriptionList items={[{
    label: "상품 금액",
    value: "120,000원"
  }, {
    label: "즉시 할인",
    value: "-50,000원",
    tone: "discount"
  }, {
    label: "결제 예정 금액",
    value: "70,000원",
    tone: "total"
  }]} />,
  parameters: {
    design: figmaDesign(["5736-29628", "금액 요약"])
  }
}`,...e.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "회원정보 상자",
  render: () => <DescriptionList className="gap-4 rounded-md bg-muted px-4 py-4.5" items={[{
    label: "이름",
    value: "홍*순"
  }, {
    label: "휴대폰번호",
    value: "010-****-0000"
  }]} />
}`,...u.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "값을 이름 옆에",
  render: () => <DescriptionList layout="start" items={[{
    label: "주문번호",
    value: "채널코드_123456789"
  }, {
    label: "주문상품",
    value: "국내 라운지 이용권"
  }]} />,
  parameters: {
    design: figmaDesign(["5737-3232", "값을 이름 옆에"])
  }
}`,...a.parameters?.docs?.source}}};export{u as Boxed,e as Default,a as Start,d as __namedExportsOrder,p as default};
