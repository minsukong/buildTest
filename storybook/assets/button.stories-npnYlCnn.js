import{j as r}from"./iframe-n8-5BlII.js";import{B as c}from"./button-DSBaLLi8.js";import{P as l}from"./plus-DqMNyAtq.js";import"./preload-helper-PPVm8Dsz.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./useButton-BkYqLpFs.js";import"./formatErrorMessage-BYM6X0QR.js";import"./useRenderElement-BikIgTeM.js";import"./createLucideIcon-Bjax1ymN.js";const m=[["default","Primary"],["secondary","Secondary"],["outline","Third"],["ghost","Ghost"],["destructive","Destructive"],["link","Link"]],p=["xs","sm","default","lg"],u=["icon-xs","icon-sm","icon","icon-lg"],b={title:"Components/Button",component:c,tags:["autodocs"],args:{children:"확인"}},s={},a={args:{variant:"outline",children:"취소"}},t={args:{disabled:!0,children:"처리 중"}},i={render:()=>r.jsx("div",{className:"flex flex-wrap gap-3",children:m.map(([e,d])=>r.jsx(c,{variant:e,children:d},e))})},o={render:()=>r.jsx("div",{className:"flex flex-wrap items-center gap-3",children:p.map(e=>r.jsx(c,{size:e,children:e},e))})},n={render:()=>r.jsx("div",{className:"flex items-center gap-3",children:u.map(e=>r.jsx(c,{size:e,"aria-label":`${e} 추가`,children:r.jsx(l,{"aria-hidden":"true"})},e))})},D=["Default","Outline","Disabled","Variants","Sizes","IconSizes"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "outline",
    children: "취소"
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    children: "처리 중"
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-3">{variants.map(([variant, label]) => <Button key={variant} variant={variant}>{label}</Button>)}</div>
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-3">{sizes.map(size => <Button key={size} size={size}>{size}</Button>)}</div>
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:'{\n  render: () => <div className="flex items-center gap-3">{iconSizes.map(size => <Button key={size} size={size} aria-label={`${size} 추가`}><Plus aria-hidden="true" /></Button>)}</div>\n}',...n.parameters?.docs?.source}}};export{s as Default,t as Disabled,n as IconSizes,a as Outline,o as Sizes,i as Variants,D as __namedExportsOrder,b as default};
