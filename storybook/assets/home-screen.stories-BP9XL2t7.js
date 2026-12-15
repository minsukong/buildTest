import{j as e}from"./iframe-BJCqelJP.js";import{n as A}from"./image-BLEzALVa.js";import{a as k,b as q,B as E,d as O,c as R,e as G}from"./banner-CSFhfidx.js";import{B as Q}from"./bottom-menu-BZ7npK-C.js";import{B as I}from"./button-CngJ0eIi.js";import{a as f}from"./figma-design-gKpLZAP4.js";import{L as J,A as K}from"./icon-7KJnBoKV.js";import{a as Y,A as Z}from"./app-layout-CKCHYwPT.js";import{M as $}from"./main-header-DygyiWpA.js";import{Q as V}from"./quick-menu-DBYP_9wS.js";import{I as W}from"./info-menu-DD2rnk7i.js";import{P as X}from"./personalization-B0vIdPpo.js";import{S as ee}from"./service-menu-Cjua3WyS.js";import{F as re}from"./favorite-button-7w4xzxua.js";import{T as ae}from"./thumbnail-card-URzQNYal.js";import{D as ne}from"./download-DpbOCO_q.js";const c={worldLounge:new URL(""+new URL("world-lounge-KVPvBQEB.jpg",import.meta.url).href,import.meta.url).href,matina:new URL(""+new URL("matina-B6vN98uO.jpg",import.meta.url).href,import.meta.url).href,expressTrain:new URL(""+new URL("express-train-B2sSmutz.jpg",import.meta.url).href,import.meta.url).href,esim:new URL(""+new URL("esim-D_vydZoF.jpg",import.meta.url).href,import.meta.url).href,lounge:new URL(""+new URL("lounge-qQhr40rQ.jpg",import.meta.url).href,import.meta.url).href},b={shinhan:new URL(""+new URL("card-sh-best-CNrdyfMt.png",import.meta.url).href,import.meta.url).href,marriott:new URL(""+new URL("card-marriott-cv_O9oT8.png",import.meta.url).href,import.meta.url).href,diners:new URL(""+new URL("card-diners-SHEnuy69.png",import.meta.url).href,import.meta.url).href},D={heroArtwork:new URL(""+new URL("banner-hero-lounge-Dvq1bkTH.png",import.meta.url).href,import.meta.url).href,heroImage:new URL(""+new URL("banner-hero-sample-zWq4fbiN.png",import.meta.url).href,import.meta.url).href,ads:[{src:new URL(""+new URL("banner-ad-kakaopay-BIlBHP85.png",import.meta.url).href,import.meta.url).href,tabletSrc:new URL(""+new URL("banner-ad-kakaopay-tablet-DpErxTZ_.png",import.meta.url).href,import.meta.url).href,alt:"카카오페이 손해보험 안전 귀국 시 10% 캐시백 (최대 3만원)"},{src:new URL(""+new URL("banner-ad-sample-1-yAsQYv88.png",import.meta.url).href,import.meta.url).href,alt:"라운지 이용권 첫 구매 시 10% 캐시백 (최대 3만원)"},{src:new URL(""+new URL("banner-ad-sample-2-D9D3wHGC.png",import.meta.url).href,import.meta.url).href,alt:"공항 라운지 지금 예약하면 2,000P 적립 (선착순 1,000명)"},{src:new URL(""+new URL("banner-ad-sample-3-C2HSq-Iu.png",import.meta.url).href,import.meta.url).href,alt:"해외여행자 보험 가입 고객 전원 라운지 무료 (기간 한정)"}]},P=new Intl.NumberFormat("ko-KR");function T({heading:r,products:n,onFavoriteChange:t}){return n.length?e.jsxs("section",{"aria-labelledby":"home-products-heading",className:"grid gap-4",children:[e.jsx("h2",{id:"home-products-heading",className:"text-lg leading-[1.3] font-bold",children:r}),e.jsx("ul",{className:"grid grid-cols-2 gap-x-3 gap-y-4 @min-[40rem]:grid-cols-4",children:n.map(a=>e.jsx("li",{className:"min-w-0",children:e.jsx(ae,{title:a.name,image:e.jsx(A,{unoptimized:!0,width:162,height:162,src:a.image,alt:""}),badge:a.badge,originalPrice:a.originalPrice===void 0?void 0:`${P.format(a.originalPrice)}원`,discount:a.discountRate===void 0?void 0:`${a.discountRate}%`,price:e.jsxs(e.Fragment,{children:[P.format(a.price),e.jsx("span",{className:"font-normal",children:a.priceSuffix??"원"})]}),favorite:e.jsx(re,{label:a.name,defaultPressed:a.favorite,onPressedChange:s=>t?.(a.id,s)}),actions:a.actions.map(s=>e.jsx(I,{size:"xs",variant:s.variant,onClick:s.onClick,children:s.label},s.label))})},a.id))})]}):null}T.__docgenInfo={description:`메인 상품 목록 구역(Figma Product_picks): 제목 + 2열 썸네일 상품 카드.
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
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}},{key:"image",value:{name:"string",required:!0},description:"상품 사진 주소"},{key:"price",value:{name:"number",required:!0}},{key:"priceSuffix",value:{name:"union",raw:'"원" | "부터"',elements:[{name:"literal",value:'"원"'},{name:"literal",value:'"부터"'}],required:!1},description:'가격 뒤 단위. 가격이 여러 개인 상품은 "부터"'},{key:"originalPrice",value:{name:"number",required:!1}},{key:"discountRate",value:{name:"number",required:!1},description:"할인율(%). 정가가 있을 때 함께 보여 줍니다."},{key:"badge",value:{name:"string",required:!1},description:"사진 위 혜택 배지(예: 최대 37% 할인)"},{key:"favorite",value:{name:"boolean",required:!1}},{key:"actions",value:{name:"Array",elements:[{name:"signature",type:"object",raw:'{ label: string; variant?: "default" | "secondary"; onClick?: () => void }',signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"variant",value:{name:"union",raw:'"default" | "secondary"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"secondary"'}],required:!1}},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1}}]}}],raw:'{ label: string; variant?: "default" | "secondary"; onClick?: () => void }[]',required:!0},description:"카드 아래 버튼. 시안은 '사용처 + 구매하기' 또는 '구매 / 충전 하기' 하나입니다."}]}}],raw:"HomeProduct[]"},description:""},onFavoriteChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string, favorite: boolean) => void",signature:{arguments:[{type:{name:"string"},name:"id"},{type:{name:"boolean"},name:"favorite"}],return:{name:"void"}}},description:""}}};function L({label:r,banners:n}){return n.length?e.jsx(k,{type:"info","aria-label":r,children:n.map(t=>e.jsx(E,{variant:"info",heading:t.heading,headingLevel:2,artwork:e.jsx(O,{kind:t.artwork}),children:t.text},t.heading))}):null}function x({member:r,heroBanners:n,services:t,personalization:a,products:s,onFavoriteChange:_,pointBanners:M,adBanners:S,infoMenu:z,locationBanners:N}){const C=e.jsx(ee,{items:t,className:"p-0"}),B=e.jsx(X,{...a,headingLevel:2});return e.jsxs("div",{className:"flex flex-col",children:[n.length>0&&e.jsx(k,{type:"hero","aria-label":"이벤트 배너",children:n.map((v,H)=>e.jsx(q,{...v},H))}),e.jsxs("div",{className:"flex flex-col gap-9 px-(--fluid-gutter) pt-5",children:[r?e.jsxs(e.Fragment,{children:[B,C]}):e.jsxs(e.Fragment,{children:[C,B]}),e.jsx(T,{heading:r?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"text-primary",children:r.name}),"님께 추천하는 서비스"]}):"더라운지 BEST 상품",products:s,onFavoriteChange:_}),e.jsx(L,{label:"포인트 안내",banners:M}),S.length>0&&e.jsx(k,{type:"ad","aria-label":"오퍼월 광고",children:S.map(v=>e.jsx(q,{variant:"image",...v},v.src))}),e.jsx(W,{items:z}),e.jsx(L,{label:"라운지 위치 안내",banners:N})]})]})}x.__docgenInfo={description:`메인(홈) 본문(Figma Main Page, IA FO-MAI-A010000). 화면 틀(AppLayout·MainHeader·하단 메뉴)은 라우트에서 감쌉니다.
히어로 배너는 화면 폭을 채우고, 나머지 구역은 좌우 20px 여백 안에서 36px 간격으로 쌓습니다.
로그인하면 개인화(내 카드·eSIM·항공편)가 서비스 메뉴보다 위로 올라갑니다.`,methods:[],displayName:"HomeScreen",props:{member:{required:!1,tsType:{name:"signature",type:"object",raw:"{ name: string }",signature:{properties:[{key:"name",value:{name:"string",required:!0}}]}},description:"로그인 회원. 없으면 비로그인 배치(서비스 메뉴 → 제휴카드 안내 → BEST 상품)"},heroBanners:{required:!0,tsType:{name:"Array",elements:[{name:"BannerSlideProps"}],raw:"BannerSlideProps[]"},description:""},services:{required:!0,tsType:{name:"Array",elements:[{name:"ServiceItem"}],raw:"ServiceItem[]"},description:""},personalization:{required:!0,tsType:{name:"Omit",elements:[{name:"ComponentProps",elements:[{name:"Personalization"}],raw:"ComponentProps<typeof Personalization>"},{name:"literal",value:'"headingLevel"'}],raw:'Omit<ComponentProps<typeof Personalization>, "headingLevel">'},description:"내 카드·eSIM·항공편. 비로그인은 카드 등록 안내만 보이도록 onAddJourney 없이 넘깁니다."},products:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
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
}`,signature:{properties:[{key:"heading",value:{name:"string",required:!0}},{key:"text",value:{name:"string",required:!0}},{key:"artwork",value:{name:"union",raw:'"points" | "location"',elements:[{name:"literal",value:'"points"'},{name:"literal",value:'"location"'}],required:!0}},{key:"href",value:{name:"string",required:!1}}]}}],raw:"HomeInfoBanner[]"},description:""}}};const{fn:h}=__STORYBOOK_MODULE_TEST__,ie=e.jsxs(e.Fragment,{children:[e.jsx("b",{children:"돌아오는 공항"}),"에서도",e.jsx("br",{}),e.jsx(G,{children:"해외라운지"})," 쉽게 찾기!"]}),te=[...R.slice(2),...R.slice(0,2)].map(r=>({background:r,accent:"#2169EF",artwork:D.heroArtwork,title:ie,href:"#"})),se=[{label:"공항라운지",href:"#lounge",service:"lounge",badge:"인기"},{label:"공항다이닝",href:"#dining",service:"dining"},{label:"공항리무진",href:"#limousine",service:"limousine"},{label:"공항직통열차",href:"#train",service:"train"},{label:"더라운지eSIM",href:"#esim",service:"esim",badge:"New",badgeTone:"red"},{label:"패스트트랙",href:"#fast-track",service:"fast-track"},{label:"투어/티켓",href:"#tour",service:"tour"},{label:"호텔브런치",href:"#brunch",service:"brunch"},{label:"골프커피",href:"#golf-coffee",service:"golf-coffee"},{label:"공항커피",href:"#airport-coffee",service:"airport-coffee"},{label:"공항발렛",href:"#valet",service:"valet"},{label:"다락휴 호텔",href:"#hotel",service:"hotel"}],g=[{label:"사용처",variant:"secondary"},{label:"구매하기"}],U={id:"esim",name:"더라운지 eSIM",image:c.esim,price:4600,priceSuffix:"부터",badge:"최대 37% 할인",actions:[{label:"구매 / 충전 하기"}]},oe=[{id:"world",name:"전세계 라운지 이용권",image:c.worldLounge,price:35e3,priceSuffix:"부터",actions:g},{id:"matina",name:"마티나 골드 이용권",image:c.matina,price:45e3,originalPrice:77e3,discountRate:42,actions:g},{id:"train",name:"공항 직통열차 예매권",image:c.expressTrain,price:12e3,originalPrice:13e3,discountRate:8,actions:g},U],le=[{id:"domestic",name:"국내라운지 이용권",image:c.lounge,price:35e3,originalPrice:89e3,discountRate:42,actions:g},{id:"matina",name:"마티나 골드 이용권",image:c.matina,price:45e3,originalPrice:77e3,discountRate:42,actions:g},{id:"world",name:"전세계 라운지 이용권",image:c.worldLounge,price:35e3,priceSuffix:"부터",actions:g},U];function w({label:r,issued:n}){return e.jsxs(I,{size:"xs",variant:"outline",className:"w-full justify-between bg-muted/50 text-sm",children:[e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx(J,{name:"ticket",size:18,"aria-hidden":!0,className:"text-primary"}),r]}),n?e.jsx(K,{"aria-hidden":!0}):e.jsx(ne,{"aria-hidden":!0})]})}const y=[{id:"sh",name:"신한카드 The BEST-F (SKYPASS)",image:b.shinhan,allowance:"회수 제한 없음",uses:"사용 5회",action:e.jsx(w,{label:"전세계 라운지 받기"})},{id:"samsung",name:"메리어트 본보이 더 프레스티지™ 삼성카드",image:b.marriott,allowance:"월 6회 / 연 12회",uses:"사용 3회",action:e.jsx(w,{label:"이용권 보기",issued:!0})},{id:"woori",name:"우리카드 다이너스클럽 포인트",image:b.diners,allowance:"월 6회 / 연 12회",uses:"사용 3회",action:e.jsx(w,{label:"이용권 받기"})}].map(({image:r,...n})=>({...n,artwork:e.jsx(A,{unoptimized:!0,width:68,height:107,src:r,alt:""})})),j={passenger:"GIL DONG HONG",passLabel:"BOARDING PASS",countdown:"여행 D-7",date:"2026.10.01 14:00",flight:"OZ745",from:"ICN 인천",to:"MEL 멜버른",details:[{label:"출발",value:"T1"},{label:"체크인카운터",value:"H"},{label:"출국장",value:"3번"},{label:"탑승구",value:"(-)"}]},me={...j,tone:"today",countdown:"여행 D-day",details:[{label:"출발",value:"T2"},{label:"체크인카운터",value:"H"},{label:"출국장",value:"3번"},{label:"탑승구",value:"222"}]},ue={title:"더라운지 eSIM",remaining:"4.5GB 남음",total:"10GB",fraction:.45,updated:"29초전 업데이트",onRefresh:h()},p={onAddCard:h(),onDiscoverCards:h(),onAddJourney:h()},F={heroBanners:te,services:se,onFavoriteChange:h(),pointBanners:[{heading:"광고 보고 포인트 받기",text:"매일 선물상자 열고 포인트 받아가세요.",artwork:"points"}],adBanners:D.ads.map(r=>({...r,href:"#"})),infoMenu:[{label:"공지사항",href:"#notice",kind:"notice"},{label:"제휴문의",href:"#partner",kind:"partner"},{label:"고객센터",href:"#support",kind:"support"},{label:"이용안내",href:"#guide",kind:"guide"}],locationBanners:[["인천국제공항 라운지 위치","탑승게이트에서 가까운 라운지는 어디?"],["김포국제공항 라운지 위치","출발 전 잠깐 쉬어갈 라운지를 찾아보세요."],["김해국제공항 라운지 위치","국제선 출국장 근처 라운지를 안내해요."]].map(([r,n])=>({heading:r,text:n,artwork:"location"}))},de={name:"홍길동"},ce={title:"Screens/메인/홈",component:x,parameters:{ia:["FO-MAI-A010000"],layout:"fullscreen",docs:{description:{component:"메인 홈 화면입니다. 비로그인은 서비스 메뉴 → 제휴카드 안내 → BEST 상품, 로그인은 내 카드·eSIM·항공편 → 서비스 메뉴 → 추천 서비스 순서입니다. 노출 상품, PC 제외 기능, GPS 연동은 기획 미정(IA 비고)입니다."}}},render:r=>e.jsx(Y,{children:e.jsx(Z,{className:"h-full supports-[height:100dvh]:h-full",header:e.jsx($,{currentMenu:"#home",signedIn:!!r.member,ticketCount:r.member?1:0,unread:!0}),footer:e.jsx(Q,{items:[{label:"홈",href:"#home",kind:"home",current:!0},{label:"사용처 탐색",href:"#locations",kind:"locations"},{label:"이용권 구매",href:"#ticket",kind:"ticket"},{label:"마이",href:"#account",kind:"account"},{label:"전체 메뉴",href:"#more",kind:"more"}]}),floating:e.jsx(V,{}),children:e.jsx(x,{...r})})})},o={name:"비로그인",args:{...F,products:oe,personalization:{onAddCard:p.onAddCard,onDiscoverCards:p.onDiscoverCards}}},i={name:"로그인 · 카드 미등록",args:{...F,member:de,products:le,personalization:p}},l={name:"카드 등록 후",args:{...i.args,personalization:{...p,cards:y}}},m={name:"여정 등록 후",args:{...i.args,personalization:{...p,cards:y,journey:j}}},u={name:"출발 당일",args:{...i.args,personalization:{...p,cards:y,journey:me}}},d={name:"eSIM 등록 후",args:{...i.args,personalization:{...p,cards:y,journey:j,esim:ue}}};o.parameters={...o.parameters,design:f(["6083-24446","01 · 비로그인"])};i.parameters={...i.parameters,design:f(["6151-30592","02 · 로그인"])};l.parameters={...l.parameters,design:f(["6151-31468","카드 등록 후"])};m.parameters={...m.parameters,design:f(["6151-32582","여정 등록 후"])};u.parameters={...u.parameters,design:f(["6958-29051","출발 당일 탑승권"])};d.parameters={...d.parameters,design:f(["6151-33141","이심 등록 후"])};const pe=["Guest","SignedIn","CardRegistered","JourneyRegistered","DepartureDay","EsimRegistered"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
    ...common,
    member,
    products: recommendedProducts,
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
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "여정 등록 후",
  args: {
    ...SignedIn.args!,
    personalization: {
      ...handlers,
      cards,
      journey
    }
  } as HomeScreenProps
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "출발 당일",
  args: {
    ...SignedIn.args!,
    personalization: {
      ...handlers,
      cards,
      journey: departureDay
    }
  } as HomeScreenProps
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const Le=Object.freeze(Object.defineProperty({__proto__:null,CardRegistered:l,DepartureDay:u,EsimRegistered:d,Guest:o,JourneyRegistered:m,SignedIn:i,__namedExportsOrder:pe,default:ce},Symbol.toStringTag,{value:"Module"}));export{Le as _};
