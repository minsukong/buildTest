import{j as e}from"./iframe-BJCqelJP.js";import{c as s}from"./utils-Bk382tBs.js";import{L as o}from"./icon-7KJnBoKV.js";import{S as c,a as u,b as m,u as d}from"./swiper-BT8uOtha.js";function g({items:n,className:t}){const l=Math.ceil(n.length/8);return l?e.jsx("nav",{"aria-label":"서비스",className:s("w-full bg-background px-5 py-5",t),children:e.jsxs(c,{opts:{align:"start"},"aria-label":"서비스 메뉴",children:[e.jsx(u,{className:"ml-0",children:Array.from({length:l},(i,a)=>e.jsx(m,{className:"pl-0","aria-label":`${a+1} / ${l}`,children:e.jsx("ul",{"aria-label":`서비스 ${a+1}페이지`,className:"grid min-h-(--fluid-service-page-min-h) grid-cols-4 content-start gap-3",children:n.slice(a*8,a*8+8).map(r=>e.jsx("li",{className:"min-w-0",children:e.jsxs("a",{className:"relative flex flex-col items-center pt-2 text-center text-xs leading-normal font-medium whitespace-nowrap @max-[22.5rem]:text-[0.6875rem] @max-[22.5rem]:tracking-[-0.02em]",href:r.href,draggable:!1,"aria-current":r.current?"page":void 0,children:[e.jsxs("span",{"aria-hidden":!0,className:"grid size-(--fluid-service-icon) place-items-center [&>*]:col-start-1 [&>*]:row-start-1",children:[r.service&&e.jsx(o,{name:`service-${r.service}`,className:"size-full"}),r.icon]}),r.label,r.badge&&e.jsx("span",{"data-tone":r.badgeTone??"gold",className:"absolute top-0 left-[63%] rounded-sm bg-[#ba996e] px-1 text-[.625rem] leading-[.9375rem] text-white data-[tone=red]:bg-destructive",children:r.badge})]})},r.href))})},a))}),l>1&&e.jsx(f,{count:l})]})}):null}function f({count:n}){const{api:t,selectedIndex:l}=d();return e.jsx("div",{className:"mt-4 flex h-1.5 items-center justify-center",children:Array.from({length:n},(i,a)=>e.jsx("button",{type:"button","aria-label":`서비스 ${a+1}페이지`,"aria-current":l===a?"page":void 0,className:"flex h-6 items-center justify-center px-0.5",onClick:()=>t?.scrollTo(a),children:e.jsx("span",{className:l===a?"h-1.5 w-[1.125rem] rounded-full bg-foreground":"size-1.5 rounded-full bg-muted-foreground/40"})},a))})}g.__docgenInfo={description:`서비스 메뉴(3D 아이콘 4열 × 2줄, 8개씩 넘김). 기본 여백은 Figma Service Menu(375 폭, 사방 20px)입니다.
넘기기는 공통 Swiper(터치·마우스 끌기·키보드 좌우)를 씁니다.
아이콘은 화면 폭에 따라 56px → 84px(Figma Tablet)로 커지고, 글자 크기는 모바일과 같습니다(아주 좁은 폭만 11px).
메인처럼 이미 좌우 여백이 있는 본문에 넣을 때는 className으로 여백을 덜어 냅니다(예: "p-0").`,methods:[],displayName:"ServiceMenu",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  label: string;
  href: string;
  current?: boolean;
  service?: ServiceIcon;
  icon?: ReactNode;
  badgeTone?: "gold" | "red";
  badge?: string;
}`,signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"href",value:{name:"string",required:!0}},{key:"current",value:{name:"boolean",required:!1}},{key:"service",value:{name:"union",raw:`| "lounge"
| "dining"
| "limousine"
| "train"
| "esim"
| "fast-track"
| "tour"
| "brunch"
| "golf-coffee"
| "airport-coffee"
| "valet"
| "hotel"`,elements:[{name:"literal",value:'"lounge"'},{name:"literal",value:'"dining"'},{name:"literal",value:'"limousine"'},{name:"literal",value:'"train"'},{name:"literal",value:'"esim"'},{name:"literal",value:'"fast-track"'},{name:"literal",value:'"tour"'},{name:"literal",value:'"brunch"'},{name:"literal",value:'"golf-coffee"'},{name:"literal",value:'"airport-coffee"'},{name:"literal",value:'"valet"'},{name:"literal",value:'"hotel"'}],required:!1}},{key:"icon",value:{name:"ReactNode",required:!1}},{key:"badgeTone",value:{name:"union",raw:'"gold" | "red"',elements:[{name:"literal",value:'"gold"'},{name:"literal",value:'"red"'}],required:!1}},{key:"badge",value:{name:"string",required:!1}}]}}],raw:"ServiceItem[]"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};export{g as S};
