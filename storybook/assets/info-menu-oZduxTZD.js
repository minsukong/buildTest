import{j as e}from"./iframe-BIn2ZaAT.js";import{L as s}from"./icon-D-pRfrLA.js";function o({items:r}){return e.jsx("nav",{"aria-label":"이용 안내",className:"lounge-info-menu",children:e.jsx("ul",{className:"grid grid-cols-4 gap-3",children:r.map(({label:i,href:n,current:l,icon:t,kind:a})=>e.jsx("li",{children:e.jsxs("a",{href:n,"aria-current":l?"page":void 0,className:"flex min-h-[6.5rem] flex-col items-center gap-2 text-center text-(length:--fluid-info-label) leading-normal font-medium",children:[e.jsx("span",{"aria-hidden":!0,className:"grid aspect-square w-full place-items-center rounded-lg bg-muted/50",children:t??(a?e.jsx(s,{name:a,className:"size-(--fluid-info-icon)"}):e.jsx("span",{"aria-hidden":!0,className:"size-(--fluid-info-icon)"}))}),i]})},n))})})}o.__docgenInfo={description:"",methods:[],displayName:"InfoMenu",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  label: string;
  href: string;
  current?: boolean;
  icon?: ReactNode;
  kind?: InfoIcon;
}`,signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"href",value:{name:"string",required:!0}},{key:"current",value:{name:"boolean",required:!1}},{key:"icon",value:{name:"ReactNode",required:!1}},{key:"kind",value:{name:"union",raw:'"notice" | "partner" | "support" | "guide"',elements:[{name:"literal",value:'"notice"'},{name:"literal",value:'"partner"'},{name:"literal",value:'"support"'},{name:"literal",value:'"guide"'}],required:!1}}]}}],raw:`{
  label: string;
  href: string;
  current?: boolean;
  icon?: ReactNode;
  kind?: InfoIcon;
}[]`},description:""}}};export{o as I};
