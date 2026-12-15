import{j as g}from"./iframe-Dt9teZ-U.js";import{a as i}from"./figma-design-gKpLZAP4.js";import{s as m}from"./home-media-C5EBvdK-.js";import{A as h}from"./app-device-frame-CCTKnYOB.js";import{j as c,b as u,e as v,h as B,H as C}from"./home-screen-DoHfUSI_.js";const{fn:d}=__STORYBOOK_MODULE_TEST__,{cards:p,journey:S}=c.personalization,y=[{id:"world",name:"전세계 라운지 이용권",image:m.worldLounge,price:35e3,priceSuffix:"부터",actions:u},{id:"matina",name:"마티나 골드 이용권",image:m.matina,price:45e3,originalPrice:77e3,discountRate:42,actions:u},{id:"train",name:"공항 직통열차 예매권",image:m.expressTrain,price:12e3,originalPrice:13e3,discountRate:8,actions:u},v],F={...S,tone:"today",countdown:"여행 D-day",details:[{label:"출발",value:"T2"},{label:"체크인카운터",value:"H"},{label:"출국장",value:"3번"},{label:"탑승구",value:"222"}]},_={title:"더라운지 eSIM",remaining:"4.5GB 남음",total:"10GB",fraction:.45,updated:"29초전 업데이트",onRefresh:d()},t={onAddCard:d(),onDiscoverCards:d(),onAddJourney:d()},l={...B,onFavoriteChange:d()},f={title:"Screens/메인/홈",component:C,parameters:{ia:["FO-MAI-A010000"],layout:"fullscreen",docs:{description:{component:"메인 홈 화면입니다. 비로그인은 서비스 메뉴 → 제휴카드 안내 → BEST 상품, 로그인은 내 카드·eSIM·항공편 → 서비스 메뉴 → 추천 서비스 순서입니다. 노출 상품, PC 제외 기능, GPS 연동은 기획 미정(IA 비고)입니다."}}},render:D=>g.jsx(h,{children:g.jsx(C,{...D,className:"h-full supports-[height:100dvh]:h-full"})})},r={name:"비로그인",args:{...l,products:y,personalization:{onAddCard:t.onAddCard,onDiscoverCards:t.onDiscoverCards}}},e={name:"로그인 · 카드 미등록",args:{...c,onFavoriteChange:l.onFavoriteChange,personalization:t}},a={name:"카드 등록 후",args:{...e.args,personalization:{...t,cards:p}}},n={name:"여정 등록 후",args:{...c,onFavoriteChange:l.onFavoriteChange,personalization:{...t,...c.personalization}}},o={name:"출발 당일",args:{...e.args,personalization:{...t,cards:p,journey:F}}},s={name:"eSIM 등록 후",args:{...e.args,personalization:{...t,cards:p,journey:S,esim:_}}};r.parameters={...r.parameters,design:i(["6083-24446","01 · 비로그인"])};e.parameters={...e.parameters,design:i(["6151-30592","02 · 로그인"])};a.parameters={...a.parameters,design:i(["6151-31468","카드 등록 후"])};n.parameters={...n.parameters,design:i(["6151-32582","여정 등록 후"])};o.parameters={...o.parameters,design:i(["6958-29051","출발 당일 탑승권"])};s.parameters={...s.parameters,design:i(["6151-33141","이심 등록 후"])};const z=["Guest","SignedIn","CardRegistered","JourneyRegistered","DepartureDay","EsimRegistered"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "비로그인",
  args: {
    ...common,
    products: bestProducts,
    personalization: {
      onAddCard: handlers.onAddCard,
      onDiscoverCards: handlers.onDiscoverCards
    }
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "로그인 · 카드 미등록",
  args: {
    ...journeyHome,
    onFavoriteChange: common.onFavoriteChange,
    personalization: handlers
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "카드 등록 후",
  args: {
    ...SignedIn.args!,
    personalization: {
      ...handlers,
      cards
    }
  } as HomeScreenProps
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "여정 등록 후",
  args: {
    ...journeyHome,
    onFavoriteChange: common.onFavoriteChange,
    personalization: {
      ...handlers,
      ...journeyHome.personalization
    }
  } as HomeScreenProps
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "출발 당일",
  args: {
    ...SignedIn.args!,
    personalization: {
      ...handlers,
      cards,
      journey: departureDay
    }
  } as HomeScreenProps
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const H=Object.freeze(Object.defineProperty({__proto__:null,CardRegistered:a,DepartureDay:o,EsimRegistered:s,Guest:r,JourneyRegistered:n,SignedIn:e,__namedExportsOrder:z,default:f},Symbol.toStringTag,{value:"Module"}));export{H as _};
