import{j as a}from"./iframe-Dt9teZ-U.js";import{L as s}from"./icon-CF2dmgIz.js";function c(r){const l=r.currentTarget,e=l.getBoundingClientRect(),o=r.clientX-e.left,t=r.clientY-e.top,i=2*Math.hypot(Math.max(o,e.width-o),Math.max(t,e.height-t)),n=document.createElement("span");n.className="lounge-bottom-ripple",n.setAttribute("aria-hidden","true"),Object.assign(n.style,{left:`${o}px`,top:`${t}px`,width:`${i}px`,height:`${i}px`}),n.addEventListener("animationend",()=>n.remove()),l.append(n)}function m({items:r}){return a.jsx("nav",{"aria-label":"하단 탐색",className:"bg-background pb-[env(safe-area-inset-bottom)] shadow-[inset_0_1px_var(--border)]",children:a.jsx("ul",{className:"flex h-14 items-center",children:r.map(({label:l,href:e,icon:o,kind:t,current:i})=>a.jsx("li",{className:"min-w-0 flex-1",children:a.jsxs("a",{href:e,"aria-current":i?"page":void 0,onPointerDown:c,className:"relative flex h-14 flex-col items-center justify-center gap-0.5 overflow-hidden text-xs leading-normal text-bottom-menu-foreground aria-[current=page]:font-bold aria-[current=page]:text-primary",children:[o??(t?a.jsx(s,{name:i?`${t}-active`:t}):a.jsx("span",{"aria-hidden":!0,className:"size-6"})),l]})},e))})})}m.__docgenInfo={description:"",methods:[],displayName:"BottomMenu",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  label: string;
  href: string;
  icon?: ReactNode;
  kind?: BottomIcon;
  current?: boolean;
}`,signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"href",value:{name:"string",required:!0}},{key:"icon",value:{name:"ReactNode",required:!1}},{key:"kind",value:{name:"union",raw:'"home" | "locations" | "ticket" | "account" | "more"',elements:[{name:"literal",value:'"home"'},{name:"literal",value:'"locations"'},{name:"literal",value:'"ticket"'},{name:"literal",value:'"account"'},{name:"literal",value:'"more"'}],required:!1}},{key:"current",value:{name:"boolean",required:!1}}]}}],raw:`{
  label: string;
  href: string;
  icon?: ReactNode;
  kind?: BottomIcon;
  current?: boolean;
}[]`},description:""}}};export{m as B};
