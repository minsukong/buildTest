import{j as e}from"./iframe-BJe2UAbY.js";import{H as m,a,b as d}from"./header-V2dhXl53.js";import{S as c}from"./scroll-area-D6yCfY-c.js";import{c as p}from"./utils-Bk382tBs.js";const f=[{label:"홈",href:"#home"},...["라운지","공항F&B","공항교통","해외이심","투어·티켓","호텔","골프","이벤트","공항할인쿠폰"].map((i,t)=>({label:i,href:`#TBD-main-menu-${t+1}`}))];function o({current:i,items:t=f}){return e.jsx("nav",{"aria-label":"메인 메뉴",className:"bg-background/95",children:e.jsx(c,{role:void 0,tabIndex:-1,children:e.jsx("ul",{className:"flex w-max gap-4 px-5",children:t.map(r=>{const n=r.href===i;return e.jsx("li",{className:"shrink-0",children:e.jsx("a",{href:r.href,"aria-current":n?"page":void 0,className:p("flex h-12 items-center border-b-3 border-transparent pt-0.75 text-base leading-normal whitespace-nowrap text-bottom-menu-foreground outline-none focus-visible:bg-primary/15",n&&"border-primary font-bold text-primary"),children:r.label})},r.href)})})})})}o.__docgenInfo={description:`메인 화면 헤더 아래 메뉴 탭. 가로로 넘치면 스크롤하며, 스크롤바는 스크롤할 때만 나타납니다.
가로 스크롤은 공통 ScrollAreaHorizontal(끝 흐림, PC 마우스 끌기)을 씁니다.
공통 NavigationMenu와 간격·색이 달라 메인 전용으로 따로 둡니다.`,methods:[],displayName:"MainMenu",props:{current:{required:!0,tsType:{name:"string"},description:""},items:{required:!1,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ label: string; href: string }",signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"href",value:{name:"string",required:!0}}]}}],raw:"MainMenuItem[]"},description:"",defaultValue:{value:`[
  { label: "홈", href: "#home" },
  ...[
    "라운지",
    "공항F&B",
    "공항교통",
    "해외이심",
    "투어·티켓",
    "호텔",
    "골프",
    "이벤트",
    "공항할인쿠폰",
  ].map((label, index) => ({ label, href: \`#TBD-main-menu-\${index + 1}\` })),
]`,computed:!1}}}};function b({currentMenu:i,menuItems:t,signedIn:r=!0,ticketCount:n=0,unread:s=!1}){const l=u=>e.jsx(a,{icon:"bell",unread:s,label:s?"새 알림":"알림",className:u});return e.jsxs(e.Fragment,{children:[e.jsx(m,{variant:r?"main":"guest",title:"THE LOUNGE",action:r?e.jsxs(e.Fragment,{children:[e.jsx(a,{icon:"search",label:"검색"}),l(),e.jsx(a,{icon:"cart",label:"장바구니"}),e.jsx(a,{icon:"qr",label:n?`보유 이용권 ${n}개`:"보유 이용권",count:n})]}):e.jsxs(e.Fragment,{children:[e.jsx(d,{children:"주문조회"}),e.jsx(a,{icon:"search",label:"검색"}),e.jsx(a,{icon:"cart",label:"장바구니"}),l("hidden @min-[48rem]:grid"),e.jsx(a,{icon:"account",label:"로그인",className:"hidden @min-[48rem]:grid"})]})}),e.jsx(o,{current:i,items:t})]})}b.__docgenInfo={description:`메인 화면 고정 헤더: 브랜드 헤더 + 메뉴 탭. 버튼 동작과 이동 경로는 TBD입니다.
- 로그인: 검색 · 알림 · 장바구니 · 보유 이용권(QR) (Figma Header Type=Main)
- 비로그인: 주문조회 · 검색 · 장바구니 (Figma Header Type=Guest Order Lookup)
  앱 틀 폭 768px(태블릿) 이상은 폭이 넉넉해 알림 · 로그인(내 정보)을 더 보여 줍니다(Figma Tablet 7213-26768).`,methods:[],displayName:"MainHeader",props:{currentMenu:{required:!0,tsType:{name:"string"},description:""},menuItems:{required:!1,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ label: string; href: string }",signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"href",value:{name:"string",required:!0}}]}}],raw:"MainMenuItem[]"},description:"메뉴 탭 목록. 기본은 시안의 메뉴입니다."},signedIn:{required:!1,tsType:{name:"boolean"},description:"로그인 여부. 비로그인이면 주문조회 버튼이 나옵니다.",defaultValue:{value:"true",computed:!1}},ticketCount:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"0",computed:!1}},unread:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};export{b as M,f as m};
