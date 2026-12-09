import{j as r,r as c}from"./iframe-n8-5BlII.js";import{I as m}from"./input-CKtQYizz.js";import{L as p}from"./label-D224Kx4A.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Bk382tBs.js";import"./formatErrorMessage-BYM6X0QR.js";import"./useRenderElement-BikIgTeM.js";import"./useTimeout-B7cDk-PX.js";import"./useOnMount-DgmCAbDi.js";import"./useValueChanged-D15vsscO.js";function u({error:e,...i}){const o="page-input-"+c.useId()+"-0",n=o+"-error",d=[i["aria-describedby"],e?n:void 0].filter(Boolean).join(" ");return r.jsxs("div",{className:"max-w-sm space-y-2",children:[r.jsx(p,{htmlFor:o,children:"이메일"}),r.jsx(m,{...i,id:o,"aria-describedby":d||void 0}),e&&r.jsx("p",{id:n,className:"text-sm text-destructive",children:e})]})}const h={title:"Components/Input",component:m,tags:["autodocs"],args:{type:"email",placeholder:"name@example.com"},render:e=>r.jsx(u,{...e})},a={},s={args:{disabled:!0,defaultValue:"review@example.com"}},t={args:{"aria-invalid":!0},render:e=>r.jsx(u,{...e,error:"올바른 이메일 주소를 입력해 주세요."})},D=["Default","Disabled","Invalid"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: "review@example.com"
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    "aria-invalid": true
  },
  render: args => <InputExample {...args} error="올바른 이메일 주소를 입력해 주세요." />
}`,...t.parameters?.docs?.source}}};export{a as Default,s as Disabled,t as Invalid,D as __namedExportsOrder,h as default};
