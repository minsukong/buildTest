import{j as t}from"./iframe-BIn2ZaAT.js";import{f as d,a as o}from"./figma-design-gKpLZAP4.js";import"./preload-helper-PPVm8Dsz.js";function i({ratio:s=16/9,children:c}){return t.jsx("div",{className:"grid overflow-hidden rounded-lg bg-[#d9d9d9] [&>img]:size-full [&>img]:object-cover",style:{aspectRatio:s},children:c})}i.__docgenInfo={description:"",methods:[],displayName:"AspectRatio",props:{ratio:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"16 / 9",computed:!1}},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};const u={title:"Components/A/Aspect Ratio",component:i,tags:["autodocs"],args:{ratio:1,children:null},decorators:[s=>t.jsx("div",{style:{width:"min(100%, 12rem)"},children:t.jsx(s,{})})],parameters:{design:d("5843-635","Aspect Ratio · 컴포넌트 가이드")}},e={},a={args:{ratio:16/9}},r={args:{ratio:3/4}};e.parameters={...e.parameters,design:o(["5843-659","Aspect Radio"])};r.parameters={...r.parameters,design:o(["5851-4120","세로형"])};const l=["Default","Landscape","Portrait"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    ratio: 16 / 9
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    ratio: 3 / 4
  }
}`,...r.parameters?.docs?.source}}};export{e as Default,a as Landscape,r as Portrait,l as __namedExportsOrder,u as default};
