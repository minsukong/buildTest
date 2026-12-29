import{j as a,r as i}from"./iframe-BJe2UAbY.js";import{A as c,a as p}from"./agreement-list-DZ1z0oWD.js";import{f as u,a as d}from"./figma-design-r11OZ9PX.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Bk382tBs.js";import"./checkbox-DAD8C5gs.js";import"./icon-BgzEs8ps.js";import"./createLucideIcon-CHcugZU6.js";import"./trash-Mg0i_OTz.js";import"./plus-BrIU1qCC.js";import"./heart-pwn9Aadt.js";import"./useRenderElement-Dqk3gsYn.js";import"./useControlled-BQbpaTH3.js";import"./floating-ui.utils.dom-CcCKGxdF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useLabelableId-CaXhr5v-.js";import"./useBaseUiId-BVoC0Oue.js";import"./useButton-B70ybO0l.js";import"./FieldItemContext-B6z6GDy2.js";import"./useAriaLabelledBy-Bt8CrmG5.js";import"./reason-parts-DqR64Td2.js";import"./useValueChanged-C9aSaQav.js";import"./useOpenChangeComplete-t7Vp8bPd.js";import"./useAnimationFrame-6LQoVdJ2.js";import"./useOnMount-BVblpVav.js";import"./index-CXgzC3vQ.js";import"./getFiniteAnimations-9ZGB5sL_.js";const I={title:"Components/A/Agreement List",tags:["autodocs"],parameters:{design:d("7996-54009","Agreement List · 사용 화면"),contentWidth:335,docs:{description:{component:"약관 전체 동의와 항목별 동의, 전문 보기를 한 묶음으로 보여 줍니다."}}}},l=[{id:"service",label:"서비스 이용약관"},{id:"privacy",label:"개인정보 수집·이용"},{id:"marketing",label:"혜택 알림 받기",required:!1}];function m({initial:s=[]}){const[n,o]=i.useState(s);return a.jsx(p,{items:l,value:n,onChange:o,onView:()=>{}})}const e={name:"전체 동의 묶음",render:()=>a.jsx(m,{})},r={name:"모두 동의",render:()=>a.jsx(m,{initial:["service","privacy","marketing"]})},t={name:"한 줄 동의",render:function(){const[n,o]=i.useState(!0);return a.jsx(c,{label:"동의합니다.",checked:n,onChange:o})},parameters:{design:u(["8347-52122","한 줄 동의"])}},J=["Default","Checked","Single"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "전체 동의 묶음",
  render: () => <Example />
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "모두 동의",
  render: () => <Example initial={["service", "privacy", "marketing"]} />
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "한 줄 동의",
  render: function Single() {
    const [checked, setChecked] = useState(true);
    return <AgreementCheck label="동의합니다." checked={checked} onChange={setChecked} />;
  },
  parameters: {
    design: figmaDesign(["8347-52122", "한 줄 동의"])
  }
}`,...t.parameters?.docs?.source}}};export{r as Checked,e as Default,t as Single,J as __namedExportsOrder,I as default};
