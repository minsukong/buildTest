import{j as e}from"./iframe-Dt9teZ-U.js";import{L as h}from"./icon-CF2dmgIz.js";import{B as d}from"./button-C-TuuA2W.js";import{u as v,D as j,e as y,f as L,a as T,c as w,d as E,b as c}from"./DialogTrigger-CgjQqifr.js";import{f as O,a as u}from"./figma-design-gKpLZAP4.js";import{T as S}from"./trash-CSc_yQ5J.js";import{c as _}from"./createLucideIcon-o7lVLiUF.js";import"./preload-helper-PPVm8Dsz.js";import"./plus-CMoN1yOi.js";import"./heart-DM4Hc0BR.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-COY7lo_R.js";import"./useButton-BG3h_6WU.js";import"./floating-ui.utils.dom-E3M_1weB.js";import"./useRenderElement-CnG_mxDU.js";import"./useOpenInteractionType-BMN0FtVU.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DQOcDSPR.js";import"./useOnMount-DXfXvy0u.js";import"./useAnimationFrame-CvHeir9e.js";import"./event-DtnnZ48M.js";import"./shared-BwuzQDa5.js";import"./env-BqL7ZbKB.js";import"./engine-DgEYdLxV.js";import"./FloatingRootStore-BQ0oGkB8.js";import"./useOpenChangeComplete-LEAPXRHl.js";import"./index--pTtpzVx.js";import"./getFiniteAnimations-9ZGB5sL_.js";import"./useBaseUiId-Cly4JnpH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./shadowDom-Dbo8Eic3.js";import"./composite-C2VzkfTJ.js";import"./constants-M0vQPnEJ.js";import"./reason-parts-zaJxIf6P.js";import"./element-6iDx3nUF.js";import"./index-BXjPtiyd.js";import"./useValueAsRef-BR8W32TS.js";import"./useValueChanged-CNlUX1pI.js";import"./usePopupHandleStore-_VOtGjw4.js";import"./composite-B3CuY9O_.js";import"./inertValue-Dl4WA_3z.js";import"./useClick-BUnoewW_.js";const C={name:"bluetooth",size:24,node:[["path",{d:"m7 7 10 10-5 5V2l5 5L7 17",key:"1q5490"}]]};C.node;const z=_(C);function q(l){return v("alert-dialog",l)}const N=j;function g({trigger:l,title:f,description:D,onConfirm:B,cancelLabel:A="취소",confirmLabel:x="확인",media:m,destructive:p,defaultOpen:b,width:o="default"}){return e.jsxs(q,{defaultOpen:b,children:[e.jsx(N,{render:e.jsx(d,{variant:"outline"}),children:l}),e.jsxs(y,{children:[e.jsx(L,{"data-motion":"fade",className:"fixed inset-0 z-50 bg-black/40"}),e.jsxs(T,{"data-motion":"scale","data-motion-position":"center",className:`fixed top-1/2 left-1/2 z-50 grid ${o==="wide"?"w-[26.5rem]":"w-80"} max-w-[calc(100%-2rem)] overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-lg`,children:[e.jsxs("div",{className:o==="wide"&&m?"grid grid-cols-[2.5rem_1fr] items-start gap-x-4 gap-y-1.5 p-4":o==="small"?"grid justify-items-center gap-1.5 p-4 text-center":"grid gap-1.5 p-4",children:[m&&e.jsx("div",{className:`grid size-10 place-items-center rounded-lg ${o==="wide"?"row-span-2":""} ${p?"bg-destructive-subtle text-destructive":"bg-muted"}`,children:m}),e.jsx(w,{className:"text-base leading-normal font-semibold",children:f}),e.jsx(E,{className:"text-sm leading-normal text-muted-foreground",children:D})]}),e.jsxs("div",{className:`flex justify-end gap-2 border-t bg-muted/50 p-4 ${o==="small"?"[&>button]:flex-1":""}`,children:[e.jsx(c,{render:e.jsx(d,{variant:"secondary",size:"lg"}),children:A}),e.jsx(c,{render:e.jsx(d,{variant:p?"destructive":"default",size:"lg"}),onClick:B,children:x})]})]})]})]})}g.__docgenInfo={description:"",methods:[],displayName:"AlertDialog",props:{trigger:{required:!0,tsType:{name:"string"},description:""},title:{required:!0,tsType:{name:"string"},description:""},description:{required:!0,tsType:{name:"string"},description:""},onConfirm:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},cancelLabel:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"취소"',computed:!1}},confirmLabel:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"확인"',computed:!1}},defaultOpen:{required:!1,tsType:{name:"boolean"},description:""},media:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},width:{required:!1,tsType:{name:"union",raw:'"default" | "small" | "wide"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"small"'},{name:"literal",value:'"wide"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},destructive:{required:!1,tsType:{name:"boolean"},description:""}}};const{fn:R}=__STORYBOOK_MODULE_TEST__,Te={title:"Components/A/Alert Dialog",component:g,tags:["autodocs"],args:{trigger:"확인 창 열기",title:"Are you absolutely sure?",description:"This action cannot be undone. This will permanently delete your account and remove your data from our servers.",cancelLabel:"Cancel",confirmLabel:"Continue",onConfirm:R()},parameters:{design:O("5843-574","Alert Dialog · 컴포넌트 가이드")}},n={},t={tags:["open-state"],args:{defaultOpen:!0}},a={tags:["open-state"],args:{width:"small",defaultOpen:!0,destructive:!0,media:e.jsx(S,{size:24}),title:"이 대화를 삭제할까요?",description:"이 대화가 영구 삭제됩니다. 대화에서 저장한 메모리는 설정에서 관리할 수 있습니다.",cancelLabel:"취소",confirmLabel:"삭제"}},r={tags:["open-state"],args:{width:"small",defaultOpen:!0,title:"액세서리 연결을 허용할까요?",description:"이 기기에 USB 액세서리 연결을 허용하시겠습니까?",cancelLabel:"허용 안 함",confirmLabel:"허용"}},s={tags:["open-state"],args:{defaultOpen:!0,width:"wide",media:e.jsx(h,{name:"circle-fading-plus",size:24}),title:"이 프로젝트를 공유할까요?",description:"이 링크가 있는 사람은 누구나 프로젝트를 보고 편집할 수 있습니다.",cancelLabel:"취소",confirmLabel:"공유"}},i={tags:["open-state"],args:{...r.args,media:e.jsx(z,{size:24})}};t.parameters={...t.parameters,design:u(["5843-598","Alert Dialog"])};a.parameters={...a.parameters,design:u(["5851-4091","위험 동작"])};r.parameters={...r.parameters,design:u(["5851-4013","작은 크기"])};s.parameters={...s.parameters,design:u(["5851-4037","미디어"])};i.parameters={...i.parameters,design:u(["5851-4064","미디어가 있는 작은 크기"])};const we=["Default","Opened","Destructive","Small","Media","SmallWithMedia"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    defaultOpen: true
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    width: "small",
    defaultOpen: true,
    destructive: true,
    media: <Trash size={24} />,
    title: "이 대화를 삭제할까요?",
    description: "이 대화가 영구 삭제됩니다. 대화에서 저장한 메모리는 설정에서 관리할 수 있습니다.",
    cancelLabel: "취소",
    confirmLabel: "삭제"
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    width: "small",
    defaultOpen: true,
    title: "액세서리 연결을 허용할까요?",
    description: "이 기기에 USB 액세서리 연결을 허용하시겠습니까?",
    cancelLabel: "허용 안 함",
    confirmLabel: "허용"
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    defaultOpen: true,
    width: "wide",
    media: <LoungeIcon name="circle-fading-plus" size={24} />,
    title: "이 프로젝트를 공유할까요?",
    description: "이 링크가 있는 사람은 누구나 프로젝트를 보고 편집할 수 있습니다.",
    cancelLabel: "취소",
    confirmLabel: "공유"
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    ...Small.args,
    media: <Bluetooth size={24} />
  }
}`,...i.parameters?.docs?.source}}};export{n as Default,a as Destructive,s as Media,t as Opened,r as Small,i as SmallWithMedia,we as __namedExportsOrder,Te as default};
