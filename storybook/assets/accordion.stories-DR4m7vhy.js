import{r as n,j as t}from"./iframe-Dt9teZ-U.js";import{c as Ce}from"./utils-Bk382tBs.js";import{L as ne}from"./icon-CF2dmgIz.js";import{u as oe}from"./useControlled-D6gl9EfS.js";import{h as K,c as G,u as J}from"./floating-ui.utils.dom-E3M_1weB.js";import{E as ae,a as U,r as re}from"./useRenderElement-CnG_mxDU.js";import{C as se,u as ie}from"./useCompositeListItem-Dr-FN9C2.js";import{u as z}from"./useBaseUiId-Cly4JnpH.js";import{c as le,u as de,C as ce,a as Q,t as Be,b as pe}from"./useCollapsiblePanel-DW10ZC6k.js";import{t as me}from"./useOpenChangeComplete-LEAPXRHl.js";import{u as Ae}from"./useButton-BG3h_6WU.js";import{f as De,a as q}from"./figma-design-gKpLZAP4.js";import"./preload-helper-PPVm8Dsz.js";import"./createLucideIcon-o7lVLiUF.js";import"./plus-CMoN1yOi.js";import"./heart-DM4Hc0BR.js";import"./reason-parts-zaJxIf6P.js";import"./addEventListener-C7Nm7Zds.js";import"./useAnimationFrame-CvHeir9e.js";import"./useOnMount-DXfXvy0u.js";import"./useTimeout-DQOcDSPR.js";import"./useValueAsRef-BR8W32TS.js";import"./index--pTtpzVx.js";import"./getFiniteAnimations-9ZGB5sL_.js";const X=n.createContext(void 0);function Z(){const a=n.useContext(X);if(a===void 0)throw new Error(K(10));return a}const fe={value:()=>null},ge=n.forwardRef(function(C,l){const{render:A,className:c,disabled:s=!1,hiddenUntilFound:d,keepMounted:m,loopFocus:j,onValueChange:b,multiple:h=!1,orientation:B="vertical",value:x,defaultValue:E,style:v,...F}=C,y=E??ae,D=n.useRef([]),[e,r]=oe({controlled:x,default:y,name:"Accordion",state:"value"}),i=G((u,R,w)=>{let p;h?R?p=[...e,u]:p=e.filter(k=>k!==u):p=e[0]===u?[]:[u],b?.(p,w),!w.isCanceled&&r(p)}),o=n.useMemo(()=>({value:e,disabled:s,orientation:B}),[e,s,B]),f=n.useMemo(()=>({disabled:s,handleValueChange:i,hiddenUntilFound:d??!1,keepMounted:m??!1,state:o,value:e}),[s,i,d,m,o,e]),g=U("div",C,{state:o,ref:l,props:F,stateAttributesMapping:fe});return t.jsx(X.Provider,{value:f,children:t.jsx(se,{elementsRef:D,children:g})})}),ee=n.createContext(void 0);function _(){const a=n.useContext(ee);if(a===void 0)throw new Error(K(9));return a}const be="data-index",H={...le,index:a=>({[be]:String(a)}),...me,value:()=>null},he=n.forwardRef(function(C,l){const{className:A,disabled:c=!1,onOpenChange:s,render:d,value:m,style:j,...b}=C,{ref:h,index:B}=ie(),{disabled:x,handleValueChange:E,state:v,value:F}=Z(),y=z(),D=m??y,e=c||x,r=F.includes(D),i=G((V,T)=>{s?.(V,T),!T.isCanceled&&E(D,V,T)}),o=de({open:r,onOpenChange:i,disabled:e}),f=n.useMemo(()=>({...o,onOpenChange:i,state:{open:o.open,disabled:o.disabled,transitionStatus:o.transitionStatus}}),[o,i]),g=n.useMemo(()=>({...v,hidden:!r&&!o.mounted,index:B,disabled:e,open:r}),[o.mounted,e,B,r,v]),u=z(),[R,w]=n.useState(),p=R===null?void 0:R??u,k=n.useMemo(()=>({defaultTriggerId:u,open:r,state:g,setTriggerId:w,triggerId:p}),[u,r,g,w,p]),L=U("div",C,{state:g,ref:[l,h],props:b,stateAttributesMapping:H});return t.jsx(ce.Provider,{value:f,children:t.jsx(ee.Provider,{value:k,children:L})})}),xe=n.forwardRef(function(C,l){const{render:A,className:c,style:s,...d}=C,{state:m}=_();return U("h3",C,{state:m,ref:l,props:d,stateAttributesMapping:H})}),Ee={...H,...Be},ve=n.forwardRef(function(C,l){const{disabled:A,className:c,id:s,render:d,nativeButton:m=!0,style:j,...b}=C,{panelId:h,open:B,handleTrigger:x,disabled:E}=Q(),v=A||E,{getButtonProps:F,buttonRef:y}=Ae({disabled:v,native:m}),{defaultTriggerId:D,state:e,setTriggerId:r}=_(),i=s||void 0,o=i??D;return J(()=>(r(u=>i??(u===null?void 0:u)),()=>{r(u=>u===i?null:u)}),[i,r]),U("button",C,{state:e,ref:[l,y],props:[{"aria-controls":B?h:void 0,"aria-expanded":B,id:o,onClick:x},b,F],stateAttributesMapping:Ee})}),Fe="--accordion-panel-height",ye="--accordion-panel-width",we=n.forwardRef(function(C,l){const{className:A,hiddenUntilFound:c,keepMounted:s,id:d,render:m,style:j,...b}=C,{hiddenUntilFound:h,keepMounted:B}=Z(),{defaultPanelId:x,mounted:E,onOpenChange:v,open:F,setMounted:y,setOpen:D,setPanelIdState:e,transitionStatus:r}=Q(),i=c??h,o=s??B,f=d||void 0,g=d??x;J(()=>(e(O=>f??(O===null?void 0:O)),()=>{e(O=>O===f?null:O)}),[f,e]);const{height:u,props:R,ref:w,shouldPreventOpenAnimation:p,shouldRender:k,transitionStatus:L,width:V}=pe({externalRef:l,hiddenUntilFound:i,id:g,keepMounted:o,mounted:E,onOpenChange:v,open:F,setMounted:y,setOpen:D,transitionStatus:r}),{state:T,triggerId:ue}=_(),W={...T,transitionStatus:L},$=re(j,W),te=U("div",{...C,style:void 0},{state:W,ref:w,props:[R,{"aria-labelledby":ue,role:"region",style:{[Fe]:u===void 0?"auto":`${u}px`,[ye]:V===void 0?"auto":`${V}px`}},b,$?{style:$}:void 0,p?{style:{animationName:"none"}}:void 0],stateAttributesMapping:H});return k?te:null});function Y({items:a,multiple:C=!1,defaultValue:l,appearance:A="default"}){return t.jsx(ge,{multiple:C,defaultValue:l,className:Ce("w-full max-w-96 text-sm leading-normal",A==="bordered"&&"overflow-hidden rounded-lg border px-3",A==="card"&&"rounded-xl border bg-card p-4"),children:a.map(({title:c,content:s,disabled:d})=>t.jsxs(he,{value:c,disabled:d,className:"border-b last:border-b-0",children:[t.jsx(xe,{children:t.jsxs(ve,{className:"group flex min-h-10 w-full items-center gap-2 rounded-lg px-3 py-2.5 text-start text-sm font-medium hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:opacity-50",children:[t.jsx("span",{className:"min-w-0 flex-1 break-words",children:c}),t.jsx(ne,{name:"chevron-down","aria-hidden":!0,className:"size-4 shrink-0 transition-transform duration-200 group-aria-expanded:rotate-180"})]})}),t.jsx(we,{"data-motion":"disclosure",children:t.jsx("div",{className:"px-3 pb-2.5 text-muted-foreground",children:s})})]},c))})}Y.__docgenInfo={description:"",methods:[],displayName:"Accordion",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ title: string; content: React.ReactNode; disabled?: boolean }",signature:{properties:[{key:"title",value:{name:"string",required:!0}},{key:"content",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!0}},{key:"disabled",value:{name:"boolean",required:!1}}]}}],raw:"{ title: string; content: React.ReactNode; disabled?: boolean }[]"},description:""},appearance:{required:!1,tsType:{name:"union",raw:'"default" | "bordered" | "card"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"bordered"'},{name:"literal",value:'"card"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},multiple:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},defaultValue:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""}}};const Xe={title:"Components/A/Accordion",component:Y,tags:["autodocs"],args:{items:[{title:"How do I reset my password?",content:"Click on 'Forgot Password' on the login page, enter your email address, and we'll send you a link to reset your password. The link will expire in 24 hours."},{title:"Can I change my subscription plan?",content:"You can change your plan in your account settings."},{title:"What payment methods do you accept?",content:"Check the available payment methods at checkout."}],defaultValue:["How do I reset my password?"]},parameters:{design:De("5843-371","Accordion · 컴포넌트 가이드")}},M={},P={args:{multiple:!0,items:[{title:"알림 설정",content:"알림 수신 방법을 관리합니다. 업데이트 이메일 알림이나 모바일 푸시 알림을 켤 수 있습니다."},{title:"개인정보 및 보안",content:"개인정보 및 보안 설정을 관리합니다. 2단계 인증, 연결된 기기, 로그인 세션 및 데이터 공유를 설정할 수 있습니다. 데이터를 내려받거나 계정을 삭제할 수도 있습니다."},{title:"청구 및 구독",content:"현재 요금제와 결제 내역, 예정된 청구서를 확인할 수 있습니다. 결제 수단, 요금제 변경과 구독 해지도 가능합니다."}],defaultValue:["알림 설정","개인정보 및 보안","청구 및 구독"]}},I={args:{defaultValue:[],items:[{title:"계정 이용 내역을 확인할 수 있나요?",content:"계정 설정에서 확인할 수 있습니다.",disabled:!1},{title:"프리미엄 기능 안내",content:"프리미엄 기능 안내",disabled:!0},{title:"이메일 주소를 어떻게 변경하나요?",content:"계정 설정에서 변경할 수 있습니다.",disabled:!1}]}},S={args:{appearance:"bordered",items:[{title:"요금은 어떻게 청구되나요?",content:"월간 및 연간 요금제를 제공합니다. 요금은 결제 주기 시작일에 청구되며 언제든 해지할 수 있습니다. 모든 요금제에 자동 백업과 연중무휴 지원, 무제한 팀원이 포함됩니다."},{title:"제 데이터가 안전한가요?",content:"보안 설정에서 확인할 수 있습니다."},{title:"어떤 연동 기능을 지원하나요?",content:"연동 설정에서 확인할 수 있습니다."}],defaultValue:["요금은 어떻게 청구되나요?"]}},N={render:()=>t.jsxs("section",{className:"grid w-full max-w-96 gap-3 rounded-xl border bg-card p-4",children:[t.jsxs("header",{children:[t.jsx("h3",{className:"font-semibold",children:"구독 및 청구"}),t.jsx("p",{className:"text-sm text-muted-foreground",children:"계정, 요금제, 결제 및 해지에 관한 자주 묻는 질문입니다."})]}),t.jsx(Y,{items:[{title:"어떤 구독 요금제가 있나요?",content:"입문형, 전문가형, 기업형 요금제가 있습니다. 요금제에 따라 저장공간, API 접근, 우선 지원 및 협업 기능이 달라집니다."},{title:"요금은 어떻게 청구되나요?",content:"월간 및 연간 요금제를 제공합니다. 요금은 결제 주기 시작일에 청구되며 언제든 해지할 수 있습니다. 모든 요금제에 자동 백업과 연중무휴 지원, 무제한 팀원이 포함됩니다."},{title:"구독을 어떻게 해지하나요?",content:"구독 설정에서 확인할 수 있습니다."}],defaultValue:["어떤 구독 요금제가 있나요?"]})]})};M.parameters={...M.parameters,design:q(["5843-451","Accordion"])};P.parameters={...P.parameters,design:q(["5851-3932","여러 항목"])};I.parameters={...I.parameters,design:q(["5851-3939","비활성"])};S.parameters={...S.parameters,design:q(["5851-3946","테두리"])};N.parameters={...N.parameters,design:q(["5851-3953","카드"])};const Ze=["Default","Multiple","Disabled","Bordered","Card"];M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:"{}",...M.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: true,
    items: [{
      "title": "알림 설정",
      "content": "알림 수신 방법을 관리합니다. 업데이트 이메일 알림이나 모바일 푸시 알림을 켤 수 있습니다."
    }, {
      "title": "개인정보 및 보안",
      "content": "개인정보 및 보안 설정을 관리합니다. 2단계 인증, 연결된 기기, 로그인 세션 및 데이터 공유를 설정할 수 있습니다. 데이터를 내려받거나 계정을 삭제할 수도 있습니다."
    }, {
      "title": "청구 및 구독",
      "content": "현재 요금제와 결제 내역, 예정된 청구서를 확인할 수 있습니다. 결제 수단, 요금제 변경과 구독 해지도 가능합니다."
    }],
    defaultValue: ["알림 설정", "개인정보 및 보안", "청구 및 구독"]
  }
}`,...P.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: [],
    items: [{
      "title": "계정 이용 내역을 확인할 수 있나요?",
      "content": "계정 설정에서 확인할 수 있습니다.",
      "disabled": false
    }, {
      "title": "프리미엄 기능 안내",
      "content": "프리미엄 기능 안내",
      "disabled": true
    }, {
      "title": "이메일 주소를 어떻게 변경하나요?",
      "content": "계정 설정에서 변경할 수 있습니다.",
      "disabled": false
    }]
  }
}`,...I.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "bordered",
    items: [{
      "title": "요금은 어떻게 청구되나요?",
      "content": "월간 및 연간 요금제를 제공합니다. 요금은 결제 주기 시작일에 청구되며 언제든 해지할 수 있습니다. 모든 요금제에 자동 백업과 연중무휴 지원, 무제한 팀원이 포함됩니다."
    }, {
      "title": "제 데이터가 안전한가요?",
      "content": "보안 설정에서 확인할 수 있습니다."
    }, {
      "title": "어떤 연동 기능을 지원하나요?",
      "content": "연동 설정에서 확인할 수 있습니다."
    }],
    defaultValue: ["요금은 어떻게 청구되나요?"]
  }
}`,...S.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <section className="grid w-full max-w-96 gap-3 rounded-xl border bg-card p-4">
  <header><h3 className="font-semibold">구독 및 청구</h3><p className="text-sm text-muted-foreground">계정, 요금제, 결제 및 해지에 관한 자주 묻는 질문입니다.</p></header>
  <Accordion items={[{
      "title": "어떤 구독 요금제가 있나요?",
      "content": "입문형, 전문가형, 기업형 요금제가 있습니다. 요금제에 따라 저장공간, API 접근, 우선 지원 및 협업 기능이 달라집니다."
    }, {
      "title": "요금은 어떻게 청구되나요?",
      "content": "월간 및 연간 요금제를 제공합니다. 요금은 결제 주기 시작일에 청구되며 언제든 해지할 수 있습니다. 모든 요금제에 자동 백업과 연중무휴 지원, 무제한 팀원이 포함됩니다."
    }, {
      "title": "구독을 어떻게 해지하나요?",
      "content": "구독 설정에서 확인할 수 있습니다."
    }]} defaultValue={["어떤 구독 요금제가 있나요?"]} />
</section>
}`,...N.parameters?.docs?.source}}};export{S as Bordered,N as Card,M as Default,I as Disabled,P as Multiple,Ze as __namedExportsOrder,Xe as default};
