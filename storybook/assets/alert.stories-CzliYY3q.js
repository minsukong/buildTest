import{j as e}from"./iframe-mvuPDFBi.js";import{A as m}from"./alert-YGmNht20.js";import{B as c}from"./button-D65gMDHJ.js";import{L as i}from"./icon-Km-n2jwC.js";import{f as n,a as l}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Bk382tBs.js";import"./index-N0acosZN.js";import"./Button-l3ZTOwYb.js";import"./useButton-Cqh5Oigy.js";import"./floating-ui.utils.dom-CsWCMhL8.js";import"./useRenderElement-TZDNAfox.js";import"./createLucideIcon-DYf8vGWY.js";import"./trash-By9wMKu6.js";import"./plus-3fc-0hm1.js";import"./heart-DlPQaZEs.js";const p={title:"Components/A/Alert",component:m,tags:["autodocs"],args:{heading:"Account updated successfully",icon:e.jsx(i,{name:"circle-check"}),children:"Your profile information has been saved. Changes will be reflected immediately."},parameters:{design:l("5843-471","Alert · 컴포넌트 가이드")}},a={name:"대표 구성"},u={name:"위험 동작",args:{variant:"destructive",icon:e.jsx(i,{name:"circle-alert"}),heading:"결제 실패",children:"결제를 처리하지 못했습니다. 결제 수단을 확인한 뒤 다시 시도해 주세요."}},r={name:"동작",args:{icon:null,className:"max-w-[28rem]",heading:"다크 모드를 사용할 수 있습니다.",children:"프로필 설정에서 활성화해 주세요.",action:e.jsx(c,{size:"compact",className:"self-start",children:"켜기"})}},s={name:"사용자 지정 색상",args:{className:"border-[#fde68a] bg-[#fffbeb] text-[#78350f]",icon:e.jsx(i,{name:"triangle-alert"}),heading:"구독이 3일 후에 만료됩니다.",children:e.jsx("span",{className:"text-[#8b95a1]",children:"서비스 중단을 방지하려면 갱신하거나 유료 요금제로 변경해 주세요."})}},t={name:"화면 적용 예시",render:()=>e.jsx("div",{className:"grid justify-items-start bg-[#e7ebee] px-6 py-5",children:[a,u,r,s].map(o=>e.jsxs("section",{className:"grid w-full gap-3 first:mb-[59px] nth-[2]:mb-[57px] nth-[3]:mb-9",children:[e.jsx("h3",{className:"text-lg leading-[23px] font-bold",children:o.name}),e.jsx(m,{...p.args,...o.args})]},o.name))})},C={name:"파란 안내 상자",render:()=>e.jsx(m,{variant:"info",title:"안내",children:"등록한 카드는 마이페이지에서 관리할 수 있어요."}),parameters:{design:n(["7996-54009","파란 안내 상자"])}};a.parameters={...a.parameters,design:n(["5843-546","Alert"])};u.parameters={...u.parameters,design:n(["5851-3964","위험 동작"])};r.parameters={...r.parameters,design:n(["5851-3979","동작"])};s.parameters={...s.parameters,design:n(["5851-3996","사용자 지정 색상"])};const w=["Default","Destructive","WithAction","CustomColors","Examples","InfoBox"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "대표 구성"
}`,...a.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "위험 동작",
  args: {
    variant: "destructive",
    icon: <LoungeIcon name="circle-alert" />,
    heading: "결제 실패",
    children: "결제를 처리하지 못했습니다. 결제 수단을 확인한 뒤 다시 시도해 주세요."
  }
}`,...u.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "동작",
  args: {
    icon: null,
    className: "max-w-[28rem]",
    heading: "다크 모드를 사용할 수 있습니다.",
    children: "프로필 설정에서 활성화해 주세요.",
    action: <Button size="compact" className="self-start">켜기</Button>
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "사용자 지정 색상",
  args: {
    className: "border-[#fde68a] bg-[#fffbeb] text-[#78350f]",
    icon: <LoungeIcon name="triangle-alert" />,
    heading: "구독이 3일 후에 만료됩니다.",
    children: <span className="text-[#8b95a1]">서비스 중단을 방지하려면 갱신하거나 유료 요금제로 변경해 주세요.</span>
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "화면 적용 예시",
  render: () => <div className="grid justify-items-start bg-[#e7ebee] px-6 py-5">
      {[Default, Destructive, WithAction, CustomColors].map(story => <section key={story.name} className="grid w-full gap-3 first:mb-[59px] nth-[2]:mb-[57px] nth-[3]:mb-9">
          <h3 className="text-lg leading-[23px] font-bold">{story.name}</h3>
          <Alert {...meta.args} {...story.args} />
        </section>)}
    </div>
}`,...t.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "파란 안내 상자",
  render: () => <Alert variant="info" title="안내">등록한 카드는 마이페이지에서 관리할 수 있어요.</Alert>,
  parameters: {
    design: figmaDesign(["7996-54009", "파란 안내 상자"])
  }
}`,...C.parameters?.docs?.source}}};export{s as CustomColors,a as Default,u as Destructive,t as Examples,C as InfoBox,r as WithAction,w as __namedExportsOrder,p as default};
