import{j as a}from"./iframe-mvuPDFBi.js";import{l as s,L as t}from"./icon-Km-n2jwC.js";import"./preload-helper-PPVm8Dsz.js";import"./createLucideIcon-DYf8vGWY.js";import"./trash-By9wMKu6.js";import"./plus-3fc-0hm1.js";import"./heart-DlPQaZEs.js";const u={title:"Components/H–I/Lounge Icon",component:t,args:{name:"search"},argTypes:{name:{control:"select",options:s}},parameters:{docs:{description:{component:"현재 사용하는 아이콘 초안입니다. 디자인 확정 후 원본을 교체합니다."}}},tags:["autodocs"]},e={},r={render:()=>a.jsx("ul",{className:"grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-3",children:s.map(o=>a.jsxs("li",{className:"flex flex-col items-center gap-2 rounded-md border p-3 text-sm",children:[a.jsx(t,{name:o}),o]},o))})},g=["Default","Catalog"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <ul className="grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-3">
      {loungeIconNames.map(name => <li key={name} className="flex flex-col items-center gap-2 rounded-md border p-3 text-sm">
          <LoungeIcon name={name} />
          {name}
        </li>)}
    </ul>
}`,...r.parameters?.docs?.source}}};export{r as Catalog,e as Default,g as __namedExportsOrder,u as default};
