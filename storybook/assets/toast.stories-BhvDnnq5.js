import{j as e,r as g}from"./iframe-BJCqelJP.js";import{B as x}from"./button-CngJ0eIi.js";import{T as C}from"./toast-CohX-INA.js";import{f,a as i}from"./figma-design-gKpLZAP4.js";import"./preload-helper-PPVm8Dsz.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-M5LAZHLR.js";import"./useButton-C-SipVnp.js";import"./floating-ui.utils.dom-fdL_FqU1.js";import"./useRenderElement-By3d2Hn_.js";import"./icon-7KJnBoKV.js";import"./createLucideIcon-C3odZqhd.js";import"./plus-CD7IFxFx.js";import"./heart-Kwl8QMjs.js";function p({status:d}){const s=d?{success:"이벤트가 생성됐습니다.",info:"행사 시작 10분 전까지 도착해 주세요.",warning:"이벤트 시작 시간은 오전 8시 이후로 설정해 주세요.",error:"이벤트를 만들지 못했습니다."}[d]:"Event has been created",[m,l]=g.useState(s),r=g.useCallback(()=>l(""),[]);return e.jsxs(e.Fragment,{children:[e.jsx(x,{variant:"outline",onClick:()=>l(s),children:"토스트 띄우기"}),e.jsx(C,{message:m,duration:0,onDismiss:r,status:d})]})}const y={title:"Components/T/Toast",tags:["autodocs"],parameters:{design:f("5843-7645","Toast · 컴포넌트 가이드"),docs:{description:{component:"상태 메시지를 안내하고 닫을 때 종료 애니메이션 뒤에 화면에서 제거합니다."}}}},t={render:()=>e.jsx(p,{})},a={render:()=>e.jsx(p,{status:"success"})},n={render:()=>e.jsx(p,{status:"error"})},o={render:()=>e.jsx(p,{status:"info"})},u={render:()=>e.jsx(p,{status:"warning"})},c={name:"Promise",render:function(){const[s,m]=g.useState("pending"),l=g.useCallback(()=>m(null),[]);return e.jsxs(e.Fragment,{children:[e.jsx(x,{disabled:s==="pending",onClick:async()=>{m("pending"),await new Promise(r=>window.setTimeout(r,1200)),m(r=>r==="pending"?"success":r)},children:"이벤트 생성"}),e.jsx(C,{status:s??void 0,message:s==="pending"?"이벤트 생성 중…":s==="success"?"이벤트가 생성됐습니다.":"",onDismiss:l})]})}};t.parameters={...t.parameters,design:i(["5843-7669","Toast"])};a.parameters={...a.parameters,design:i(["5851-16978","성공"])};n.parameters={...n.parameters,design:i(["5851-17020","오류"])};o.parameters={...o.parameters,design:i(["5851-16992","안내"])};u.parameters={...u.parameters,design:i(["5851-17006","경고"])};c.parameters={...c.parameters,design:i(["5851-17034","비동기 처리"])};const I=["Default","Success","ErrorStatus","Info","Warning","PromiseResult"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <Example />
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <Example status="success" />
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <Example status="error" />
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Example status="info" />
}`,...o.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Example status="warning" />
}`,...u.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};export{t as Default,n as ErrorStatus,o as Info,c as PromiseResult,a as Success,u as Warning,I as __namedExportsOrder,y as default};
