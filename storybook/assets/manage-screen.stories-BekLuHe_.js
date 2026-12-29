import{j as e}from"./iframe-BJe2UAbY.js";import{d as q,s as n,a as i}from"./screen-story-BKtwx1Ut.js";import{A as B}from"./affiliate-card-alerts-Bz0ubtJi.js";import{m as N,a as C}from"./affiliate-card-content-BkgDAYOA.js";import{A as b,a as M}from"./affiliate-card-Bav7dml0.js";import{A as w}from"./agreement-list-DZ1z0oWD.js";import{B as h}from"./button-BTmM6DoZ.js";import{a as E}from"./empty-DITrbhZc.js";import{L as c}from"./icon-BgzEs8ps.js";import{S as P}from"./toast-CVv80vjL.js";import{S as J}from"./sub-layout-Dx3k8nF9.js";function a({cards:p,message:x,onBack:v,onAdd:y,onDelete:D,onSetPrimary:k,onHistory:A,className:S}){const j={className:S,title:"제휴카드 관리",onBack:v??(()=>{})};if(!p.length)return e.jsx(J,{...j,children:e.jsxs("div",{className:"grid flex-1 place-content-center justify-items-center gap-4 text-center",children:[e.jsx(E,{size:"page",headingLevel:2,icon:e.jsx(c,{name:"circle-alert"}),title:"등록된 제휴카드가 없어요",children:`제휴카드를 등록하면
라운지 이용권을 받을 수 있어요`}),e.jsx(h,{size:"sm",onClick:y,children:"제휴카드 등록"})]})});const g=p.find(r=>r.primary);return e.jsxs(J,{...j,flush:!0,notice:x&&e.jsx(P,{status:"success",children:x}),children:[e.jsxs("div",{className:"grid gap-4 bg-sidebar px-(--fluid-gutter) py-5 leading-normal",children:[e.jsxs("button",{type:"button",onClick:y,className:"pressable flex items-center gap-3 rounded-md border bg-card p-4 pl-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring",children:[e.jsx("span",{"aria-hidden":!0,className:"grid h-12 w-18 shrink-0 place-items-center rounded-sm bg-primary-hover text-primary",children:e.jsx(c,{name:"plus",size:20})}),e.jsxs("span",{children:[e.jsx("strong",{className:"block text-base",children:"신규카드를 추가해주세요"}),e.jsxs("span",{className:"inline-flex items-center text-sm text-primary",children:["제휴카드 찾기",e.jsx(c,{name:"chevron-right",size:14})]})]})]}),g&&e.jsxs("section",{className:"relative overflow-hidden rounded-md bg-background px-5 py-4 before:absolute before:inset-0 before:bg-primary/20 [&>*]:relative",children:[e.jsxs("p",{className:"flex justify-between gap-2 text-xs",children:[e.jsx("strong",{className:"text-primary",children:"일반결제 대표카드"}),e.jsx("span",{children:"1개만 설정 가능"})]}),e.jsx("h2",{className:"mt-1 text-base font-bold",children:g.name}),e.jsx("p",{className:"text-sm",children:g.detail}),e.jsx("p",{className:"mt-1 text-xs text-bottom-menu-foreground",children:"일반결제 시 이 카드가 먼저 선택돼요."})]})]}),e.jsx("ul",{"aria-label":"등록한 제휴카드",className:"grid gap-4 px-(--fluid-gutter) py-5 @min-[48rem]:grid-cols-2",children:p.map(r=>e.jsxs("li",{className:"grid content-start gap-3 rounded-md border bg-card p-5 text-sm leading-normal @max-[22.5rem]:p-4",children:[e.jsxs("div",{className:"flex min-h-5 flex-wrap items-center gap-x-4 gap-y-1",children:[e.jsxs("span",{className:"mr-auto flex gap-1",children:[r.simplePay&&e.jsx(b,{kind:"simple-pay"}),r.primary&&e.jsx(b,{kind:"primary"})]}),!r.primary&&e.jsx(w,{label:"대표카드로 설정",checked:!1,onChange:()=>k?.(r.id),className:"min-h-0 flex-none gap-1 font-medium"}),e.jsx("button",{type:"button","aria-label":r.name+" 카드삭제",onClick:()=>D?.(r.id),className:"rounded-sm font-medium underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring",children:"카드삭제"})]}),e.jsx(M,{image:r.image,name:r.name,detail:r.detail,children:r.simplePay&&e.jsxs("p",{className:"flex items-center gap-1 text-info",children:[e.jsx(c,{name:"info",size:16,className:"shrink-0"}),"결제 시 간편결제로 결제할 수 있어요"]})}),e.jsxs("p",{className:"flex justify-between gap-2 rounded-sm bg-sidebar px-3 py-2.5 text-xs",children:[e.jsx("span",{className:"text-bottom-menu-foreground",children:r.passSummary}),e.jsx("span",{className:"font-medium",children:r.usageSummary})]}),e.jsx("div",{className:"border-t pt-2",children:e.jsx(h,{variant:"outline",className:"w-full",onClick:()=>A?.(r.id),children:"이용권 발급 내역"})})]},r.id))})]})}a.__docgenInfo={description:"제휴카드 관리(J-1, J-2, J-5, J-6). 대표카드는 한 장만 고를 수 있습니다.",methods:[],displayName:"ManageScreen",props:{cards:{required:!0,tsType:{name:"Array",elements:[{name:"intersection",raw:`AffiliateCard & {
  primary?: boolean;
  /** 간편결제로 결제할 수 있는 카드 */
  simplePay?: boolean;
  passSummary: string;
  usageSummary: string;
}`,elements:[{name:"signature",type:"object",raw:`{
  id: string;
  name: string;
  issuer: AffiliateCardIssuer;
  /** "삼성카드 · 4321"처럼 카드사와 끝 4자리 */
  detail: string;
  /** 세로 이미지(목록) */
  image: string;
  /** 가로 이미지(크게 보기). 없으면 세로 이미지를 씁니다. */
  wideImage?: string;
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}},{key:"issuer",value:{name:"AffiliateCardIssuer",required:!0}},{key:"detail",value:{name:"string",required:!0},description:'"삼성카드 · 4321"처럼 카드사와 끝 4자리'},{key:"image",value:{name:"string",required:!0},description:"세로 이미지(목록)"},{key:"wideImage",value:{name:"string",required:!1},description:"가로 이미지(크게 보기). 없으면 세로 이미지를 씁니다."}]}},{name:"signature",type:"object",raw:`{
  primary?: boolean;
  /** 간편결제로 결제할 수 있는 카드 */
  simplePay?: boolean;
  passSummary: string;
  usageSummary: string;
}`,signature:{properties:[{key:"primary",value:{name:"boolean",required:!1}},{key:"simplePay",value:{name:"boolean",required:!1},description:"간편결제로 결제할 수 있는 카드"},{key:"passSummary",value:{name:"string",required:!0}},{key:"usageSummary",value:{name:"string",required:!0}}]}}]}],raw:"ManagedCard[]"},description:""},message:{required:!1,tsType:{name:"string"},description:""},onBack:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onAdd:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onDelete:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""},onSetPrimary:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""},onHistory:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const s=["FO-MYP-A030100"],_={title:"Screens/마이페이지/내 카드",decorators:[q],parameters:{layout:"fullscreen",ia:s,docs:{description:{component:"등록한 제휴카드를 관리합니다. 카드를 넘겨 보는 '내 카드' 화면은 제휴카드 > 등록 H, 이용권 I와 같은 화면입니다. 이용권 발급 내역(FO-MYP-A030201)은 시안이 없습니다."}}}},f=[{...N,primary:!0},C],t={name:"J-1 제휴카드 관리",render:()=>e.jsx(a,{className:i,cards:f}),parameters:n("8463-66079","J-1",s)},m={name:"J-2 대표카드 변경",render:()=>e.jsx(a,{className:i,cards:[{...C,primary:!0},N],message:"일반결제 대표카드를 하나카드 JADE Classic으로 변경했어요."}),parameters:n("8463-66149","J-2",s)},u={name:"J-3 카드 삭제 확인",render:()=>e.jsxs(e.Fragment,{children:[e.jsx(a,{className:i,cards:f}),e.jsx(B,{open:!0,kind:"deleteCard"})]}),parameters:n("8463-66073","J-3",s)},o={name:"J-4 삭제할 수 없음",render:()=>e.jsxs(e.Fragment,{children:[e.jsx(a,{className:i,cards:f}),e.jsx(B,{open:!0,kind:"deleteBlocked"})]}),parameters:n("8463-66076","J-4",s)},l={name:"J-5 카드 삭제 완료",render:()=>e.jsx(a,{className:i,cards:[{...C,primary:!0}],message:"카드를 삭제했어요. 대표카드는 하나카드 JADE Classic으로 바뀌었어요."}),parameters:n("8463-66225","J-5",s)},d={name:"J-6 등록 카드 없음",render:()=>e.jsx(a,{className:i,cards:[]}),parameters:n("8463-66277","J-6",s)},F=["J1","J2","J3","J4","J5","J6"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "J-1 제휴카드 관리",
  render: () => <ManageScreen className={screenFill} cards={primaryMarriott} />,
  parameters: screenParameters("8463-66079", "J-1", ia)
}`,...t.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "J-2 대표카드 변경",
  render: () => <ManageScreen className={screenFill} cards={[{
    ...managedJade,
    primary: true
  }, managedMarriott]} message="일반결제 대표카드를 하나카드 JADE Classic으로 변경했어요." />,
  parameters: screenParameters("8463-66149", "J-2", ia)
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "J-3 카드 삭제 확인",
  render: () => <><ManageScreen className={screenFill} cards={primaryMarriott} /><AffiliateCardAlert open kind="deleteCard" /></>,
  parameters: screenParameters("8463-66073", "J-3", ia)
}`,...u.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "J-4 삭제할 수 없음",
  render: () => <><ManageScreen className={screenFill} cards={primaryMarriott} /><AffiliateCardAlert open kind="deleteBlocked" /></>,
  parameters: screenParameters("8463-66076", "J-4", ia)
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "J-5 카드 삭제 완료",
  render: () => <ManageScreen className={screenFill} cards={[{
    ...managedJade,
    primary: true
  }]} message="카드를 삭제했어요. 대표카드는 하나카드 JADE Classic으로 바뀌었어요." />,
  parameters: screenParameters("8463-66225", "J-5", ia)
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "J-6 등록 카드 없음",
  render: () => <ManageScreen className={screenFill} cards={[]} />,
  parameters: screenParameters("8463-66277", "J-6", ia)
}`,...d.parameters?.docs?.source}}};const U=Object.freeze(Object.defineProperty({__proto__:null,J1:t,J2:m,J3:u,J4:o,J5:l,J6:d,__namedExportsOrder:F,default:_},Symbol.toStringTag,{value:"Module"}));export{U as _};
