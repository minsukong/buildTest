import{j as e}from"./iframe-BJCqelJP.js";import{c as m}from"./utils-Bk382tBs.js";import{B as x}from"./button-CngJ0eIi.js";import{L as c}from"./icon-7KJnBoKV.js";import{f as B,a as o}from"./figma-design-gKpLZAP4.js";import"./preload-helper-PPVm8Dsz.js";import"./index-N0acosZN.js";import"./Button-M5LAZHLR.js";import"./useButton-C-SipVnp.js";import"./floating-ui.utils.dom-fdL_FqU1.js";import"./useRenderElement-By3d2Hn_.js";import"./createLucideIcon-C3odZqhd.js";import"./plus-CD7IFxFx.js";import"./heart-Kwl8QMjs.js";function C({heading:u,icon:n,action:p,variant:l="default",children:d,className:g,...f}){return e.jsxs("div",{role:l==="destructive"?"alert":"status","data-variant":l,className:m("flex w-full max-w-[29rem] items-center gap-2 rounded-[0.625rem] border bg-card px-[9px] py-[7px] text-sm leading-[1.5] text-card-foreground data-[variant=destructive]:text-destructive",g),...f,children:[e.jsxs("div",{className:"grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] gap-x-2 gap-y-0.5",children:[n&&e.jsx("span",{"aria-hidden":!0,className:"col-start-1 row-start-1 mt-0.5 [&>svg]:size-4",children:n}),u&&e.jsx("div",{className:m("font-medium",n?"col-start-2":"col-span-2"),children:u}),d&&e.jsx("div",{className:m("font-light",n?"col-start-2":"col-span-2"),children:d})]}),p]})}C.__docgenInfo={description:"",methods:[],displayName:"Alert",props:{heading:{required:!1,tsType:{name:"ReactNode"},description:""},icon:{required:!1,tsType:{name:"ReactNode"},description:""},action:{required:!1,tsType:{name:"ReactNode"},description:""},variant:{required:!1,tsType:{name:"union",raw:'"default" | "destructive"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"destructive"'}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};const D={title:"Components/A/Alert",component:C,tags:["autodocs"],args:{heading:"Account updated successfully",icon:e.jsx(c,{name:"circle-check"}),children:"Your profile information has been saved. Changes will be reflected immediately."},parameters:{design:B("5843-471","Alert · 컴포넌트 가이드")}},a={name:"대표 구성"},r={name:"위험 동작",args:{variant:"destructive",icon:e.jsx(c,{name:"circle-alert"}),heading:"결제 실패",children:"결제를 처리하지 못했습니다. 결제 수단을 확인한 뒤 다시 시도해 주세요."}},s={name:"동작",args:{icon:null,className:"max-w-[28rem]",heading:"다크 모드를 사용할 수 있습니다.",children:"프로필 설정에서 활성화해 주세요.",action:e.jsx(x,{size:"compact",className:"self-start",children:"켜기"})}},t={name:"사용자 지정 색상",args:{className:"border-[#fde68a] bg-[#fffbeb] text-[#78350f]",icon:e.jsx(c,{name:"triangle-alert"}),heading:"구독이 3일 후에 만료됩니다.",children:e.jsx("span",{className:"text-[#8b95a1]",children:"서비스 중단을 방지하려면 갱신하거나 유료 요금제로 변경해 주세요."})}},i={name:"화면 적용 예시",render:()=>e.jsx("div",{className:"grid justify-items-start bg-[#e7ebee] px-6 py-5",children:[a,r,s,t].map(u=>e.jsxs("section",{className:"grid w-full gap-3 first:mb-[59px] nth-[2]:mb-[57px] nth-[3]:mb-9",children:[e.jsx("h3",{className:"text-lg leading-[23px] font-bold",children:u.name}),e.jsx(C,{...D.args,...u.args})]},u.name))})};a.parameters={...a.parameters,design:o(["5843-546","Alert"])};r.parameters={...r.parameters,design:o(["5851-3964","위험 동작"])};s.parameters={...s.parameters,design:o(["5851-3979","동작"])};t.parameters={...t.parameters,design:o(["5851-3996","사용자 지정 색상"])};const L=["Default","Destructive","WithAction","CustomColors","Examples"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "대표 구성"
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "위험 동작",
  args: {
    variant: "destructive",
    icon: <LoungeIcon name="circle-alert" />,
    heading: "결제 실패",
    children: "결제를 처리하지 못했습니다. 결제 수단을 확인한 뒤 다시 시도해 주세요."
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "동작",
  args: {
    icon: null,
    className: "max-w-[28rem]",
    heading: "다크 모드를 사용할 수 있습니다.",
    children: "프로필 설정에서 활성화해 주세요.",
    action: <Button size="compact" className="self-start">켜기</Button>
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "사용자 지정 색상",
  args: {
    className: "border-[#fde68a] bg-[#fffbeb] text-[#78350f]",
    icon: <LoungeIcon name="triangle-alert" />,
    heading: "구독이 3일 후에 만료됩니다.",
    children: <span className="text-[#8b95a1]">서비스 중단을 방지하려면 갱신하거나 유료 요금제로 변경해 주세요.</span>
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "화면 적용 예시",
  render: () => <div className="grid justify-items-start bg-[#e7ebee] px-6 py-5">
      {[Default, Destructive, WithAction, CustomColors].map(story => <section key={story.name} className="grid w-full gap-3 first:mb-[59px] nth-[2]:mb-[57px] nth-[3]:mb-9">
          <h3 className="text-lg leading-[23px] font-bold">{story.name}</h3>
          <Alert {...meta.args} {...story.args} />
        </section>)}
    </div>
}`,...i.parameters?.docs?.source}}};export{t as CustomColors,a as Default,r as Destructive,i as Examples,s as WithAction,L as __namedExportsOrder,D as default};
