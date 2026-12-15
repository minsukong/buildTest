import{j as e}from"./iframe-BIn2ZaAT.js";import{a as f}from"./figma-design-gKpLZAP4.js";import{s as c,a as b,b as D}from"./home-media-C5EBvdK-.js";import{A as J,a as $}from"./app-layout-lsQb0kyQ.js";import{n as I}from"./image-Ctzf5-N0.js";import{c as P,e as K,a as k,b as A,B as Q,d as Y}from"./banner-Bq37aHBp.js";import{B as z}from"./button-BJhuvu6M.js";import{L as U,A as Z}from"./icon-D-pRfrLA.js";import{D as V}from"./download-DqV-iyvz.js";import{I as W}from"./info-menu-oZduxTZD.js";import{P as X}from"./personalization-CvhgNOos.js";import{S as ee}from"./service-menu-BRl2XBBC.js";import{B as re}from"./bottom-menu-Big3VuKz.js";import{M as ae}from"./main-header-CitiQ-On.js";import{Q as ne}from"./quick-menu-BgaqAf8A.js";import{F as ie}from"./favorite-button-EQsZy44g.js";import{T as te}from"./thumbnail-card-CtxQa4Nz.js";const se=e.jsxs(e.Fragment,{children:[e.jsx("b",{children:"돌아오는 공항"}),"에서도",e.jsx("br",{}),e.jsx(K,{children:"해외라운지"})," 쉽게 찾기!"]}),oe=[...P.slice(2),...P.slice(0,2)].map(r=>({background:r,accent:"#2169EF",artwork:D.heroArtwork,title:se,href:"#"})),le=[{label:"공항라운지",href:"#lounge",service:"lounge",badge:"인기"},{label:"공항다이닝",href:"#dining",service:"dining"},{label:"공항리무진",href:"#limousine",service:"limousine"},{label:"공항직통열차",href:"#train",service:"train"},{label:"더라운지eSIM",href:"#esim",service:"esim",badge:"New",badgeTone:"red"},{label:"패스트트랙",href:"#fast-track",service:"fast-track"},{label:"투어/티켓",href:"#tour",service:"tour"},{label:"호텔브런치",href:"#brunch",service:"brunch"},{label:"골프커피",href:"#golf-coffee",service:"golf-coffee"},{label:"공항커피",href:"#airport-coffee",service:"airport-coffee"},{label:"공항발렛",href:"#valet",service:"valet"},{label:"다락휴 호텔",href:"#hotel",service:"hotel"}],g=[{label:"사용처",variant:"secondary"},{label:"구매하기"}],_={id:"esim",name:"더라운지 eSIM",image:c.esim,price:4600,priceSuffix:"부터",badge:"최대 37% 할인",actions:[{label:"구매 / 충전 하기"}]},ue=[{id:"domestic",name:"국내라운지 이용권",image:c.lounge,price:35e3,originalPrice:89e3,discountRate:42,actions:g},{id:"matina",name:"마티나 골드 이용권",image:c.matina,price:45e3,originalPrice:77e3,discountRate:42,actions:g},{id:"world",name:"전세계 라운지 이용권",image:c.worldLounge,price:35e3,priceSuffix:"부터",actions:g},_];function x({label:r,issued:a}){return e.jsxs(z,{size:"xs",variant:"outline",className:"w-full justify-between bg-muted/50 text-sm",children:[e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx(U,{name:"ticket",size:18,"aria-hidden":!0,className:"text-primary"}),r]}),a?e.jsx(Z,{"aria-hidden":!0}):e.jsx(V,{"aria-hidden":!0})]})}const me=[{id:"sh",name:"신한카드 The BEST-F (SKYPASS)",image:b.shinhan,allowance:"회수 제한 없음",uses:"사용 5회",action:e.jsx(x,{label:"전세계 라운지 받기"})},{id:"samsung",name:"메리어트 본보이 더 프레스티지™ 삼성카드",image:b.marriott,allowance:"월 6회 / 연 12회",uses:"사용 3회",action:e.jsx(x,{label:"이용권 보기",issued:!0})},{id:"woori",name:"우리카드 다이너스클럽 포인트",image:b.diners,allowance:"월 6회 / 연 12회",uses:"사용 3회",action:e.jsx(x,{label:"이용권 받기"})}].map(({image:r,...a})=>({...a,artwork:e.jsx(I,{unoptimized:!0,width:68,height:107,src:r,alt:""})})),de={passenger:"GIL DONG HONG",passLabel:"BOARDING PASS",countdown:"여행 D-7",date:"2026.10.01 14:00",flight:"OZ745",from:"ICN 인천",to:"MEL 멜버른",details:[{label:"출발",value:"T1"},{label:"체크인카운터",value:"H"},{label:"출국장",value:"3번"},{label:"탑승구",value:"(-)"}]},H={heroBanners:oe,services:le,pointBanners:[{heading:"광고 보고 포인트 받기",text:"매일 선물상자 열고 포인트 받아가세요.",artwork:"points"}],adBanners:D.ads.map(r=>({...r,href:"#"})),infoMenu:[{label:"공지사항",href:"#notice",kind:"notice"},{label:"제휴문의",href:"#partner",kind:"partner"},{label:"고객센터",href:"#support",kind:"support"},{label:"이용안내",href:"#guide",kind:"guide"}],locationBanners:[["인천국제공항 라운지 위치","탑승게이트에서 가까운 라운지는 어디?"],["김포국제공항 라운지 위치","출발 전 잠깐 쉬어갈 라운지를 찾아보세요."],["김해국제공항 라운지 위치","국제선 출국장 근처 라운지를 안내해요."]].map(([r,a])=>({heading:r,text:a,artwork:"location"}))},y={...H,member:{name:"홍길동"},products:ue,personalization:{cards:me,journey:de}},F=new Intl.NumberFormat("ko-KR");function M({heading:r,products:a,onFavoriteChange:t}){return a.length?e.jsxs("section",{"aria-labelledby":"home-products-heading",className:"grid gap-4",children:[e.jsx("h2",{id:"home-products-heading",className:"text-lg leading-[1.3] font-bold",children:r}),e.jsx("ul",{className:"grid grid-cols-2 gap-x-3 gap-y-4 @min-[40rem]:grid-cols-4",children:a.map(n=>e.jsx("li",{className:"min-w-0",children:e.jsx(te,{title:n.name,image:e.jsx(I,{unoptimized:!0,width:162,height:162,src:n.image,alt:""}),badge:n.badge,originalPrice:n.originalPrice===void 0?void 0:`${F.format(n.originalPrice)}원`,discount:n.discountRate===void 0?void 0:`${n.discountRate}%`,price:e.jsxs(e.Fragment,{children:[F.format(n.price),e.jsx("span",{className:"font-normal",children:n.priceSuffix??"원"})]}),favorite:e.jsx(ie,{label:n.name,defaultPressed:n.favorite,onPressedChange:s=>t?.(n.id,s)}),actions:n.actions.map(s=>e.jsx(z,{size:"xs",variant:s.variant,onClick:s.onClick,children:s.label},s.label))})},n.id))})]}):null}M.__docgenInfo={description:`메인 상품 목록 구역(Figma Product_picks): 제목 + 2열 썸네일 상품 카드.
모바일은 2열, 앱 틀 폭 640px부터 4열(Figma Tablet)입니다. 그 사이 폭에서 사진이 지나치게 커지지 않게 태블릿보다 먼저 4열로 바꿉니다.
비로그인은 '더라운지 BEST 상품', 로그인은 '<이름>님께 추천하는 서비스'를 제목으로 씁니다.
노출 상품과 순서는 기획 미정(IA 비고: 케이스에 따른 상품 노출 미정)이라 받은 목록을 그대로 보여 줍니다.`,methods:[],displayName:"HomeProducts",props:{heading:{required:!0,tsType:{name:"ReactNode"},description:""},products:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  id: string;
  name: string;
  /** 상품 사진 주소 */
  image: string;
  price: number;
  /** 가격 뒤 단위. 가격이 여러 개인 상품은 "부터" */
  priceSuffix?: "원" | "부터";
  originalPrice?: number;
  /** 할인율(%). 정가가 있을 때 함께 보여 줍니다. */
  discountRate?: number;
  /** 사진 위 혜택 배지(예: 최대 37% 할인) */
  badge?: string;
  favorite?: boolean;
  /** 카드 아래 버튼. 시안은 '사용처 + 구매하기' 또는 '구매 / 충전 하기' 하나입니다. */
  actions: { label: string; variant?: "default" | "secondary"; onClick?: () => void }[];
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}},{key:"image",value:{name:"string",required:!0},description:"상품 사진 주소"},{key:"price",value:{name:"number",required:!0}},{key:"priceSuffix",value:{name:"union",raw:'"원" | "부터"',elements:[{name:"literal",value:'"원"'},{name:"literal",value:'"부터"'}],required:!1},description:'가격 뒤 단위. 가격이 여러 개인 상품은 "부터"'},{key:"originalPrice",value:{name:"number",required:!1}},{key:"discountRate",value:{name:"number",required:!1},description:"할인율(%). 정가가 있을 때 함께 보여 줍니다."},{key:"badge",value:{name:"string",required:!1},description:"사진 위 혜택 배지(예: 최대 37% 할인)"},{key:"favorite",value:{name:"boolean",required:!1}},{key:"actions",value:{name:"Array",elements:[{name:"signature",type:"object",raw:'{ label: string; variant?: "default" | "secondary"; onClick?: () => void }',signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"variant",value:{name:"union",raw:'"default" | "secondary"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"secondary"'}],required:!1}},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1}}]}}],raw:'{ label: string; variant?: "default" | "secondary"; onClick?: () => void }[]',required:!0},description:"카드 아래 버튼. 시안은 '사용처 + 구매하기' 또는 '구매 / 충전 하기' 하나입니다."}]}}],raw:"HomeProduct[]"},description:""},onFavoriteChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string, favorite: boolean) => void",signature:{arguments:[{type:{name:"string"},name:"id"},{type:{name:"boolean"},name:"favorite"}],return:{name:"void"}}},description:""}}};function T({label:r,banners:a}){return a.length?e.jsx(k,{type:"info","aria-label":r,children:a.map(t=>e.jsx(Q,{variant:"info",heading:t.heading,headingLevel:2,artwork:e.jsx(Y,{kind:t.artwork}),children:t.text},t.heading))}):null}function j({className:r,...a}){return e.jsx(J,{className:r,header:e.jsx(ae,{currentMenu:"#home",signedIn:!!a.member,ticketCount:a.member?1:0,unread:!0}),footer:e.jsx(re,{items:[{label:"홈",href:"#home",kind:"home",current:!0},{label:"사용처 탐색",href:"#locations",kind:"locations"},{label:"이용권 구매",href:"#ticket",kind:"ticket"},{label:"마이",href:"#account",kind:"account"},{label:"전체 메뉴",href:"#more",kind:"more"}]}),floating:e.jsx(ne,{}),children:e.jsx(ce,{...a})})}function ce({member:r,heroBanners:a,services:t,personalization:n,products:s,onFavoriteChange:R,pointBanners:E,adBanners:S,infoMenu:O,locationBanners:L}){const q=e.jsx(ee,{items:t,className:"p-0"}),B=e.jsx(X,{...n,headingLevel:2});return e.jsxs("div",{className:"flex flex-col",children:[a.length>0&&e.jsx(k,{type:"hero","aria-label":"이벤트 배너",children:a.map((h,G)=>e.jsx(A,{...h},G))}),e.jsxs("div",{className:"flex flex-col gap-9 px-(--fluid-gutter) pt-5",children:[r?e.jsxs(e.Fragment,{children:[B,q]}):e.jsxs(e.Fragment,{children:[q,B]}),e.jsx(M,{heading:r?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"text-primary",children:r.name}),"님께 추천하는 서비스"]}):"더라운지 BEST 상품",products:s,onFavoriteChange:R}),e.jsx(T,{label:"포인트 안내",banners:E}),S.length>0&&e.jsx(k,{type:"ad","aria-label":"오퍼월 광고",children:S.map(h=>e.jsx(A,{variant:"image",...h},h.src))}),e.jsx(W,{items:O}),e.jsx(T,{label:"라운지 위치 안내",banners:L})]})]})}j.__docgenInfo={description:"앱과 Storybook이 함께 쓰는 메인 화면(FO-MAI-A010000).",methods:[],displayName:"HomeScreen",props:{member:{required:!1,tsType:{name:"signature",type:"object",raw:"{ name: string }",signature:{properties:[{key:"name",value:{name:"string",required:!0}}]}},description:"로그인 회원. 없으면 비로그인 배치(서비스 메뉴 → 제휴카드 안내 → BEST 상품)"},heroBanners:{required:!0,tsType:{name:"Array",elements:[{name:"BannerSlideProps"}],raw:"BannerSlideProps[]"},description:""},services:{required:!0,tsType:{name:"Array",elements:[{name:"ServiceItem"}],raw:"ServiceItem[]"},description:""},personalization:{required:!0,tsType:{name:"Omit",elements:[{name:"ComponentProps",elements:[{name:"Personalization"}],raw:"ComponentProps<typeof Personalization>"},{name:"literal",value:'"headingLevel"'}],raw:'Omit<ComponentProps<typeof Personalization>, "headingLevel">'},description:"내 카드·eSIM·항공편. 비로그인은 카드 등록 안내만 보이도록 onAddJourney 없이 넘깁니다."},products:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  id: string;
  name: string;
  /** 상품 사진 주소 */
  image: string;
  price: number;
  /** 가격 뒤 단위. 가격이 여러 개인 상품은 "부터" */
  priceSuffix?: "원" | "부터";
  originalPrice?: number;
  /** 할인율(%). 정가가 있을 때 함께 보여 줍니다. */
  discountRate?: number;
  /** 사진 위 혜택 배지(예: 최대 37% 할인) */
  badge?: string;
  favorite?: boolean;
  /** 카드 아래 버튼. 시안은 '사용처 + 구매하기' 또는 '구매 / 충전 하기' 하나입니다. */
  actions: { label: string; variant?: "default" | "secondary"; onClick?: () => void }[];
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}},{key:"image",value:{name:"string",required:!0},description:"상품 사진 주소"},{key:"price",value:{name:"number",required:!0}},{key:"priceSuffix",value:{name:"union",raw:'"원" | "부터"',elements:[{name:"literal",value:'"원"'},{name:"literal",value:'"부터"'}],required:!1},description:'가격 뒤 단위. 가격이 여러 개인 상품은 "부터"'},{key:"originalPrice",value:{name:"number",required:!1}},{key:"discountRate",value:{name:"number",required:!1},description:"할인율(%). 정가가 있을 때 함께 보여 줍니다."},{key:"badge",value:{name:"string",required:!1},description:"사진 위 혜택 배지(예: 최대 37% 할인)"},{key:"favorite",value:{name:"boolean",required:!1}},{key:"actions",value:{name:"Array",elements:[{name:"signature",type:"object",raw:'{ label: string; variant?: "default" | "secondary"; onClick?: () => void }',signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"variant",value:{name:"union",raw:'"default" | "secondary"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"secondary"'}],required:!1}},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1}}]}}],raw:'{ label: string; variant?: "default" | "secondary"; onClick?: () => void }[]',required:!0},description:"카드 아래 버튼. 시안은 '사용처 + 구매하기' 또는 '구매 / 충전 하기' 하나입니다."}]}}],raw:"HomeProduct[]"},description:""},onFavoriteChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string, favorite: boolean) => void",signature:{arguments:[{type:{name:"string"},name:"id"},{type:{name:"boolean"},name:"favorite"}],return:{name:"void"}}},description:""},pointBanners:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  heading: string;
  text: string;
  artwork: "points" | "location";
  href?: string;
}`,signature:{properties:[{key:"heading",value:{name:"string",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"artwork",value:{name:"union",raw:'"points" | "location"',elements:[{name:"literal",value:'"points"'},{name:"literal",value:'"location"'}],required:!0}},{key:"href",value:{name:"string",required:!1}}]}}],raw:"HomeInfoBanner[]"},description:""},adBanners:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ src: string; tabletSrc?: string; alt: string; href?: string }",signature:{properties:[{key:"src",value:{name:"string",required:!0}},{key:"tabletSrc",value:{name:"string",required:!1}},{key:"alt",value:{name:"string",required:!0}},{key:"href",value:{name:"string",required:!1}}]}}],raw:"{ src: string; tabletSrc?: string; alt: string; href?: string }[]"},description:""},infoMenu:{required:!0,tsType:{name:'ComponentProps["items"]',raw:'ComponentProps<typeof InfoMenu>["items"]'},description:""},locationBanners:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  heading: string;
  text: string;
  artwork: "points" | "location";
  href?: string;
}`,signature:{properties:[{key:"heading",value:{name:"string",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"artwork",value:{name:"union",raw:'"points" | "location"',elements:[{name:"literal",value:'"points"'},{name:"literal",value:'"location"'}],required:!0}},{key:"href",value:{name:"string",required:!1}}]}}],raw:"HomeInfoBanner[]"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const{fn:v}=__STORYBOOK_MODULE_TEST__,{cards:C,journey:N}=y.personalization,pe=[{id:"world",name:"전세계 라운지 이용권",image:c.worldLounge,price:35e3,priceSuffix:"부터",actions:g},{id:"matina",name:"마티나 골드 이용권",image:c.matina,price:45e3,originalPrice:77e3,discountRate:42,actions:g},{id:"train",name:"공항 직통열차 예매권",image:c.expressTrain,price:12e3,originalPrice:13e3,discountRate:8,actions:g},_],ge={...N,tone:"today",countdown:"여행 D-day",details:[{label:"출발",value:"T2"},{label:"체크인카운터",value:"H"},{label:"출국장",value:"3번"},{label:"탑승구",value:"222"}]},fe={title:"더라운지 eSIM",remaining:"4.5GB 남음",total:"10GB",fraction:.45,updated:"29초전 업데이트",onRefresh:v()},p={onAddCard:v(),onDiscoverCards:v(),onAddJourney:v()},w={...H,onFavoriteChange:v()},ve={title:"Screens/메인/홈",component:j,parameters:{ia:["FO-MAI-A010000"],layout:"fullscreen",docs:{description:{component:"메인 홈 화면입니다. 비로그인은 서비스 메뉴 → 제휴카드 안내 → BEST 상품, 로그인은 내 카드·eSIM·항공편 → 서비스 메뉴 → 추천 서비스 순서입니다. 노출 상품, PC 제외 기능, GPS 연동은 기획 미정(IA 비고)입니다."}}},render:r=>e.jsx($,{children:e.jsx(j,{...r,className:"h-full supports-[height:100dvh]:h-full"})})},o={name:"비로그인",args:{...w,products:pe,personalization:{onAddCard:p.onAddCard,onDiscoverCards:p.onDiscoverCards}}},i={name:"로그인 · 카드 미등록",args:{...y,onFavoriteChange:w.onFavoriteChange,personalization:p}},l={name:"카드 등록 후",args:{...i.args,personalization:{...p,cards:C}}},u={name:"여정 등록 후",args:{...y,onFavoriteChange:w.onFavoriteChange,personalization:{...p,...y.personalization}}},m={name:"출발 당일",args:{...i.args,personalization:{...p,cards:C,journey:ge}}},d={name:"eSIM 등록 후",args:{...i.args,personalization:{...p,cards:C,journey:N,esim:fe}}};o.parameters={...o.parameters,design:f(["6083-24446","01 · 비로그인"])};i.parameters={...i.parameters,design:f(["6151-30592","02 · 로그인"])};l.parameters={...l.parameters,design:f(["6151-31468","카드 등록 후"])};u.parameters={...u.parameters,design:f(["6151-32582","여정 등록 후"])};m.parameters={...m.parameters,design:f(["6958-29051","출발 당일 탑승권"])};d.parameters={...d.parameters,design:f(["6151-33141","이심 등록 후"])};const he=["Guest","SignedIn","CardRegistered","JourneyRegistered","DepartureDay","EsimRegistered"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "비로그인",
  args: {
    ...common,
    products: bestProducts,
    personalization: {
      onAddCard: handlers.onAddCard,
      onDiscoverCards: handlers.onDiscoverCards
    }
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "로그인 · 카드 미등록",
  args: {
    ...journeyHome,
    onFavoriteChange: common.onFavoriteChange,
    personalization: handlers
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "카드 등록 후",
  args: {
    ...SignedIn.args!,
    personalization: {
      ...handlers,
      cards
    }
  } as HomeScreenProps
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "여정 등록 후",
  args: {
    ...journeyHome,
    onFavoriteChange: common.onFavoriteChange,
    personalization: {
      ...handlers,
      ...journeyHome.personalization
    }
  } as HomeScreenProps
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "출발 당일",
  args: {
    ...SignedIn.args!,
    personalization: {
      ...handlers,
      cards,
      journey: departureDay
    }
  } as HomeScreenProps
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "eSIM 등록 후",
  args: {
    ...SignedIn.args!,
    personalization: {
      ...handlers,
      cards,
      journey,
      esim
    }
  } as HomeScreenProps
}`,...d.parameters?.docs?.source}}};const _e=Object.freeze(Object.defineProperty({__proto__:null,CardRegistered:l,DepartureDay:m,EsimRegistered:d,Guest:o,JourneyRegistered:u,SignedIn:i,__namedExportsOrder:he,default:ve},Symbol.toStringTag,{value:"Module"}));export{_e as _};
