import{j as o}from"./iframe-Dt9teZ-U.js";import{l as s,L as t}from"./icon-CF2dmgIz.js";import"./preload-helper-PPVm8Dsz.js";import"./createLucideIcon-o7lVLiUF.js";import"./plus-CMoN1yOi.js";import"./heart-DM4Hc0BR.js";const d={title:"Components/H–I/Lounge Icon",component:t,args:{name:"search"},argTypes:{name:{control:"select",options:s}},parameters:{docs:{description:{component:"현재 사용하는 아이콘 초안입니다. 디자인 확정 후 원본을 교체합니다."}}},tags:["autodocs"]},e={},r={render:()=>o.jsx("ul",{className:"grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-3",children:s.map(a=>o.jsxs("li",{className:"flex flex-col items-center gap-2 rounded-md border p-3 text-sm",children:[o.jsx(t,{name:a}),a]},a))})},u=["Default","Catalog"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <ul className="grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-3">
      {loungeIconNames.map(name => <li key={name} className="flex flex-col items-center gap-2 rounded-md border p-3 text-sm">
          <LoungeIcon name={name} />
          {name}
        </li>)}
    </ul>
}`,...r.parameters?.docs?.source}}};export{r as Catalog,e as Default,u as __namedExportsOrder,d as default};
