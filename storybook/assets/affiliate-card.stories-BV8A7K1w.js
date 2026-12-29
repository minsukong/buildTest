import{j as e,r as c}from"./iframe-BJe2UAbY.js";import{A as t,a as f,b as p,c as g,d as B,e as m}from"./affiliate-card-Bav7dml0.js";import{s as u}from"./home-media-Ci6FSJgj.js";import{f as o,a as x}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./heading-D303JGwl.js";import"./utils-Bk382tBs.js";const N={title:"Components/A/Affiliate Card",tags:["autodocs"],parameters:{design:x("7996-52386","Affiliate Card · 사용 화면"),contentWidth:335,docs:{description:{component:"제휴카드 카드사 선택, 카드 그림, 상태 배지, 카드 한 줄 정보입니다."}}}},a={name:"카드사 선택",render:function(){const[C,l]=c.useState("samsung");return e.jsx(p,{value:C,onChange:l})},parameters:{design:o(["7996-52386","카드사 선택"])}},r={name:"카드사 로고",render:()=>e.jsx("div",{className:"flex flex-wrap gap-2",children:g.map(({id:d})=>e.jsx(B,{issuer:d,boxed:!0},d))})},s={name:"카드 그림",render:()=>e.jsxs("div",{className:"flex items-end gap-3",children:[e.jsx(m,{src:u.marriott,className:"w-16"}),e.jsx(m,{src:u.marriottWide,orientation:"landscape",className:"w-40"})]}),parameters:{design:o(["8059-3291","카드 그림"])}},i={name:"상태 배지",render:()=>e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx(t,{kind:"simple-pay"}),e.jsx(t,{kind:"primary"}),e.jsx(t,{kind:"reregister"})]})},n={name:"카드 정보 한 줄",render:()=>e.jsx(f,{image:u.marriott,name:"메리어트 본보이 더 프레스티지",detail:"삼성카드 · 4321",children:e.jsx(t,{kind:"primary"})}),parameters:{design:o(["8463-66079","카드 정보 한 줄"])}},w=["Issuers","Logos","Plates","Badges","Info"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "카드사 선택",
  render: function Issuers() {
    const [value, setValue] = useState<AffiliateCardIssuer>("samsung");
    return <AffiliateCardIssuerPicker value={value} onChange={setValue} />;
  },
  parameters: {
    design: figmaDesign(["7996-52386", "카드사 선택"])
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "카드사 로고",
  render: () => <div className="flex flex-wrap gap-2">{affiliateCardIssuers.map(({
      id
    }) => <AffiliateCardLogo key={id} issuer={id} boxed />)}</div>
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "카드 그림",
  render: () => <div className="flex items-end gap-3"><AffiliateCardPlate src={sampleCards.marriott} className="w-16" /><AffiliateCardPlate src={sampleCards.marriottWide} orientation="landscape" className="w-40" /></div>,
  parameters: {
    design: figmaDesign(["8059-3291", "카드 그림"])
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "상태 배지",
  render: () => <div className="flex flex-wrap gap-2"><AffiliateCardBadge kind="simple-pay" /><AffiliateCardBadge kind="primary" /><AffiliateCardBadge kind="reregister" /></div>
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "카드 정보 한 줄",
  render: () => <AffiliateCardInfo image={sampleCards.marriott} name="메리어트 본보이 더 프레스티지" detail="삼성카드 · 4321"><AffiliateCardBadge kind="primary" /></AffiliateCardInfo>,
  parameters: {
    design: figmaDesign(["8463-66079", "카드 정보 한 줄"])
  }
}`,...n.parameters?.docs?.source}}};export{i as Badges,n as Info,a as Issuers,r as Logos,s as Plates,w as __namedExportsOrder,N as default};
