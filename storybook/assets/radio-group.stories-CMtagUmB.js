import{r as c,j as e}from"./iframe-BJe2UAbY.js";import{a as m,R as n}from"./radio-group-D_qfX4kW.js";import{f as u,a as B}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Bk382tBs.js";const D=[{value:"default",label:"Default",description:"Standard spacing for most use cases."},{value:"comfortable",label:"Comfortable",description:"More space between elements."},{value:"compact",label:"Compact",description:"Minimal spacing for dense layouts."}];function A(i){return e.jsx("div",{className:"w-fit max-w-full",children:e.jsx(n,{label:"항목 간격",hideLabel:!0,defaultValue:"default",options:D,...i})})}const x={title:"Components/P–R/Radio Group",tags:["autodocs"],parameters:{design:B("5843-6029","Radio Group · 컴포넌트 가이드"),docs:{description:{component:"연관된 선택지 중 하나를 선택합니다. 항목별 보조 설명과 그룹 오류·비활성을 지원합니다."}}}},a={render:()=>e.jsx(A,{})},r={render:()=>e.jsx(n,{label:"비활성",options:["옵션 1","옵션 2"],disabled:!0})},s={render:()=>e.jsxs("div",{children:[e.jsx("p",{children:"알림을 받을 방법을 선택해 주세요."}),e.jsx(n,{label:"알림 환경 설정",options:["이메일만 받기","문자만 받기","이메일과 문자 모두 받기"],invalid:!0})]})},o={render:()=>e.jsx("div",{className:"max-w-sm [&_label]:rounded-lg [&_label]:border [&_label]:p-3",children:e.jsx(n,{hideLabel:!0,label:"요금제",defaultValue:"plus",options:[{value:"plus",label:"플러스",description:"개인과 소규모 팀에 적합합니다."},{value:"pro",label:"프로",description:"성장 중인 기업에 적합합니다."},{value:"enterprise",label:"기업형",description:"대규모 팀과 기업에 적합합니다."}]})})},C={render:()=>e.jsxs("fieldset",{children:[e.jsx("legend",{children:"구독 요금제"}),e.jsx("p",{children:"연간 및 평생 요금제를 이용하면 비용을 줄일 수 있습니다."}),e.jsx(n,{hideLabel:!0,label:"구독 요금제",options:["월간($9.99/월)","연간($99.99/년)","평생 이용권($299.99)"]})]})},t={name:"가로 배치",render:()=>e.jsx(n,{orientation:"horizontal",label:"결제방법",options:["간편결제","일반결제","해외결제"],defaultValue:"간편결제"}),parameters:{design:u(["8347-52122","가로 배치"])}},l={name:"카드형 선택",render:function(){const[d,p]=c.useState("a");return e.jsx(m,{label:"카드 선택",showControl:!0,value:d,onChange:p,options:[{value:"a",content:"메리어트 본보이"},{value:"b",content:"JADE Classic"}]})},parameters:{design:u(["8059-3291","카드형 선택"])}};a.parameters={...a.parameters,design:u(["5843-6138","RadioGroup"])};r.parameters={...r.parameters,design:u(["5851-15334","비활성"])};s.parameters={...s.parameters,design:u(["5851-15341","오류 상태"])};o.parameters={...o.parameters,design:u(["5851-15311","선택 카드"])};C.parameters={...C.parameters,design:u(["5851-15321","입력 필드 묶음"])};const h=["Default","Disabled","Invalid","ChoiceCard","Fieldset","Horizontal","Cards"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <Example />
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroup label="비활성" options={["옵션 1", "옵션 2"]} disabled />
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div><p>알림을 받을 방법을 선택해 주세요.</p><RadioGroup label="알림 환경 설정" options={["이메일만 받기", "문자만 받기", "이메일과 문자 모두 받기"]} invalid /></div>
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <fieldset><legend>구독 요금제</legend><p>연간 및 평생 요금제를 이용하면 비용을 줄일 수 있습니다.</p><RadioGroup hideLabel label="구독 요금제" options={["월간($9.99/월)", "연간($99.99/년)", "평생 이용권($299.99)"]} /></fieldset>
}`,...C.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "가로 배치",
  render: () => <RadioGroup orientation="horizontal" label="결제방법" options={["간편결제", "일반결제", "해외결제"]} defaultValue="간편결제" />,
  parameters: {
    design: figmaDesign(["8347-52122", "가로 배치"])
  }
}`,...t.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "카드형 선택",
  render: function Cards() {
    const [value, setValue] = useState("a");
    return <RadioCardGroup label="카드 선택" showControl value={value} onChange={setValue} options={[{
      value: "a",
      content: "메리어트 본보이"
    }, {
      value: "b",
      content: "JADE Classic"
    }]} />;
  },
  parameters: {
    design: figmaDesign(["8059-3291", "카드형 선택"])
  }
}`,...l.parameters?.docs?.source}}};export{l as Cards,o as ChoiceCard,a as Default,r as Disabled,C as Fieldset,t as Horizontal,s as Invalid,h as __namedExportsOrder,x as default};
