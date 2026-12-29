import{j as e}from"./iframe-BJe2UAbY.js";import{f as g}from"./figma-design-r11OZ9PX.js";import{a as y}from"./home-media-Ci6FSJgj.js";import{A as H,a as M}from"./app-layout-Bi0tw8mu.js";import{j as v,b as h,e as R,h as N}from"./home-content-nLDprnMD.js";import{a as b,b as w,B as E,d as O}from"./banner-BpRRoQy1.js";import{I as L}from"./info-menu-wJfUYYq5.js";import{P as G}from"./personalization-DE2zu55k.js";import{S as J}from"./service-menu-CXKCk8D_.js";import{B as K}from"./bottom-menu-BD03EePA.js";import{M as Q}from"./main-header-Cw97_8oO.js";import{Q as $}from"./quick-menu-BN22rAYM.js";import{n as U}from"./image-YFTEtYed.js";import{B as Y}from"./button-BTmM6DoZ.js";import{F as V}from"./favorite-button-DFDSqeVG.js";import{T as W}from"./thumbnail-card-B-J9rfs8.js";const B=new Intl.NumberFormat("ko-KR");function F({heading:n,products:a,onFavoriteChange:t}){return a.length?e.jsxs("section",{"aria-labelledby":"home-products-heading",className:"grid gap-4",children:[e.jsx("h2",{id:"home-products-heading",className:"text-lg leading-[1.3] font-bold",children:n}),e.jsx("ul",{className:"grid grid-cols-2 gap-x-3 gap-y-4 @min-[40rem]:grid-cols-4",children:a.map(r=>e.jsx("li",{className:"min-w-0",children:e.jsx(W,{title:r.name,image:e.jsx(U,{unoptimized:!0,width:162,height:162,src:r.image,alt:""}),badge:r.badge,originalPrice:r.originalPrice===void 0?void 0:`${B.format(r.originalPrice)}원`,discount:r.discountRate===void 0?void 0:`${r.discountRate}%`,price:e.jsxs(e.Fragment,{children:[B.format(r.price),e.jsx("span",{className:"font-normal",children:r.priceSuffix??"원"})]}),favorite:e.jsx(V,{label:r.name,defaultPressed:r.favorite,onPressedChange:s=>t?.(r.id,s)}),actions:r.actions.map(s=>e.jsx(Y,{size:"xs",variant:s.variant,onClick:s.onClick,children:s.label},s.label))})},r.id))})]}):null}F.__docgenInfo={description:`메인 상품 목록 구역(Figma Product_picks): 제목 + 2열 썸네일 상품 카드.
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
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}},{key:"image",value:{name:"string",required:!0},description:"상품 사진 주소"},{key:"price",value:{name:"number",required:!0}},{key:"priceSuffix",value:{name:"union",raw:'"원" | "부터"',elements:[{name:"literal",value:'"원"'},{name:"literal",value:'"부터"'}],required:!1},description:'가격 뒤 단위. 가격이 여러 개인 상품은 "부터"'},{key:"originalPrice",value:{name:"number",required:!1}},{key:"discountRate",value:{name:"number",required:!1},description:"할인율(%). 정가가 있을 때 함께 보여 줍니다."},{key:"badge",value:{name:"string",required:!1},description:"사진 위 혜택 배지(예: 최대 37% 할인)"},{key:"favorite",value:{name:"boolean",required:!1}},{key:"actions",value:{name:"Array",elements:[{name:"signature",type:"object",raw:'{ label: string; variant?: "default" | "secondary"; onClick?: () => void }',signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"variant",value:{name:"union",raw:'"default" | "secondary"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"secondary"'}],required:!1}},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1}}]}}],raw:'{ label: string; variant?: "default" | "secondary"; onClick?: () => void }[]',required:!0},description:"카드 아래 버튼. 시안은 '사용처 + 구매하기' 또는 '구매 / 충전 하기' 하나입니다."}]}}],raw:"HomeProduct[]"},description:""},onFavoriteChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string, favorite: boolean) => void",signature:{arguments:[{type:{name:"string"},name:"id"},{type:{name:"boolean"},name:"favorite"}],return:{name:"void"}}},description:""}}};function P({label:n,banners:a}){return a.length?e.jsx(b,{type:"info","aria-label":n,children:a.map(t=>e.jsx(E,{variant:"info",heading:t.heading,headingLevel:2,background:t.background,artwork:e.jsx(O,{kind:t.artwork}),children:t.text},t.heading))}):null}function k({className:n,...a}){return e.jsx(H,{className:n,header:e.jsx(Q,{currentMenu:"#home",signedIn:!!a.member,ticketCount:a.member?1:0,unread:!0}),footer:e.jsx(K,{items:[{label:"홈",href:"#home",kind:"home",current:!0},{label:"사용처 탐색",href:"#locations",kind:"locations"},{label:"이용권 구매",href:"#ticket",kind:"ticket"},{label:"마이",href:"#account",kind:"account"},{label:"전체 메뉴",href:"#more",kind:"more"}]}),floating:e.jsx($,{}),children:e.jsx(X,{...a})})}function X({member:n,heroBanners:a,services:t,personalization:r,products:s,onFavoriteChange:T,pointBanners:D,adBanners:j,infoMenu:I,locationBanners:_}){const q=e.jsx(J,{items:t,className:"p-0"}),S=e.jsx(G,{...r,headingLevel:2});return e.jsxs("div",{className:"flex flex-col",children:[a.length>0&&e.jsx(b,{type:"hero","aria-label":"이벤트 배너",children:a.map((f,z)=>e.jsx(w,{...f},z))}),e.jsxs("div",{className:"flex flex-col gap-9 overflow-x-clip px-(--fluid-gutter) pt-5 [--bleed-inset:var(--fluid-gutter)]",children:[n?e.jsxs(e.Fragment,{children:[S,q]}):e.jsxs(e.Fragment,{children:[q,S]}),e.jsx(F,{heading:n?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"text-primary",children:n.name}),"님께 추천하는 서비스"]}):"더라운지 BEST 상품",products:s,onFavoriteChange:T}),e.jsx(P,{label:"포인트 안내",banners:D}),j.length>0&&e.jsx(b,{type:"ad","aria-label":"오퍼월 광고",children:j.map(f=>e.jsx(w,{variant:"image",...f},f.src))}),e.jsx(L,{items:I}),e.jsx(P,{label:"라운지 위치 안내",banners:_})]})]})}k.__docgenInfo={description:"앱과 Storybook이 함께 쓰는 메인 화면(FO-MAI-A010000).",methods:[],displayName:"HomeScreen",props:{member:{required:!1,tsType:{name:"signature",type:"object",raw:"{ name: string }",signature:{properties:[{key:"name",value:{name:"string",required:!0}}]}},description:"로그인 회원. 없으면 비로그인 배치(서비스 메뉴 → 제휴카드 안내 → BEST 상품)"},heroBanners:{required:!0,tsType:{name:"Array",elements:[{name:"BannerSlideProps"}],raw:"BannerSlideProps[]"},description:""},services:{required:!0,tsType:{name:"Array",elements:[{name:"ServiceItem"}],raw:"ServiceItem[]"},description:""},personalization:{required:!0,tsType:{name:"Omit",elements:[{name:"ComponentProps",elements:[{name:"Personalization"}],raw:"ComponentProps<typeof Personalization>"},{name:"literal",value:'"headingLevel"'}],raw:'Omit<ComponentProps<typeof Personalization>, "headingLevel">'},description:"내 카드·eSIM·항공편. 비로그인은 카드 등록 안내만 보이도록 onAddJourney 없이 넘깁니다."},products:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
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
  /** 배경색(운영 콘텐츠 값) */
  background?: string;
}`,signature:{properties:[{key:"heading",value:{name:"string",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"artwork",value:{name:"union",raw:'"points" | "location"',elements:[{name:"literal",value:'"points"'},{name:"literal",value:'"location"'}],required:!0}},{key:"href",value:{name:"string",required:!1}},{key:"background",value:{name:"string",required:!1},description:"배경색(운영 콘텐츠 값)"}]}}],raw:"HomeInfoBanner[]"},description:""},adBanners:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ src: string; tabletSrc?: string; alt: string; href?: string }",signature:{properties:[{key:"src",value:{name:"string",required:!0}},{key:"tabletSrc",value:{name:"string",required:!1}},{key:"alt",value:{name:"string",required:!0}},{key:"href",value:{name:"string",required:!1}}]}}],raw:"{ src: string; tabletSrc?: string; alt: string; href?: string }[]"},description:""},infoMenu:{required:!0,tsType:{name:'ComponentProps["items"]',raw:'ComponentProps<typeof InfoMenu>["items"]'},description:""},locationBanners:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  heading: string;
  text: string;
  artwork: "points" | "location";
  href?: string;
  /** 배경색(운영 콘텐츠 값) */
  background?: string;
}`,signature:{properties:[{key:"heading",value:{name:"string",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"artwork",value:{name:"union",raw:'"points" | "location"',elements:[{name:"literal",value:'"points"'},{name:"literal",value:'"location"'}],required:!0}},{key:"href",value:{name:"string",required:!1}},{key:"background",value:{name:"string",required:!1},description:"배경색(운영 콘텐츠 값)"}]}}],raw:"HomeInfoBanner[]"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const{fn:p}=__STORYBOOK_MODULE_TEST__,{cards:x,journey:A}=v.personalization,Z=[{id:"world",name:"전세계 라운지 이용권",image:y.worldLounge,price:35e3,priceSuffix:"부터",actions:h},{id:"matina",name:"마티나 골드 이용권",image:y.matina,price:45e3,originalPrice:77e3,discountRate:42,actions:h},{id:"train",name:"공항 직통열차 예매권",image:y.expressTrain,price:12e3,originalPrice:13e3,discountRate:8,actions:h},R],ee={...A,tone:"today",countdown:"여행 D-day",details:[{label:"출발",value:"T2"},{label:"체크인카운터",value:"H"},{label:"출국장",value:"3번"},{label:"탑승구",value:"222"}]},re={title:"더라운지 eSIM",remaining:"4.5GB 남음",total:"10GB",fraction:.45,updated:"29초전 업데이트",onRefresh:p()},c={onAddCard:p(),onDiscoverCards:p(),onAddJourney:p()},C={...N,onFavoriteChange:p()},ae={title:"Screens/메인/홈",component:k,parameters:{ia:["FO-MAI-A010000"],layout:"fullscreen",docs:{description:{component:"메인 홈 화면입니다. 비로그인은 서비스 메뉴 → 제휴카드 안내 → BEST 상품, 로그인은 내 카드·eSIM·항공편 → 서비스 메뉴 → 추천 서비스 순서입니다. 노출 상품, PC 제외 기능, GPS 연동은 기획 미정(IA 비고)입니다."}}},render:n=>e.jsx(M,{children:e.jsx(k,{...n,className:"h-full supports-[height:100dvh]:h-full"})})},o={name:"비로그인",args:{...C,products:Z,personalization:{onAddCard:c.onAddCard,onDiscoverCards:c.onDiscoverCards}}},i={name:"로그인 · 카드 미등록",args:{...v,onFavoriteChange:C.onFavoriteChange,personalization:c}},l={name:"카드 등록 후",args:{...i.args,personalization:{...c,cards:x}}},u={name:"여정 등록 후",args:{...v,onFavoriteChange:C.onFavoriteChange,personalization:{...c,...v.personalization}}},m={name:"출발 당일",args:{...i.args,personalization:{...c,cards:x,journey:ee}}},d={name:"eSIM 등록 후",args:{...i.args,personalization:{...c,cards:x,journey:A,esim:re}}};o.parameters={...o.parameters,design:g(["6083-24446","01 · 비로그인"])};i.parameters={...i.parameters,design:g(["6151-30592","02 · 로그인"])};l.parameters={...l.parameters,design:g(["6151-31468","카드 등록 후"])};u.parameters={...u.parameters,design:g(["6151-32582","여정 등록 후"])};m.parameters={...m.parameters,design:g(["6958-29051","출발 당일 탑승권"])};d.parameters={...d.parameters,design:g(["6151-33141","이심 등록 후"])};const ne=["Guest","SignedIn","CardRegistered","JourneyRegistered","DepartureDay","EsimRegistered"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const ke=Object.freeze(Object.defineProperty({__proto__:null,CardRegistered:l,DepartureDay:m,EsimRegistered:d,Guest:o,JourneyRegistered:u,SignedIn:i,__namedExportsOrder:ne,default:ae},Symbol.toStringTag,{value:"Module"}));export{ke as _};
