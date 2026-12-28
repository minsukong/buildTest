import{r as f,j as r}from"./iframe-BMOFWW1G.js";import{l as E}from"./index-BkDRaDkL.js";import{D as q}from"./dropdown-menu-BaNAp_r7.js";import{B as S}from"./layer-state-Oa2CCCOa.js";import{L as j,e as z}from"./icon-BMzbuAxn.js";import{u as A,e as T,g as _,R as F,M as H,a as O,b as U,c as G,d as V}from"./MenuTrigger-CVd0XzOe.js";import{a as J,m as K}from"./useRenderElement-D3ATE0Qj.js";import{u as Q}from"./useBaseUiId-B2Qsa9kL.js";import{u as W}from"./useCompositeListItem-CzRT7TEX.js";import{u as X}from"./useButton-BSibgcKL.js";import{f as Y,a as c}from"./figma-design-gKpLZAP4.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Dkno9CyF.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-Ck2r-KRL.js";import"./useControlled-BeexqcJB.js";import"./floating-ui.utils.dom-dn0MnhOD.js";import"./MenuCheckboxItem-t1yi5PJO.js";import"./useOpenChangeComplete-BBvWzS5r.js";import"./useAnimationFrame-HmAQjdiu.js";import"./useOnMount-rxqUMVjf.js";import"./index-BzQeI3Ph.js";import"./getFiniteAnimations-9ZGB5sL_.js";import"./reason-parts-D8kgqIue.js";import"./shadowDom-DRM1QR49.js";import"./FloatingRootStore-Bslq8Enm.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./event-DtnnZ48M.js";import"./shared-BwuzQDa5.js";import"./env-BqL7ZbKB.js";import"./engine-DgEYdLxV.js";import"./owner-CvMgaIeV.js";import"./composite-Cnc3xdX4.js";import"./constants-M0vQPnEJ.js";import"./useTimeout-DDYE7hnj.js";import"./element-DD2xM2VX.js";import"./index-BTT0L7KM.js";import"./safePolygon-CJf0zRHn.js";import"./useValueAsRef-B-FHzch6.js";import"./useClick-CWsGQUYE.js";import"./MenuItem-DsZNHJF4.js";import"./createLucideIcon-DeU_-GEf.js";import"./plus-CXtrf8o8.js";import"./heart-P_Q7JTAu.js";import"./ToolbarRootContext-DAmPM_eA.js";import"./composite-BdEbkL0A.js";import"./usePositioner-DfglO70K.js";import"./DirectionContext-CK8WPiHz.js";import"./useOpenInteractionType-DnAYO6C2.js";import"./useValueChanged-De3cSM8R.js";import"./inertValue-Dh_qekjw.js";import"./useTriggerFocusGuards-DhYphjzW.js";import"./useAnchoredPopupScrollLock-BQ1iU3x4.js";import"./getHighlightReason-CXcRyTc1.js";import"./usePopupHandleStore-vyOxko4d.js";import"./getPseudoElementBounds-D0u4se8f.js";import"./CompositeItem-l6zSftht.js";import"./useCompositeItem-B9w9vtQd.js";import"./useFocus-DeyvQWkj.js";const Z=f.forwardRef(function(t,l){const{render:u,className:g,id:h,label:a,closeOnClick:b=!1,style:d,...B}=t,{store:p}=T(),x=f.useRef(null),C=W({guess:!0,label:a}),D=Q(h),v=p.useState("isActive",C.index),y=p.useState("floatingNodeId"),L=p.useState("itemProps"),M=p.context.typingRef,{getButtonProps:R,buttonRef:I}=X({native:!1,composite:!0}),N=_({closeOnClick:b,highlighted:v,id:D,nodeId:y,store:p,typingRef:M,itemRef:x,itemMetadata:F});function w(P){return K(N,P,R)}return J("a",t,{state:{highlighted:v},props:[L,B,w],ref:[x,I,l,C.ref]})}),$=f.forwardRef(function(t,l){const u=A(t,l);return u.visible?r.jsx(Z,{...t,ref:u.ref}):null});function ee({item:e}){return r.jsx("a",{className:"rounded-sm transition-colors hover:text-foreground aria-[current=page]:text-foreground",href:e.href,"aria-current":e.current?"page":void 0,children:e.label})}function k({items:e,separator:t="chevron",collapse:l,renderLink:u}){const g=l&&e.length>3?e.slice(1,-2):[],h=g.length?[e[0],null,...e.slice(-2)]:e;return r.jsx("nav",{"aria-label":"현재 경로",children:r.jsx("ol",{className:"flex flex-wrap items-center gap-2 text-sm leading-normal text-muted-foreground",children:h.map((a,b)=>r.jsxs(f.Fragment,{children:[b>0&&r.jsx("li",{"aria-hidden":!0,children:t==="dot"?"·":r.jsx(j,{name:"chevron-right",size:14})}),r.jsx("li",{children:a?u?.(a)??r.jsx(ee,{item:a}):r.jsxs(H,{children:[r.jsx(O,{"aria-label":"생략된 경로",className:"grid size-[1.3125rem] place-items-center rounded-sm hover:bg-muted",children:r.jsx(j,{name:"ellipsis",size:14,"aria-hidden":!0})}),r.jsxs(U,{children:[r.jsx(S,{}),r.jsx(G,{align:"start",sideOffset:4,className:"z-50",children:r.jsx(V,{className:"tlds-popup",children:g.map(d=>r.jsx($,{href:d.href,className:"tlds-option",children:d.label},d.href))})})]})]})})]},a?.href??"collapsed"))})})}k.__docgenInfo={description:"",methods:[],displayName:"Breadcrumb",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ label: string; href: string; current?: boolean }",signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"href",value:{name:"string",required:!0}},{key:"current",value:{name:"boolean",required:!1}}]}}],raw:"Crumb[]"},description:""},separator:{required:!1,tsType:{name:"union",raw:'"chevron" | "dot"',elements:[{name:"literal",value:'"chevron"'},{name:"literal",value:'"dot"'}]},description:"",defaultValue:{value:'"chevron"',computed:!1}},collapse:{required:!1,tsType:{name:"boolean"},description:""},renderLink:{required:!1,tsType:{name:"signature",type:"function",raw:"(item: Crumb) => ReactNode",signature:{arguments:[{type:{name:"signature",type:"object",raw:"{ label: string; href: string; current?: boolean }",signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"href",value:{name:"string",required:!0}},{key:"current",value:{name:"boolean",required:!1}}]}},name:"item"}],return:{name:"ReactNode"}}},description:""}}};const lr={title:"Components/B/Breadcrumb",component:k,tags:["autodocs"],args:{items:[{label:"홈",href:"#home"},{label:"컴포넌트",href:"#components"},{label:"경로 탐색",href:"#breadcrumb",current:!0}]},parameters:{design:Y("5843-1275","Breadcrumb · 컴포넌트 가이드")}},n={args:{items:[{label:"Home",href:"#home"},{label:"Components",href:"#components"},{label:"Breadcrumb",href:"#breadcrumb",current:!0}]}},o={args:{separator:"dot"}},s={args:{collapse:!0,items:[{label:"홈",href:"#home"},{label:"디자인 시스템",href:"#system"},{label:"컴포넌트",href:"#components"},{label:"경로 탐색",href:"#breadcrumb",current:!0}]}},i={args:{renderLink:e=>r.jsx(E,{href:e.href,"aria-current":e.current?"page":void 0,children:e.label})}},m={args:{renderLink:e=>e.label==="컴포넌트"?r.jsx(q,{label:e.label,trigger:r.jsxs("span",{className:"flex items-center gap-1 rounded-md px-1 hover:text-foreground",children:[e.label,r.jsx(z,{"aria-hidden":!0,className:"size-3.5"})]}),actions:[{label:"문서"},{label:"테마"},{label:"깃허브"}]}):r.jsx("a",{href:e.href,"aria-current":e.current?"page":void 0,children:e.label})}};n.parameters={...n.parameters,design:c(["5843-1331","Breadcrumb"])};o.parameters={...o.parameters,design:c(["5851-4798","사용자 지정 구분선"])};s.parameters={...s.parameters,design:c(["5851-4816","접힌 상태"])};i.parameters={...i.parameters,design:c(["5851-4827","링크 컴포넌트"])};m.parameters={...m.parameters,design:c(["5851-4807","드롭다운"])};const ur=["Default","Dot","Collapsed","LinkComponent","Dropdown"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};export{s as Collapsed,n as Default,o as Dot,m as Dropdown,i as LinkComponent,ur as __namedExportsOrder,lr as default};
