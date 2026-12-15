import{j as e,r as c}from"./iframe-Dt9teZ-U.js";import{B as g}from"./button-C-TuuA2W.js";import{I as u}from"./input-otp-DjQU_rsn.js";import{f as D,a as r}from"./figma-design-gKpLZAP4.js";import{R as v}from"./refresh-cw-BpxFLyA8.js";import"./preload-helper-PPVm8Dsz.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-COY7lo_R.js";import"./useButton-BG3h_6WU.js";import"./floating-ui.utils.dom-E3M_1weB.js";import"./useRenderElement-CnG_mxDU.js";import"./useControlled-D6gl9EfS.js";import"./useValueAsRef-BR8W32TS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./owner-CvMgaIeV.js";import"./useCompositeListItem-Dr-FN9C2.js";import"./useRegisterFieldControl-DtVqBj2o.js";import"./useBaseUiId-Cly4JnpH.js";import"./useAriaLabelledBy-CYgJ04Et.js";import"./useValueChanged-CNlUX1pI.js";import"./reason-parts-zaJxIf6P.js";import"./shadowDom-Dbo8Eic3.js";import"./DirectionContext-DKRhMNoF.js";import"./event-DtnnZ48M.js";import"./shared-BwuzQDa5.js";import"./env-BqL7ZbKB.js";import"./createLucideIcon-o7lVLiUF.js";const W={title:"Components/H–I/Input OTP",tags:["autodocs"],parameters:{design:D("5843-4333","Input OTP · 컴포넌트 가이드"),docs:{description:{component:"정해진 자릿수의 일회용 인증 코드를 입력받습니다."}}}},t={render:()=>e.jsx(u,{label:"인증번호",defaultValue:"1"})},s={render:()=>e.jsx(u,{label:"인증번호",disabled:!0,defaultValue:"123456"})},n={render:()=>e.jsx(u,{label:"인증번호",invalid:!0,defaultValue:"0"})},o={render:()=>e.jsx(u,{label:"인증번호",length:4,groupSize:4})},d={render:function(){const[a,C]=c.useState("");return e.jsxs("div",{className:"grid gap-2",children:[e.jsx(u,{label:"일회용 비밀번호",value:a,onChange:C}),e.jsx("output",{children:a||"일회용 비밀번호를 입력해 주세요."})]})}},l={render:()=>e.jsx(u,{label:"인증번호",validationType:"alphanumeric",defaultValue:"abc123"})},p={name:"PIN Slot",parameters:{docs:{description:{story:"결제 비밀번호처럼 값을 가려야 하는 PIN 입력입니다. 빈 칸, 포커스, 입력됨, 오류 상태를 함께 확인합니다."}}},render:()=>e.jsx("div",{className:"grid gap-4",children:[["빈 칸",{}],["입력 중",{defaultValue:"12"}],["입력됨",{defaultValue:"123456"}],["오류",{defaultValue:"123456",invalid:!0}]].map(([m,a])=>e.jsxs("div",{className:"grid gap-1.5",children:[e.jsx("span",{className:"text-sm font-medium",children:m}),e.jsx(u,{mask:!0,label:"결제 비밀번호 "+m,...a})]},m))})},i={render:function(){const[a,C]=c.useState("456123"),[x,B]=c.useState("이 이메일 주소를 더 이상 사용할 수 없습니다.");return e.jsxs("form",{className:"grid w-84 max-w-full gap-4 overflow-hidden rounded-xl border bg-card pt-4 text-sm",onSubmit:f=>{f.preventDefault(),B("인증번호가 입력됐습니다.")},children:[e.jsxs("div",{className:"grid gap-1 px-4",children:[e.jsx("h3",{className:"text-base font-medium",children:"로그인 인증"}),e.jsx("p",{className:"text-muted-foreground",children:"m@example.com으로 보낸 인증번호를 입력해 주세요."})]}),e.jsxs("div",{className:"grid gap-2 px-4",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsx("span",{className:"font-medium",children:"인증번호"}),e.jsxs(g,{type:"button",variant:"secondary",size:"xs",onClick:()=>{C(""),B("인증번호를 입력해 주세요.")},children:[e.jsx(v,{"aria-hidden":!0}),"인증번호 다시 보내기"]})]}),e.jsx(u,{label:"인증번호",name:"code",groupSize:3,value:a,onChange:C,required:!0}),e.jsx("p",{role:"status",className:"text-muted-foreground underline",children:x})]}),e.jsxs("div",{className:"flex items-center gap-2 border-t bg-muted p-4",children:[e.jsx(g,{type:"submit",variant:"secondary",disabled:a.length!==6,children:"인증"}),e.jsx("small",{className:"text-sm text-muted-foreground",children:"로그인에 문제가 있나요? 고객지원에 문의하세요."})]})]})}};t.parameters={...t.parameters,design:r(["5843-4357","Input OTP"])};s.parameters={...s.parameters,design:r(["5851-12490","비활성"])};n.parameters={...n.parameters,design:r(["5851-12517","오류 상태"])};o.parameters={...o.parameters,design:r(["5851-12532","숫자 네 자리"])};d.parameters={...d.parameters,design:r(["5851-12503","외부 상태로 제어"])};l.parameters={...l.parameters,design:r(["5851-12540","영문 및 숫자"])};i.parameters={...i.parameters,design:r(["5851-12553","폼"])};const X=["Default","Disabled","Invalid","SingleGroup","Controlled","Alphanumeric","PinSlot","Form"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <InputOTP label="인증번호" defaultValue="1" />
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <InputOTP label="인증번호" disabled defaultValue="123456" />
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <InputOTP label="인증번호" invalid defaultValue="0" />
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <InputOTP label="인증번호" length={4} groupSize={4} />
}`,...o.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function ControlledExample() {
    const [value, setValue] = useState("");
    return <div className="grid gap-2"><InputOTP label="일회용 비밀번호" value={value} onChange={setValue} /><output>{value || "일회용 비밀번호를 입력해 주세요."}</output></div>;
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <InputOTP label="인증번호" validationType="alphanumeric" defaultValue="abc123" />
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "PIN Slot",
  parameters: {
    docs: {
      description: {
        story: "결제 비밀번호처럼 값을 가려야 하는 PIN 입력입니다. 빈 칸, 포커스, 입력됨, 오류 상태를 함께 확인합니다."
      }
    }
  },
  render: () => <div className="grid gap-4">
    {([["빈 칸", {}], ["입력 중", {
      defaultValue: "12"
    }], ["입력됨", {
      defaultValue: "123456"
    }], ["오류", {
      defaultValue: "123456",
      invalid: true
    }]] as const).map(([title, props]) => <div key={title} className="grid gap-1.5"><span className="text-sm font-medium">{title}</span><InputOTP mask label={"결제 비밀번호 " + title} {...props} /></div>)}
  </div>
}`,...p.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: function VerificationForm() {
    const [code, setCode] = useState("456123");
    const [status, setStatus] = useState("이 이메일 주소를 더 이상 사용할 수 없습니다.");
    return <form className="grid w-84 max-w-full gap-4 overflow-hidden rounded-xl border bg-card pt-4 text-sm" onSubmit={event => {
      event.preventDefault();
      setStatus("인증번호가 입력됐습니다.");
    }}>
      <div className="grid gap-1 px-4"><h3 className="text-base font-medium">로그인 인증</h3><p className="text-muted-foreground">m@example.com으로 보낸 인증번호를 입력해 주세요.</p></div>
      <div className="grid gap-2 px-4">
        <div className="flex items-center justify-between gap-2"><span className="font-medium">인증번호</span><Button type="button" variant="secondary" size="xs" onClick={() => {
            setCode("");
            setStatus("인증번호를 입력해 주세요.");
          }}><RefreshCw aria-hidden />인증번호 다시 보내기</Button></div>
        <InputOTP label="인증번호" name="code" groupSize={3} value={code} onChange={setCode} required />
        <p role="status" className="text-muted-foreground underline">{status}</p>
      </div>
      <div className="flex items-center gap-2 border-t bg-muted p-4"><Button type="submit" variant="secondary" disabled={code.length !== 6}>인증</Button><small className="text-sm text-muted-foreground">로그인에 문제가 있나요? 고객지원에 문의하세요.</small></div>
    </form>;
  }
}`,...i.parameters?.docs?.source}}};export{l as Alphanumeric,d as Controlled,t as Default,s as Disabled,i as Form,n as Invalid,p as PinSlot,o as SingleGroup,X as __namedExportsOrder,W as default};
