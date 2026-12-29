import{j as C}from"./iframe-BJe2UAbY.js";import{A as p}from"./alert-dialog-DMJ4sKnV.js";import{a as c,f as o}from"./figma-design-r11OZ9PX.js";import{T as m}from"./trash-Mg0i_OTz.js";import{c as l}from"./createLucideIcon-CHcugZU6.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BTmM6DoZ.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-BVeP3l1b.js";import"./useButton-B70ybO0l.js";import"./floating-ui.utils.dom-CcCKGxdF.js";import"./useRenderElement-Dqk3gsYn.js";import"./layer-state-Bomi-Miy.js";import"./DialogTrigger-DTZFdLbX.js";import"./useOpenInteractionType-fQ44HBVi.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-tFPy4Q8d.js";import"./useOnMount-BVblpVav.js";import"./useAnimationFrame-6LQoVdJ2.js";import"./event-DtnnZ48M.js";import"./shared-BwuzQDa5.js";import"./env-BqL7ZbKB.js";import"./engine-DgEYdLxV.js";import"./FloatingRootStore-BaTfJQ3K.js";import"./useOpenChangeComplete-t7Vp8bPd.js";import"./index-CXgzC3vQ.js";import"./getFiniteAnimations-9ZGB5sL_.js";import"./useBaseUiId-BVoC0Oue.js";import"./visuallyHidden-BsIGJQ4u.js";import"./shadowDom-CvSH5Wbk.js";import"./composite-CeakQb1i.js";import"./constants-M0vQPnEJ.js";import"./reason-parts-DqR64Td2.js";import"./element-BefoxkcD.js";import"./index-DAAK4rx_.js";import"./useValueAsRef-dqXcyBUj.js";import"./useValueChanged-C9aSaQav.js";import"./usePopupHandleStore-CIS0jXkj.js";import"./inertValue-z4fPXtA8.js";import"./useClick-B4JG4wBg.js";import"./DialogPopup-BlNr4oDS.js";import"./composite-kob5Md3I.js";const n={name:"bluetooth",size:24,node:[["path",{d:"m7 7 10 10-5 5V2l5 5L7 17",key:"1q5490"}]]};n.node;const d=l(n),{fn:i}=__STORYBOOK_MODULE_TEST__,oe={title:"Components/A/Alert Dialog",component:p,tags:["autodocs"],args:{trigger:"확인 창 열기",title:"Are you absolutely sure?",description:"This action cannot be undone. This will permanently delete your account and remove your data from our servers.",cancelLabel:"Cancel",confirmLabel:"Continue",onConfirm:i()},parameters:{design:c("5843-574","Dialog · 컴포넌트 가이드")}},s={},e={tags:["open-state"],args:{defaultOpen:!0,title:"액세서리 연결을 허용할까요?",description:"이 기기에 USB 액세서리 연결을 허용하시겠습니까?",cancelLabel:"허용 안 함",confirmLabel:"허용"}},u={tags:["open-state"],args:{...e.args,media:C.jsx(d,{})}},r={tags:["open-state"],args:{defaultOpen:!0,destructive:!0,media:C.jsx(m,{}),title:"이 대화를 삭제할까요?",description:"이 대화가 영구 삭제됩니다. 대화에서 저장한 메모리는 설정에서 관리할 수 있습니다.",cancelLabel:"취소",confirmLabel:"삭제"}},t={tags:["open-state"],args:{...e.args,cancelLabel:"허용안함",link:{label:"1:1 문의",onClick:i()}}},a={tags:["open-state"],args:{defaultOpen:!0,title:"알림",description:"입력하신 정보와 일치하는 회원이 없습니다.",cancelLabel:null,confirmLabel:"확인"}};e.parameters={...e.parameters,design:o(["5851-4016","대표 구성"])};u.parameters={...u.parameters,design:o(["5851-4064","아이콘"])};r.parameters={...r.parameters,design:o(["5851-4091","위험 동작"])};t.parameters={...t.parameters,design:o(["7556-12893","보조 링크"])};a.parameters={...a.parameters,design:o(["1861-670","Dialog 원본 컴포넌트"])};const se=["Default","Opened","Media","Destructive","WithLink","SingleAction"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    defaultOpen: true,
    title: "액세서리 연결을 허용할까요?",
    description: "이 기기에 USB 액세서리 연결을 허용하시겠습니까?",
    cancelLabel: "허용 안 함",
    confirmLabel: "허용"
  }
}`,...e.parameters?.docs?.source},description:{story:"대표 구성: 가운데 정렬 제목·설명 + 테두리형/기본 버튼(48px).",...e.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    ...Opened.args,
    media: <Bluetooth />
  }
}`,...u.parameters?.docs?.source},description:{story:"아이콘: 40px 회색 상자 안 24px 아이콘.",...u.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    defaultOpen: true,
    destructive: true,
    media: <Trash />,
    title: "이 대화를 삭제할까요?",
    description: "이 대화가 영구 삭제됩니다. 대화에서 저장한 메모리는 설정에서 관리할 수 있습니다.",
    cancelLabel: "취소",
    confirmLabel: "삭제"
  }
}`,...r.parameters?.docs?.source},description:{story:"위험 동작: 확인 버튼은 빨간 채움, 아이콘 상자는 회색 그대로.",...r.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    ...Opened.args,
    cancelLabel: "허용안함",
    link: {
      label: "1:1 문의",
      onClick: fn()
    }
  }
}`,...t.parameters?.docs?.source},description:{story:"보조 링크: 버튼 두 개 아래 밑줄 링크.",...t.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    defaultOpen: true,
    title: "알림",
    description: "입력하신 정보와 일치하는 회원이 없습니다.",
    cancelLabel: null,
    confirmLabel: "확인"
  }
}`,...a.parameters?.docs?.source},description:{story:"버튼 하나: 안내만 하고 닫는 경우(cancelLabel null).",...a.parameters?.docs?.description}}};export{s as Default,r as Destructive,u as Media,e as Opened,a as SingleAction,t as WithLink,se as __namedExportsOrder,oe as default};
