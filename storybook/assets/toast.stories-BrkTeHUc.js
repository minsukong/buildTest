import{j as s,r as g}from"./iframe-BJe2UAbY.js";import{B as S}from"./button-BTmM6DoZ.js";import{T as x,S as B}from"./toast-CVv80vjL.js";import{f as r,a as D}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-BVeP3l1b.js";import"./useButton-B70ybO0l.js";import"./floating-ui.utils.dom-CcCKGxdF.js";import"./useRenderElement-Dqk3gsYn.js";import"./icon-BgzEs8ps.js";import"./createLucideIcon-CHcugZU6.js";import"./trash-Mg0i_OTz.js";import"./plus-BrIU1qCC.js";import"./heart-pwn9Aadt.js";function p({status:d}){const e=d?{success:"이벤트가 생성됐습니다.",info:"행사 시작 10분 전까지 도착해 주세요.",warning:"이벤트 시작 시간은 오전 8시 이후로 설정해 주세요.",error:"이벤트를 만들지 못했습니다."}[d]:"Event has been created",[m,C]=g.useState(e),a=g.useCallback(()=>C(""),[]);return s.jsxs(s.Fragment,{children:[s.jsx(S,{variant:"outline",onClick:()=>C(e),children:"토스트 띄우기"}),s.jsx(x,{message:m,duration:0,onDismiss:a,status:d})]})}const W={title:"Components/T/Toast",tags:["autodocs"],parameters:{design:D("5843-7645","Toast · 컴포넌트 가이드"),docs:{description:{component:"상태 메시지를 안내하고 닫을 때 종료 애니메이션 뒤에 화면에서 제거합니다."}}}},t={render:()=>s.jsx(p,{})},n={render:()=>s.jsx(p,{status:"success"})},u={render:()=>s.jsx(p,{status:"error"})},o={render:()=>s.jsx(p,{status:"info"})},c={render:()=>s.jsx(p,{status:"warning"})},i={name:"Promise",render:function(){const[e,m]=g.useState("pending"),C=g.useCallback(()=>m(null),[]);return s.jsxs(s.Fragment,{children:[s.jsx(S,{disabled:e==="pending",onClick:async()=>{m("pending"),await new Promise(a=>window.setTimeout(a,1200)),m(a=>a==="pending"?"success":a)},children:"이벤트 생성"}),s.jsx(x,{status:e??void 0,message:e==="pending"?"이벤트 생성 중…":e==="success"?"이벤트가 생성됐습니다.":"",onDismiss:C})]})}},l={name:"스낵바 (화면 아래 알림)",render:()=>s.jsxs("div",{className:"grid gap-3",children:[s.jsx(B,{status:"success",children:"카드를 삭제했어요."}),s.jsx(B,{status:"error",children:"잠시 후 다시 시도해 주세요."})]}),parameters:{design:r(["8903-5057","스낵바 (화면 아래 알림)"])}};t.parameters={...t.parameters,design:r(["5843-7669","Toast"])};n.parameters={...n.parameters,design:r(["5851-16978","성공"])};u.parameters={...u.parameters,design:r(["5851-17020","오류"])};o.parameters={...o.parameters,design:r(["5851-16992","안내"])};c.parameters={...c.parameters,design:r(["5851-17006","경고"])};i.parameters={...i.parameters,design:r(["5851-17034","비동기 처리"])};const _=["Default","Success","ErrorStatus","Info","Warning","PromiseResult","SnackbarStatus"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <Example />
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <Example status="success" />
}`,...n.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Example status="error" />
}`,...u.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Example status="info" />
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Example status="warning" />
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Promise",
  render: function PromiseExample() {
    const [status, setStatus] = useState<"pending" | "success" | null>("pending");
    const close = useCallback(() => setStatus(null), []);
    return <><Button disabled={status === "pending"} onClick={async () => {
        setStatus("pending");
        await new Promise<void>(resolve => window.setTimeout(resolve, 1200));
        setStatus(current => current === "pending" ? "success" : current);
      }}>이벤트 생성</Button>
    <Toast status={status ?? undefined} message={status === "pending" ? "이벤트 생성 중…" : status === "success" ? "이벤트가 생성됐습니다." : ""} onDismiss={close} /></>;
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "스낵바 (화면 아래 알림)",
  render: () => <div className="grid gap-3"><Snackbar status="success">카드를 삭제했어요.</Snackbar><Snackbar status="error">잠시 후 다시 시도해 주세요.</Snackbar></div>,
  parameters: {
    design: figmaDesign(["8903-5057", "스낵바 (화면 아래 알림)"])
  }
}`,...l.parameters?.docs?.source}}};export{t as Default,u as ErrorStatus,o as Info,i as PromiseResult,l as SnackbarStatus,n as Success,c as Warning,_ as __namedExportsOrder,W as default};
