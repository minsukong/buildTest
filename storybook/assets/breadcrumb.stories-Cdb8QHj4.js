import{r as f,j as r}from"./iframe-Dt9teZ-U.js";import{l as E}from"./index-BAmZU90x.js";import{D as q}from"./dropdown-menu-CWtSCbUk.js";import{L as j,e as S}from"./icon-CF2dmgIz.js";import{u as z,e as A,g as T,R as _,M as F,a as O,b as H,c as U,d as G}from"./MenuTrigger-Dig7uhit.js";import{a as V,m as J}from"./useRenderElement-CnG_mxDU.js";import{u as K}from"./useBaseUiId-Cly4JnpH.js";import{u as Q}from"./useCompositeListItem-Dr-FN9C2.js";import{u as W}from"./useButton-BG3h_6WU.js";import{f as X,a as c}from"./figma-design-gKpLZAP4.js";import"./preload-helper-PPVm8Dsz.js";import"./button-C-TuuA2W.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-COY7lo_R.js";import"./useControlled-D6gl9EfS.js";import"./floating-ui.utils.dom-E3M_1weB.js";import"./MenuCheckboxItem-DjlJ1c85.js";import"./useOpenChangeComplete-LEAPXRHl.js";import"./useAnimationFrame-CvHeir9e.js";import"./useOnMount-DXfXvy0u.js";import"./index--pTtpzVx.js";import"./getFiniteAnimations-9ZGB5sL_.js";import"./reason-parts-zaJxIf6P.js";import"./shadowDom-Dbo8Eic3.js";import"./FloatingRootStore-BQ0oGkB8.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./event-DtnnZ48M.js";import"./shared-BwuzQDa5.js";import"./env-BqL7ZbKB.js";import"./engine-DgEYdLxV.js";import"./owner-CvMgaIeV.js";import"./composite-C2VzkfTJ.js";import"./constants-M0vQPnEJ.js";import"./useTimeout-DQOcDSPR.js";import"./element-6iDx3nUF.js";import"./index-BXjPtiyd.js";import"./safePolygon-8CMZWx17.js";import"./useValueAsRef-BR8W32TS.js";import"./useClick-BUnoewW_.js";import"./MenuItem-xD9fHXre.js";import"./createLucideIcon-o7lVLiUF.js";import"./plus-CMoN1yOi.js";import"./heart-DM4Hc0BR.js";import"./ToolbarRootContext-DlfGdZGR.js";import"./composite-B3CuY9O_.js";import"./usePositioner-C3UgoOQZ.js";import"./DirectionContext-DKRhMNoF.js";import"./useOpenInteractionType-BMN0FtVU.js";import"./useValueChanged-CNlUX1pI.js";import"./inertValue-Dl4WA_3z.js";import"./useTriggerFocusGuards-B24d3d7Z.js";import"./useAnchoredPopupScrollLock-BdC4uMhv.js";import"./getHighlightReason-CsTKHVBk.js";import"./usePopupHandleStore-_VOtGjw4.js";import"./getPseudoElementBounds-CW0dwRMx.js";import"./CompositeItem-Bs5GDcr1.js";import"./useCompositeItem-BXIykjaO.js";import"./useFocus-BaXjqnKA.js";const Y=f.forwardRef(function(t,l){const{render:u,className:g,id:h,label:a,closeOnClick:b=!1,style:d,...k}=t,{store:p}=A(),x=f.useRef(null),C=Q({guess:!0,label:a}),B=K(h),v=p.useState("isActive",C.index),y=p.useState("floatingNodeId"),L=p.useState("itemProps"),M=p.context.typingRef,{getButtonProps:R,buttonRef:I}=W({native:!1,composite:!0}),N=T({closeOnClick:b,highlighted:v,id:B,nodeId:y,store:p,typingRef:M,itemRef:x,itemMetadata:_});function w(P){return J(N,P,R)}return V("a",t,{state:{highlighted:v},props:[L,k,w],ref:[x,I,l,C.ref]})}),Z=f.forwardRef(function(t,l){const u=z(t,l);return u.visible?r.jsx(Y,{...t,ref:u.ref}):null});function $({item:e}){return r.jsx("a",{className:"rounded-sm transition-colors hover:text-foreground aria-[current=page]:text-foreground",href:e.href,"aria-current":e.current?"page":void 0,children:e.label})}function D({items:e,separator:t="chevron",collapse:l,renderLink:u}){const g=l&&e.length>3?e.slice(1,-2):[],h=g.length?[e[0],null,...e.slice(-2)]:e;return r.jsx("nav",{"aria-label":"현재 경로",children:r.jsx("ol",{className:"flex flex-wrap items-center gap-2 text-sm leading-normal text-muted-foreground",children:h.map((a,b)=>r.jsxs(f.Fragment,{children:[b>0&&r.jsx("li",{"aria-hidden":!0,children:t==="dot"?"·":r.jsx(j,{name:"chevron-right",size:14})}),r.jsx("li",{children:a?u?.(a)??r.jsx($,{item:a}):r.jsxs(F,{children:[r.jsx(O,{"aria-label":"생략된 경로",className:"grid size-[1.3125rem] place-items-center rounded-sm hover:bg-muted",children:r.jsx(j,{name:"ellipsis",size:14,"aria-hidden":!0})}),r.jsx(H,{children:r.jsx(U,{align:"start",sideOffset:4,className:"z-50",children:r.jsx(G,{className:"tlds-popup",children:g.map(d=>r.jsx(Z,{href:d.href,className:"tlds-option",children:d.label},d.href))})})})]})})]},a?.href??"collapsed"))})})}D.__docgenInfo={description:"",methods:[],displayName:"Breadcrumb",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ label: string; href: string; current?: boolean }",signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"href",value:{name:"string",required:!0}},{key:"current",value:{name:"boolean",required:!1}}]}}],raw:"Crumb[]"},description:""},separator:{required:!1,tsType:{name:"union",raw:'"chevron" | "dot"',elements:[{name:"literal",value:'"chevron"'},{name:"literal",value:'"dot"'}]},description:"",defaultValue:{value:'"chevron"',computed:!1}},collapse:{required:!1,tsType:{name:"boolean"},description:""},renderLink:{required:!1,tsType:{name:"signature",type:"function",raw:"(item: Crumb) => ReactNode",signature:{arguments:[{type:{name:"signature",type:"object",raw:"{ label: string; href: string; current?: boolean }",signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"href",value:{name:"string",required:!0}},{key:"current",value:{name:"boolean",required:!1}}]}},name:"item"}],return:{name:"ReactNode"}}},description:""}}};const ir={title:"Components/B/Breadcrumb",component:D,tags:["autodocs"],args:{items:[{label:"홈",href:"#home"},{label:"컴포넌트",href:"#components"},{label:"경로 탐색",href:"#breadcrumb",current:!0}]},parameters:{design:X("5843-1275","Breadcrumb · 컴포넌트 가이드")}},n={args:{items:[{label:"Home",href:"#home"},{label:"Components",href:"#components"},{label:"Breadcrumb",href:"#breadcrumb",current:!0}]}},o={args:{separator:"dot"}},s={args:{collapse:!0,items:[{label:"홈",href:"#home"},{label:"디자인 시스템",href:"#system"},{label:"컴포넌트",href:"#components"},{label:"경로 탐색",href:"#breadcrumb",current:!0}]}},i={args:{renderLink:e=>r.jsx(E,{href:e.href,"aria-current":e.current?"page":void 0,children:e.label})}},m={args:{renderLink:e=>e.label==="컴포넌트"?r.jsx(q,{label:e.label,trigger:r.jsxs("span",{className:"flex items-center gap-1 rounded-md px-1 hover:text-foreground",children:[e.label,r.jsx(S,{"aria-hidden":!0,className:"size-3.5"})]}),actions:[{label:"문서"},{label:"테마"},{label:"깃허브"}]}):r.jsx("a",{href:e.href,"aria-current":e.current?"page":void 0,children:e.label})}};n.parameters={...n.parameters,design:c(["5843-1331","Breadcrumb"])};o.parameters={...o.parameters,design:c(["5851-4798","사용자 지정 구분선"])};s.parameters={...s.parameters,design:c(["5851-4816","접힌 상태"])};i.parameters={...i.parameters,design:c(["5851-4827","링크 컴포넌트"])};m.parameters={...m.parameters,design:c(["5851-4807","드롭다운"])};const mr=["Default","Dot","Collapsed","LinkComponent","Dropdown"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      label: "Home",
      href: "#home"
    }, {
      label: "Components",
      href: "#components"
    }, {
      label: "Breadcrumb",
      href: "#breadcrumb",
      current: true
    }]
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    separator: "dot"
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    collapse: true,
    items: [{
      label: "홈",
      href: "#home"
    }, {
      label: "디자인 시스템",
      href: "#system"
    }, {
      label: "컴포넌트",
      href: "#components"
    }, {
      label: "경로 탐색",
      href: "#breadcrumb",
      current: true
    }]
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    renderLink: item => <Link href={item.href} aria-current={item.current ? "page" : undefined}>{item.label}</Link>
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    renderLink: item => item.label === "컴포넌트" ? <DropdownMenu label={item.label} trigger={<span className="flex items-center gap-1 rounded-md px-1 hover:text-foreground">{item.label}<ChevronDown aria-hidden className="size-3.5" /></span>} actions={[{
      label: "문서"
    }, {
      label: "테마"
    }, {
      label: "깃허브"
    }]} /> : <a href={item.href} aria-current={item.current ? "page" : undefined}>{item.label}</a>
  }
}`,...m.parameters?.docs?.source}}};export{s as Collapsed,n as Default,o as Dot,m as Dropdown,i as LinkComponent,mr as __namedExportsOrder,ir as default};
