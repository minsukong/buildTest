import{r as te,j as e}from"./iframe-mvuPDFBi.js";import{d as Ee,s as a,a as t}from"./screen-story-B5fM3qaI.js";import{A as h}from"./affiliate-card-alerts-B6qlWbZl.js";import{c as Be,f as De,b as ie,t as ge,g as Ie,h as Fe,r as he}from"./affiliate-card-content-CeUdD6a6.js";import{e as ve,b as qe,c as ke,d as Te,a as Pe}from"./affiliate-card-CyJ94St1.js";import{a as He}from"./agreement-list-BrrVZnuO.js";import{B as m}from"./button-D65gMDHJ.js";import{g as je}from"./drawer-Bciv0_EK.js";import{F as pe}from"./field-vsqDWLhz.js";import{I as _e}from"./input-D2Q17czD.js";import{S as y,a as fe,b as Me}from"./sub-layout-DNphOOaF.js";import{L as ue}from"./icon-Km-n2jwC.js";import{S as Ve}from"./toast-DT0RZnaP.js";import{P as Ge,M as oe}from"./processing-screen-nh8LeQLA.js";import{a as ze}from"./empty-B6yPEsam.js";import{a as Re}from"./radio-group-CKTAPcIB.js";const Ce=[{id:"electronic-finance",label:"전자금융거래 이용약관"},{id:"privacy",label:"개인정보 수집 및 이용 동의"},{id:"third-party",label:"개인정보 제3자 제공 동의"},{id:"issuer",label:"카드사 개인(신용)정보 제공 동의"},{id:"policy",label:"개인정보 처리방침"}];function xe({open:s,card:r,defaultAccepted:i=[],onClose:n,onView:c,onAgree:o}){const[g,d]=te.useState(i);return e.jsx(je,{open:s,onClose:n,title:r.name,description:r.detail,leading:e.jsx(ve,{src:r.image,className:"w-7"}),footer:e.jsx(m,{size:"lg",disabled:!Ce.every(({id:l})=>g.includes(l)),onClick:o,children:"동의하고 카드 등록"}),children:e.jsx(He,{items:Ce,value:g,onChange:d,onView:c??(()=>{})})})}xe.__docgenInfo={description:"약관 동의하고 등록(F-1, F-2)",methods:[],displayName:"AgreementSheet",props:{open:{required:!0,tsType:{name:"boolean"},description:""},card:{required:!0,tsType:{name:"signature",type:"object",raw:`{
  id: string;
  name: string;
  issuer: AffiliateCardIssuer;
  /** "삼성카드 · 4321"처럼 카드사와 끝 4자리 */
  detail: string;
  /** 세로 이미지(목록) */
  image: string;
  /** 가로 이미지(크게 보기). 없으면 세로 이미지를 씁니다. */
  wideImage?: string;
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}},{key:"issuer",value:{name:"AffiliateCardIssuer",required:!0}},{key:"detail",value:{name:"string",required:!0},description:'"삼성카드 · 4321"처럼 카드사와 끝 4자리'},{key:"image",value:{name:"string",required:!0},description:"세로 이미지(목록)"},{key:"wideImage",value:{name:"string",required:!1},description:"가로 이미지(크게 보기). 없으면 세로 이미지를 씁니다."}]}},description:""},defaultAccepted:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"",defaultValue:{value:"[]",computed:!1}},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onView:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""},onAgree:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};const Le={number:["","","",""],expiry:"",cvc:"",password:""},ne=(s,r)=>s.currentTarget.value.replace(/\D/g,"").slice(0,r);function Q({issuerName:s,scannedNumber:r,defaultValues:i,errors:n={},onBack:c,onScan:o,onChangeIssuer:g,onSubmit:d,className:l}){const[u,se]=te.useState({...Le,...i}),p=(C,f)=>se(le=>({...le,[C]:f})),x=(!!r||u.number.every(C=>C.length===4))&&u.expiry.length===5&&u.cvc.length===3&&u.password.length===2;return e.jsxs(y,{className:l,title:"제휴카드 등록",onBack:c??(()=>{}),action:!r&&o&&e.jsx(m,{variant:"link",size:"xs",className:"underline underline-offset-4",onClick:o,children:"스캔으로 입력"}),footer:e.jsx(m,{size:"lg",disabled:!x||Object.keys(n).length>0,onClick:()=>d?.(u),children:"카드 정보 확인"}),children:[e.jsx(fe,{size:"lg",title:r?"스캔한 카드 정보를 확인해주세요":"카드 정보를 입력해주세요",description:r?"카드번호·유효기간은 스캔한 값으로 채웠어요.":`본인 명의 ${s}만 등록할 수 있어요.`}),e.jsxs("div",{className:"mt-4 grid gap-4",children:[r?e.jsxs("div",{className:"flex items-center justify-between gap-2 rounded-md bg-sidebar p-3 leading-normal",children:[e.jsxs("p",{className:"min-w-0",children:[e.jsx("span",{className:"block text-xs text-bottom-menu-foreground",children:s}),e.jsx("strong",{className:"text-base tabular-nums",children:r})]}),e.jsx(m,{variant:"outline",size:"sm",onClick:o,children:"다시 스캔"})]}):e.jsxs("fieldset",{"aria-describedby":n.number&&"card-number-error",className:"min-w-0",children:[e.jsxs("legend",{className:"mb-2 text-sm leading-normal font-medium",children:["카드번호 ",e.jsx("span",{"aria-hidden":!0,className:"text-destructive",children:"*"})]}),e.jsx("div",{className:"grid grid-cols-4 gap-2",children:u.number.map((C,f)=>e.jsx(_e,{"aria-label":`카드번호 ${f+1}번째 4자리`,inputMode:"numeric",autoComplete:f===0?"cc-number":"off",placeholder:"0000",value:C,"aria-invalid":!!n.number||void 0,"data-filled":C?"":void 0,className:"tabular-nums",onChange:le=>p("number",u.number.map((we,Se)=>Se===f?ne(le,4):we))},f))}),n.number&&e.jsx("p",{id:"card-number-error",role:"alert",className:"mt-1 text-xs leading-normal text-destructive",children:n.number}),n.number&&g&&e.jsx(m,{variant:"link",size:"xs",className:"float-right underline underline-offset-4",onClick:g,children:"카드사 다시 선택"})]}),e.jsxs("div",{className:"grid grid-cols-2 items-start gap-x-2 gap-y-4",children:[e.jsx(pe,{label:"유효기간",required:!0,placeholder:"MM/YY",inputMode:"numeric",autoComplete:"cc-exp",value:u.expiry,error:n.expiry,onChange:C=>{const f=ne(C,4);p("expiry",f.length>2?`${f.slice(0,2)}/${f.slice(2)}`:f)}}),e.jsx(pe,{label:"CVC",required:!0,type:"password",placeholder:"뒷면 3자리",inputMode:"numeric",autoComplete:"off",value:u.cvc,error:n.cvc,onChange:C=>p("cvc",ne(C,3))}),e.jsx(pe,{label:"비밀번호 앞 2자리",required:!0,type:"password",inputMode:"numeric",autoComplete:"off",value:u.password,error:n.password,onChange:C=>p("password",ne(C,2))})]}),e.jsx("p",{className:"text-xs leading-normal text-muted-foreground",children:"CVC·비밀번호는 카드 확인에만 쓰이고 저장되지 않아요."})]})]})}Q.__docgenInfo={description:`카드 정보 확인·입력(E-1~E-4). scannedNumber가 있으면 스캔한 카드번호를 요약으로 보여 주고 나머지만 받습니다.
CVC·비밀번호 앞 2자리는 화면 밖에 저장하지 않습니다. 보안 키패드 연동 전이라 일반 숫자 입력입니다(TBD).`,methods:[],displayName:"CardInfoScreen",props:{issuerName:{required:!0,tsType:{name:"string"},description:""},scannedNumber:{required:!1,tsType:{name:"string"},description:""},defaultValues:{required:!1,tsType:{name:"Partial",elements:[{name:"signature",type:"object",raw:"{ number: string[]; expiry: string; cvc: string; password: string }",signature:{properties:[{key:"number",value:{name:"Array",elements:[{name:"string"}],raw:"string[]",required:!0}},{key:"expiry",value:{name:"string",required:!0}},{key:"cvc",value:{name:"string",required:!0}},{key:"password",value:{name:"string",required:!0}}]}}],raw:"Partial<CardInfoValues>"},description:""},errors:{required:!1,tsType:{name:"Partial",elements:[{name:"Record",elements:[{name:"signature",type:"object",raw:"{ number: string[]; expiry: string; cvc: string; password: string }",signature:{properties:[{key:"number",value:{name:"Array",elements:[{name:"string"}],raw:"string[]",required:!0}},{key:"expiry",value:{name:"string",required:!0}},{key:"cvc",value:{name:"string",required:!0}},{key:"password",value:{name:"string",required:!0}}]}},{name:"string"}],raw:"Record<keyof CardInfoValues, string>"}],raw:"Partial<Record<keyof CardInfoValues, string>>"},description:"",defaultValue:{value:"{}",computed:!1}},onBack:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onScan:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onChangeIssuer:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"카드번호 오류가 카드사 불일치일 때 '카드사 다시 선택'을 보여 줍니다."},onSubmit:{required:!1,tsType:{name:"signature",type:"function",raw:"(values: CardInfoValues) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:"{ number: string[]; expiry: string; cvc: string; password: string }",signature:{properties:[{key:"number",value:{name:"Array",elements:[{name:"string"}],raw:"string[]",required:!0}},{key:"expiry",value:{name:"string",required:!0}},{key:"cvc",value:{name:"string",required:!0}},{key:"password",value:{name:"string",required:!0}}]}},name:"values"}],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};function U({selected:s,status:r="idle",onBack:i,onNext:n,onRetry:c,onViewCards:o,className:g}){const[d,l]=te.useState(s),u=r==="loading";return e.jsxs(y,{className:g,title:"제휴카드 등록",onBack:i??(()=>{}),action:e.jsx(Me,{}),notice:r==="error"&&e.jsx(Ve,{status:"error",action:{label:"재시도",onClick:c},children:"카드사 정보를 불러오지 못했어요. 잠시 후 다시 시도해주세요."}),footer:e.jsxs(m,{size:"lg",disabled:!d||u,onClick:()=>d&&n?.(d),children:[u&&e.jsx(ue,{name:"loader-circle",className:"motion-safe:animate-spin"}),u?"확인 중...":"다음"]}),children:[e.jsx(fe,{title:"카드사를 선택해주세요",description:"선택한 카드사에 맞는 방법으로 카드를 등록해드려요.",className:"mb-4"}),e.jsx(qe,{value:d,onChange:l,disabled:u}),e.jsx(m,{variant:"link",size:"xs",className:"mx-auto mt-4 underline underline-offset-4",onClick:o,children:"등록 가능한 제휴카드 보기"})]})}U.__docgenInfo={description:"제휴카드 등록 1단계: 카드사 선택(A-1~A-3)",methods:[],displayName:"IssuerScreen",props:{selected:{required:!1,tsType:{name:"AffiliateCardIssuer"},description:""},status:{required:!1,tsType:{name:"union",raw:'"idle" | "loading" | "error"',elements:[{name:"literal",value:'"idle"'},{name:"literal",value:'"loading"'},{name:"literal",value:'"error"'}]},description:"loading: 카드사 확인 중, error: 불러오기 실패",defaultValue:{value:'"idle"',computed:!1}},onBack:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onNext:{required:!1,tsType:{name:"signature",type:"function",raw:"(issuer: AffiliateCardIssuer) => void",signature:{arguments:[{type:{name:"AffiliateCardIssuer"},name:"issuer"}],return:{name:"void"}}},description:""},onRetry:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onViewCards:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};function Ne({issuerName:s,children:r,onClose:i,onNext:n,className:c}){return e.jsx(y,{className:c,title:`카드 등록 · ${s}`,onClose:i??(()=>{}),footer:e.jsx(m,{size:"lg",disabled:!n,onClick:n,children:"다음"}),children:e.jsx("div",{className:"grid flex-1 place-content-center bg-muted text-lg font-medium text-muted-foreground",children:r??"KICC 카드 등록 화면"})})}Ne.__docgenInfo={description:"KICC 카드 등록 창을 담는 화면(B-1). 연동 전에는 자리만 보여 줍니다(TBD).",methods:[],displayName:"KiccScreen",props:{issuerName:{required:!0,tsType:{name:"string"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""},onClose:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onNext:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const Oe=[{id:"scan",icon:"camera",title:"카드 스캔",text:"카메라로 카드번호·유효기간을 자동 인식",recommended:!0},{id:"manual",icon:"pen-line",title:"카드번호 직접 입력",text:"카드번호 16자리와 유효기간을 직접 입력"}];function be({open:s,issuer:r,onClose:i,onSelect:n}){const c=ke.find(({id:o})=>o===r)?.name;return e.jsxs(je,{open:s,onClose:i,leading:e.jsx(Te,{issuer:r,boxed:!0}),title:c,description:`본인 명의 ${c} 제휴카드만 등록할 수 있어요`,children:[e.jsx("h3",{className:"mb-2 text-lg leading-normal font-bold",children:"카드 정보를 어떻게 입력할까요?"}),e.jsx("ul",{className:"grid gap-2",children:Oe.map(({id:o,icon:g,title:d,text:l,recommended:u})=>e.jsx("li",{children:e.jsxs("button",{type:"button",onClick:()=>n?.(o),className:"pressable flex min-h-[5.3125rem] w-full items-center gap-4 rounded-md border bg-card p-3 text-left outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",children:[e.jsx("span",{"aria-hidden":!0,className:"grid size-14 shrink-0 place-items-center rounded-sm bg-sidebar",children:e.jsx(ue,{name:g,strokeWidth:1.5})}),e.jsxs("span",{className:"min-w-0 leading-normal",children:[e.jsxs("span",{className:"flex flex-wrap items-center gap-1 text-base font-medium",children:[d,u&&e.jsx("span",{className:"inline-flex h-5 items-center rounded-full bg-primary px-2 text-[0.6875rem] text-primary-foreground",children:"추천"})]}),e.jsx("span",{className:"block text-xs break-keep",children:l})]})]})},o))})]})}be.__docgenInfo={description:"카드 정보 입력 방법 고르기(C-1)",methods:[],displayName:"MethodSheet",props:{open:{required:!0,tsType:{name:"boolean"},description:""},issuer:{required:!0,tsType:{name:"AffiliateCardIssuer"},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onSelect:{required:!1,tsType:{name:"signature",type:"function",raw:"(method: RegisterMethod) => void",signature:{arguments:[{type:{name:"union",raw:'"scan" | "manual"',elements:[{name:"literal",value:'"scan"'},{name:"literal",value:'"manual"'}]},name:"method"}],return:{name:"void"}}},description:""}}};function ce({confirmed:s,plates:r,onBack:i,onNext:n,onInquiry:c,onRestart:o,onMyCards:g,className:d}){const[l,u]=te.useState(r[0]?.id),se={className:d,title:"제휴카드 등록",onBack:i??(()=>{})};if(!r.length)return e.jsx(y,{...se,footer:e.jsxs(e.Fragment,{children:[e.jsx(m,{variant:"secondary",size:"lg",onClick:o,children:"처음으로"}),e.jsx(m,{size:"lg",onClick:g,children:"내 카드 보기"})]}),children:e.jsx("div",{className:"grid flex-1 place-content-center text-center",children:e.jsx(ze,{size:"page",headingLevel:2,icon:e.jsx(ue,{name:"credit-card"}),title:"이미 등록된 카드예요",children:`이 카드로 등록할 수 있는 제휴카드는
모두 내 카드에 등록되어 있어요.`})})});const p=r.length===1?r[0]:void 0;return e.jsxs(y,{...se,footer:e.jsx(m,{size:"lg",disabled:!l,onClick:()=>l&&n?.(l),children:"다음"}),children:[e.jsxs("div",{className:"rounded-md bg-primary/20 px-5 py-4 leading-normal",children:[e.jsx("p",{className:"text-xs text-bottom-menu-foreground",children:"확인된 카드"}),e.jsx("p",{className:"text-sm font-bold tabular-nums",children:s})]}),e.jsx(fe,{className:"mt-4 mb-4",title:p?"이 카드가 맞나요?":"실물 카드와 같은 플레이트를 선택해주세요",description:p?"실물 카드와 플레이트가 같은지 확인해주세요.":"선택한 플레이트에 따라 받을 수 있는 혜택이 달라요."}),p?e.jsxs(e.Fragment,{children:[e.jsxs("article",{className:"mx-auto w-full max-w-md rounded-md border bg-card p-5 leading-normal",children:[e.jsx(ve,{src:p.wideImage??p.image,orientation:"landscape"}),e.jsx("h3",{className:"mt-2 text-base font-bold",children:p.name}),e.jsx("p",{className:"text-sm text-info",children:p.benefit})]}),e.jsx(m,{variant:"link",size:"xs",className:"mx-auto mt-5 underline underline-offset-4",onClick:c,children:"다른 카드예요 (1:1 문의)"})]}):e.jsx(Re,{label:"카드 플레이트",showControl:!0,value:l,onChange:u,options:r.map(x=>({value:x.id,content:e.jsx(Pe,{image:x.image,name:x.name,detail:x.detail,children:e.jsx("p",{className:"text-info",children:x.benefit})})}))})]})}ce.__docgenInfo={description:"확인된 카드로 등록할 플레이트 고르기(G-1 여러 장, G-2 한 장, G-3 모두 등록됨)",methods:[],displayName:"PlateScreen",props:{confirmed:{required:!0,tsType:{name:"string"},description:'"삼성카드 · 5363 26** **** 4321"'},plates:{required:!0,tsType:{name:"Array",elements:[{name:"intersection",raw:"AffiliateCard & { benefit: string }",elements:[{name:"signature",type:"object",raw:`{
  id: string;
  name: string;
  issuer: AffiliateCardIssuer;
  /** "삼성카드 · 4321"처럼 카드사와 끝 4자리 */
  detail: string;
  /** 세로 이미지(목록) */
  image: string;
  /** 가로 이미지(크게 보기). 없으면 세로 이미지를 씁니다. */
  wideImage?: string;
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}},{key:"issuer",value:{name:"AffiliateCardIssuer",required:!0}},{key:"detail",value:{name:"string",required:!0},description:'"삼성카드 · 4321"처럼 카드사와 끝 4자리'},{key:"image",value:{name:"string",required:!0},description:"세로 이미지(목록)"},{key:"wideImage",value:{name:"string",required:!1},description:"가로 이미지(크게 보기). 없으면 세로 이미지를 씁니다."}]}},{name:"signature",type:"object",raw:"{ benefit: string }",signature:{properties:[{key:"benefit",value:{name:"string",required:!0}}]}}]}],raw:"PlateOption[]"},description:""},onBack:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onNext:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""},onInquiry:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onRestart:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onMyCards:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};function X({issuerName:s,delayed:r=!1,preview:i,onClose:n,onManual:c,className:o}){return e.jsx(y,{className:o,title:"카드 스캔",onClose:n??(()=>{}),flush:!0,bodyClassName:"bg-accent-foreground text-white",children:e.jsxs("div",{className:"flex flex-1 flex-col px-(--fluid-gutter) pt-10 pb-5",children:[e.jsxs("div",{className:"flex flex-1 flex-col items-center justify-center gap-10 py-5",children:[e.jsxs("div",{className:"text-center leading-normal",role:"status",children:[r&&e.jsx(ue,{name:"camera-off",size:32,strokeWidth:1.5,className:"mx-auto mb-4"}),e.jsx("h2",{className:"text-base font-bold whitespace-pre-line",children:r?"카드를 인식하지 못했어요":`본인 명의 ${s}를
사각형 안에 맞춰주세요`}),e.jsx("p",{className:"mt-1 text-xs whitespace-pre-line text-white/70",children:r?`밝은 곳에서 빛 반사 없이 다시 맞춰주세요.
엠보싱이 없는 카드는 인식이 어려울 수 있어요.`:"카드를 맞추면 자동으로 인식해요"})]}),e.jsx("div",{className:"aspect-[335/211] w-full max-w-md overflow-hidden rounded-xl border-2 border-white bg-white/15",children:i})]}),e.jsxs("div",{className:"text-center",children:[!r&&e.jsx("p",{className:"mb-2 text-xs",children:"카드번호가 보이지 않나요?"}),e.jsx(m,{size:"lg",className:"w-full",onClick:c,children:"카드번호 직접 입력"})]})]})})}X.__docgenInfo={description:`카드 스캔(D-1, D-4). 카메라 화면과 번호 인식은 앱(네이티브) 연동 규격이 정해지면 preview 자리에 붙입니다(TBD).
delayed는 한동안 인식하지 못했을 때의 안내입니다.`,methods:[],displayName:"ScanScreen",props:{issuerName:{required:!0,tsType:{name:"string"},description:""},delayed:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},preview:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},onClose:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onManual:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};function Ae({title:s,effectiveDate:r,children:i,onClose:n,onAgree:c,className:o}){return e.jsxs(y,{className:o,title:s,onClose:n??(()=>{}),divided:!0,bodyClassName:"pb-3",footer:e.jsx(m,{size:"lg",onClick:c,children:"동의"}),children:[e.jsxs("p",{className:"mb-2 text-sm leading-normal text-bottom-menu-foreground",children:["시행일 ",r]}),e.jsx("div",{className:"flex-1 rounded-md bg-sidebar p-5 text-sm leading-normal whitespace-pre-line text-bottom-menu-foreground",children:i})]})}Ae.__docgenInfo={description:"약관 전문 화면(F-3). 본문은 관리자에서 받아 넣습니다(TBD).",methods:[],displayName:"TermsDetailScreen",props:{title:{required:!0,tsType:{name:"string"},description:""},effectiveDate:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""},onClose:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onAgree:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const Ye={title:"Screens/제휴카드/등록",decorators:[Ee],parameters:{layout:"fullscreen",docs:{description:{component:"카드사 선택 → 입력 방법 → 스캔·직접 입력 → 약관 → 플레이트 선택 → 등록 완료 순서입니다. 카메라 스캔, KICC 결제창, 카드사 확인은 연동 규격이 정해지지 않아 화면만 있습니다."}}}},B=["FO-PLC-A010000"],me=["FO-PLC-A010100"],Ke=["FO-PLC-A010101"],Z=["FO-PLC-A010200"],D=["FO-PLC-A010201"],de=["FO-PLC-A010202"],ee=()=>{},ye=e.jsx(U,{className:t,selected:"samsung"}),re=s=>e.jsx(Q,{className:t,issuerName:"삼성카드",defaultValues:s,onScan:ee}),ae={number:["5363","2612","1234","4321"],expiry:"08/31",cvc:"123",password:"12"},v={name:"A-1 카드사 선택",render:()=>e.jsx(U,{className:t}),parameters:a("7996-52386","A-1",B)},j={name:"A-2 카드사 확인 중",render:()=>e.jsx(U,{className:t,selected:"samsung",status:"loading"}),parameters:a("7996-52550","A-2",B)},N={name:"A-3 카드사 불러오기 실패",render:()=>e.jsx(U,{className:t,selected:"samsung",status:"error"}),parameters:a("7996-52711","A-3",B)},b={name:"B-1 KICC 카드 등록",render:()=>e.jsx(Ne,{className:t,issuerName:"삼성카드"}),parameters:a("7996-52991","B-1",B)},A={name:"B-2 등록 창 닫음",render:()=>e.jsxs(e.Fragment,{children:[ye,e.jsx(h,{open:!0,kind:"registrationCancelled"})]}),parameters:a("7996-53002","B-2",B)},w={name:"B-3 카드 확인 실패",render:()=>e.jsxs(e.Fragment,{children:[ye,e.jsx(h,{open:!0,kind:"registrationFailed"})]}),parameters:a("7996-53005","B-3",B)},S={name:"C-1 입력 방법 선택",render:()=>e.jsxs(e.Fragment,{children:[ye,e.jsx(be,{open:!0,issuer:"samsung",onClose:ee})]}),parameters:a("7996-53079","C-1",B)},E={name:"D-1 카드 스캔",render:()=>e.jsx(X,{className:t,issuerName:"삼성카드"}),parameters:a("7996-53285","D-1",me)},I={name:"D-2 카메라 권한 없음",render:()=>e.jsxs(e.Fragment,{children:[e.jsx(X,{className:t,issuerName:"삼성카드"}),e.jsx(h,{open:!0,kind:"cameraPermission"})]}),parameters:a("7996-53299","D-2",me)},F={name:"D-3 다른 카드사 카드",render:()=>e.jsxs(e.Fragment,{children:[e.jsx(X,{className:t,issuerName:"삼성카드"}),e.jsx(h,{open:!0,kind:"issuerMismatch"})]}),parameters:a("7996-53302","D-3",me)},q={name:"D-4 인식 지연",render:()=>e.jsx(X,{className:t,issuerName:"삼성카드",delayed:!0}),parameters:a("7996-53305","D-4",me)},k={name:"E-1 스캔 정보 확인",render:()=>e.jsx(Q,{className:t,issuerName:"삼성카드",scannedNumber:"5363 2612 **** 4321",defaultValues:ae}),parameters:a("7996-53434","E-1",Ke)},T={name:"E-2 직접 입력",render:()=>re({number:["5363","2612","12",""],password:"12"}),parameters:a("7996-53524","E-2",Z)},P={name:"E-3 입력 오류",render:()=>e.jsx(Q,{className:t,issuerName:"삼성카드",defaultValues:{number:["5363","2612","1234","56"],expiry:"03/24",cvc:"12",password:"12"},errors:{number:"카드번호 16자리를 모두 입력해주세요.",expiry:"유효기간이 지난 카드예요.",cvc:"3자리를 입력해주세요."}}),parameters:a("7996-53459","E-3",Z)},H={name:"E-4 카드사 불일치",render:()=>e.jsx(Q,{className:t,issuerName:"삼성카드",defaultValues:{number:["4450","9000","1234","5678"]},onChangeIssuer:ee,errors:{number:"삼성카드 번호가 아니에요. 카드사를 다시 선택하거나 번호를 확인해주세요."}}),parameters:a("7996-53494","E-4",Z)},_={name:"E-5 제휴카드 아님",render:()=>e.jsxs(e.Fragment,{children:[re(ae),e.jsx(h,{open:!0,kind:"notAffiliate"})]}),parameters:a("7996-53559","E-5",Z)},M={name:"F-1 약관 동의 전",render:()=>e.jsxs(e.Fragment,{children:[re(ae),e.jsx(xe,{open:!0,card:Be,onClose:ee})]}),parameters:a("7996-53957","F-1",D)},V={name:"F-2 약관 전체 동의",render:()=>e.jsxs(e.Fragment,{children:[re(ae),e.jsx(xe,{open:!0,card:Be,defaultAccepted:Ce.map(({id:s})=>s),onClose:ee})]}),parameters:a("7996-54009","F-2",D)},G={name:"F-3 약관 상세",render:()=>e.jsx(Ae,{className:t,title:"개인정보 제3자 제공 동의",effectiveDate:"YYYY.MM.DD",children:e.jsx("p",{className:"text-center",children:"약관 본문 (스크롤)"})}),parameters:a("7996-54061","F-3",D)},z={name:"G-1 플레이트 여러 장",render:()=>e.jsx(ce,{className:t,confirmed:"삼성카드 · 5363 26** **** 4321",plates:De}),parameters:a("8059-3291","G-1",D)},R={name:"G-2 플레이트 한 장",render:()=>e.jsx(ce,{className:t,confirmed:"삼성카드 · 5363 26** **** 4321",plates:De.slice(0,1)}),parameters:a("8059-3383","G-2",D)},L={name:"G-3 이미 모두 등록됨",render:()=>e.jsx(ce,{className:t,confirmed:"삼성카드 · 5363 26** **** 4321",plates:[]}),parameters:a("8059-3461","G-3",D)},O={name:"H-1 카드사 확인 중",render:()=>e.jsx(Ge,{className:t,title:"카드사에서 확인 중이에요",description:"화면을 닫지 말고 잠시 기다려주세요."}),parameters:a("7996-54729","H-1",D)},Y={name:"H-2 비밀번호·CVC 오류",render:()=>e.jsxs(e.Fragment,{children:[re(ae),e.jsx(h,{open:!0,kind:"wrongSecret"})]}),parameters:a("7996-54591","H-2",Z)},K={name:"H-3 등록 완료·이용권 1종",render:()=>e.jsx(oe,{className:t,cards:ie({passes:Fe,notices:Ie,noticeWarning:"전월실적 등 이용조건은 카드사에서 확인해주세요."}),initialCard:1,message:"카드 등록이 완료됐어요. 일반결제 대표카드로 설정됐어요."}),parameters:a("7996-54594","H-3",de)},$={name:"H-4 등록 완료·이용권 여러 종",render:()=>e.jsx(oe,{className:t,cards:ie({passes:ge,primary:!1}),initialCard:1}),parameters:a("7996-54668","H-4",de)},W={name:"H-5 간편결제 재등록 필요",render:()=>e.jsx(oe,{className:t,cards:ie({passes:ge.map(({id:s,kind:r,title:i})=>({id:s,kind:r,title:i})),...he,primary:!1}),initialCard:1}),parameters:a("7996-54735","H-5",de)},J={name:"H-6 카드 뒷면 혜택",render:()=>e.jsx(oe,{className:t,cards:ie({passes:ge.map(({id:s,kind:r,title:i})=>({id:s,kind:r,title:i})),...he}),initialCard:1,flipped:!0}),parameters:a("7996-54792","H-6",de)},$e=["A1","A2","A3","B1","B2","B3","C1","D1","D2","D3","D4","E1","E2","E3","E4","E5","F1","F2","F3","G1","G2","G3","H1","H2","H3","H4","H5","H6"];v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "A-1 카드사 선택",
  render: () => <IssuerScreen className={screenFill} />,
  parameters: screenParameters("7996-52386", "A-1", issuerIa)
}`,...v.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "A-2 카드사 확인 중",
  render: () => <IssuerScreen className={screenFill} selected="samsung" status="loading" />,
  parameters: screenParameters("7996-52550", "A-2", issuerIa)
}`,...j.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "A-3 카드사 불러오기 실패",
  render: () => <IssuerScreen className={screenFill} selected="samsung" status="error" />,
  parameters: screenParameters("7996-52711", "A-3", issuerIa)
}`,...N.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "B-1 KICC 카드 등록",
  render: () => <KiccScreen className={screenFill} issuerName="삼성카드" />,
  parameters: screenParameters("7996-52991", "B-1", issuerIa)
}`,...b.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "B-2 등록 창 닫음",
  render: () => <>{issuer}<AffiliateCardAlert open kind="registrationCancelled" /></>,
  parameters: screenParameters("7996-53002", "B-2", issuerIa)
}`,...A.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "B-3 카드 확인 실패",
  render: () => <>{issuer}<AffiliateCardAlert open kind="registrationFailed" /></>,
  parameters: screenParameters("7996-53005", "B-3", issuerIa)
}`,...w.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "C-1 입력 방법 선택",
  render: () => <>{issuer}<MethodSheet open issuer="samsung" onClose={none} /></>,
  parameters: screenParameters("7996-53079", "C-1", issuerIa)
}`,...S.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "D-1 카드 스캔",
  render: () => <ScanScreen className={screenFill} issuerName="삼성카드" />,
  parameters: screenParameters("7996-53285", "D-1", scanIa)
}`,...E.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "D-2 카메라 권한 없음",
  render: () => <><ScanScreen className={screenFill} issuerName="삼성카드" /><AffiliateCardAlert open kind="cameraPermission" /></>,
  parameters: screenParameters("7996-53299", "D-2", scanIa)
}`,...I.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "D-3 다른 카드사 카드",
  render: () => <><ScanScreen className={screenFill} issuerName="삼성카드" /><AffiliateCardAlert open kind="issuerMismatch" /></>,
  parameters: screenParameters("7996-53302", "D-3", scanIa)
}`,...F.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: "D-4 인식 지연",
  render: () => <ScanScreen className={screenFill} issuerName="삼성카드" delayed />,
  parameters: screenParameters("7996-53305", "D-4", scanIa)
}`,...q.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "E-1 스캔 정보 확인",
  render: () => <CardInfoScreen className={screenFill} issuerName="삼성카드" scannedNumber="5363 2612 **** 4321" defaultValues={filled} />,
  parameters: screenParameters("7996-53434", "E-1", extraIa)
}`,...k.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "E-2 직접 입력",
  render: () => manual({
    number: ["5363", "2612", "12", ""],
    password: "12"
  }),
  parameters: screenParameters("7996-53524", "E-2", manualIa)
}`,...T.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "E-3 입력 오류",
  render: () => <CardInfoScreen className={screenFill} issuerName="삼성카드" defaultValues={{
    number: ["5363", "2612", "1234", "56"],
    expiry: "03/24",
    cvc: "12",
    password: "12"
  }} errors={{
    number: "카드번호 16자리를 모두 입력해주세요.",
    expiry: "유효기간이 지난 카드예요.",
    cvc: "3자리를 입력해주세요."
  }} />,
  parameters: screenParameters("7996-53459", "E-3", manualIa)
}`,...P.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: "E-4 카드사 불일치",
  render: () => <CardInfoScreen className={screenFill} issuerName="삼성카드" defaultValues={{
    number: ["4450", "9000", "1234", "5678"]
  }} onChangeIssuer={none} errors={{
    number: "삼성카드 번호가 아니에요. 카드사를 다시 선택하거나 번호를 확인해주세요."
  }} />,
  parameters: screenParameters("7996-53494", "E-4", manualIa)
}`,...H.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "E-5 제휴카드 아님",
  render: () => <>{manual(filled)}<AffiliateCardAlert open kind="notAffiliate" /></>,
  parameters: screenParameters("7996-53559", "E-5", manualIa)
}`,..._.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "F-1 약관 동의 전",
  render: () => <>{manual(filled)}<AgreementSheet open card={marriott} onClose={none} /></>,
  parameters: screenParameters("7996-53957", "F-1", plateIa)
}`,...M.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: "F-2 약관 전체 동의",
  render: () => <>{manual(filled)}<AgreementSheet open card={marriott} defaultAccepted={cardTerms.map(({
      id
    }) => id)} onClose={none} /></>,
  parameters: screenParameters("7996-54009", "F-2", plateIa)
}`,...V.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: "F-3 약관 상세",
  render: () => <TermsDetailScreen className={screenFill} title="개인정보 제3자 제공 동의" effectiveDate="YYYY.MM.DD"><p className="text-center">약관 본문 (스크롤)</p></TermsDetailScreen>,
  parameters: screenParameters("7996-54061", "F-3", plateIa)
}`,...G.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: "G-1 플레이트 여러 장",
  render: () => <PlateScreen className={screenFill} confirmed="삼성카드 · 5363 26** **** 4321" plates={plates} />,
  parameters: screenParameters("8059-3291", "G-1", plateIa)
}`,...z.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: "G-2 플레이트 한 장",
  render: () => <PlateScreen className={screenFill} confirmed="삼성카드 · 5363 26** **** 4321" plates={plates.slice(0, 1)} />,
  parameters: screenParameters("8059-3383", "G-2", plateIa)
}`,...R.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: "G-3 이미 모두 등록됨",
  render: () => <PlateScreen className={screenFill} confirmed="삼성카드 · 5363 26** **** 4321" plates={[]} />,
  parameters: screenParameters("8059-3461", "G-3", plateIa)
}`,...L.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "H-1 카드사 확인 중",
  render: () => <ProcessingScreen className={screenFill} title="카드사에서 확인 중이에요" description="화면을 닫지 말고 잠시 기다려주세요." />,
  parameters: screenParameters("7996-54729", "H-1", plateIa)
}`,...O.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: "H-2 비밀번호·CVC 오류",
  render: () => <>{manual(filled)}<AffiliateCardAlert open kind="wrongSecret" /></>,
  parameters: screenParameters("7996-54591", "H-2", manualIa)
}`,...Y.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: "H-3 등록 완료·이용권 1종",
  render: () => <MyCardsScreen className={screenFill} cards={myCards({
    passes: singlePass,
    notices: benefitNotices,
    noticeWarning: "전월실적 등 이용조건은 카드사에서 확인해주세요."
  })} initialCard={1} message="카드 등록이 완료됐어요. 일반결제 대표카드로 설정됐어요." />,
  parameters: screenParameters("7996-54594", "H-3", doneIa)
}`,...K.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: "H-4 등록 완료·이용권 여러 종",
  render: () => <MyCardsScreen className={screenFill} cards={myCards({
    passes: twoPasses,
    primary: false
  })} initialCard={1} />,
  parameters: screenParameters("7996-54668", "H-4", doneIa)
}`,...$.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: "H-5 간편결제 재등록 필요",
  render: () => <MyCardsScreen className={screenFill} cards={myCards({
    passes: twoPasses.map(({
      id,
      kind,
      title
    }) => ({
      id,
      kind,
      title
    })),
    ...reregisterState,
    primary: false
  })} initialCard={1} />,
  parameters: screenParameters("7996-54735", "H-5", doneIa)
}`,...W.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: "H-6 카드 뒷면 혜택",
  render: () => <MyCardsScreen className={screenFill} cards={myCards({
    passes: twoPasses.map(({
      id,
      kind,
      title
    }) => ({
      id,
      kind,
      title
    })),
    ...reregisterState
  })} initialCard={1} flipped />,
  parameters: screenParameters("7996-54792", "H-6", doneIa)
}`,...J.parameters?.docs?.source}}};const mr=Object.freeze(Object.defineProperty({__proto__:null,A1:v,A2:j,A3:N,B1:b,B2:A,B3:w,C1:S,D1:E,D2:I,D3:F,D4:q,E1:k,E2:T,E3:P,E4:H,E5:_,F1:M,F2:V,F3:G,G1:z,G2:R,G3:L,H1:O,H2:Y,H3:K,H4:$,H5:W,H6:J,__namedExportsOrder:$e,default:Ye},Symbol.toStringTag,{value:"Module"}));export{mr as _};
