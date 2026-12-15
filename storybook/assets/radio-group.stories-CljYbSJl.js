import{j as e}from"./iframe-BIn2ZaAT.js";import{R as o}from"./radio-group-D0h15p2P.js";import{f as i,a as l}from"./figma-design-gKpLZAP4.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Bk382tBs.js";const t=[{value:"default",label:"Default",description:"Standard spacing for most use cases."},{value:"comfortable",label:"Comfortable",description:"More space between elements."},{value:"compact",label:"Compact",description:"Minimal spacing for dense layouts."}];function n(d){return e.jsx("div",{className:"w-fit max-w-full",children:e.jsx(o,{label:"항목 간격",hideLabel:!0,defaultValue:"default",options:t,...d})})}const b={title:"Components/P–R/Radio Group",tags:["autodocs"],parameters:{design:i("5843-6029","Radio Group · 컴포넌트 가이드"),docs:{description:{component:"연관된 선택지 중 하나를 선택합니다. 항목별 보조 설명과 그룹 오류·비활성을 지원합니다."}}}},u={render:()=>e.jsx(n,{})},a={render:()=>e.jsx(o,{label:"비활성",options:["옵션 1","옵션 2"],disabled:!0})},r={render:()=>e.jsxs("div",{children:[e.jsx("p",{children:"알림을 받을 방법을 선택해 주세요."}),e.jsx(o,{label:"알림 환경 설정",options:["이메일만 받기","문자만 받기","이메일과 문자 모두 받기"],invalid:!0})]})},s={render:()=>e.jsx("div",{className:"max-w-sm [&_label]:rounded-lg [&_label]:border [&_label]:p-3",children:e.jsx(o,{hideLabel:!0,label:"요금제",defaultValue:"plus",options:[{value:"plus",label:"플러스",description:"개인과 소규모 팀에 적합합니다."},{value:"pro",label:"프로",description:"성장 중인 기업에 적합합니다."},{value:"enterprise",label:"기업형",description:"대규모 팀과 기업에 적합합니다."}]})})},C={render:()=>e.jsxs("fieldset",{children:[e.jsx("legend",{children:"구독 요금제"}),e.jsx("p",{children:"연간 및 평생 요금제를 이용하면 비용을 줄일 수 있습니다."}),e.jsx(o,{hideLabel:!0,label:"구독 요금제",options:["월간($9.99/월)","연간($99.99/년)","평생 이용권($299.99)"]})]})};u.parameters={...u.parameters,design:l(["5843-6138","RadioGroup"])};a.parameters={...a.parameters,design:l(["5851-15334","비활성"])};r.parameters={...r.parameters,design:l(["5851-15341","오류 상태"])};s.parameters={...s.parameters,design:l(["5851-15311","선택 카드"])};C.parameters={...C.parameters,design:l(["5851-15321","입력 필드 묶음"])};const A=["Default","Disabled","Invalid","ChoiceCard","Fieldset"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Example />
}`,...u.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroup label="비활성" options={["옵션 1", "옵션 2"]} disabled />
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <div><p>알림을 받을 방법을 선택해 주세요.</p><RadioGroup label="알림 환경 설정" options={["이메일만 받기", "문자만 받기", "이메일과 문자 모두 받기"]} invalid /></div>
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div className="max-w-sm [&_label]:rounded-lg [&_label]:border [&_label]:p-3"><RadioGroup hideLabel label="요금제" defaultValue="plus" options={[{
      value: "plus",
      label: "플러스",
      description: "개인과 소규모 팀에 적합합니다."
    }, {
      value: "pro",
      label: "프로",
      description: "성장 중인 기업에 적합합니다."
    }, {
      value: "enterprise",
      label: "기업형",
      description: "대규모 팀과 기업에 적합합니다."
    }]} /></div>
}`,...s.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <fieldset><legend>구독 요금제</legend><p>연간 및 평생 요금제를 이용하면 비용을 줄일 수 있습니다.</p><RadioGroup hideLabel label="구독 요금제" options={["월간($9.99/월)", "연간($99.99/년)", "평생 이용권($299.99)"]} /></fieldset>
}`,...C.parameters?.docs?.source}}};export{s as ChoiceCard,u as Default,a as Disabled,C as Fieldset,r as Invalid,A as __namedExportsOrder,b as default};
