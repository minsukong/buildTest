import{j as e}from"./iframe-mvuPDFBi.js";import{A as d}from"./alert-dialog-BZoihAI0.js";import{L as m}from"./icon-Km-n2jwC.js";const n=e.jsx(m,{name:"circle-alert",strokeWidth:1.5}),p={registrationCancelled:{title:"카드 등록이 완료되지 않았어요",description:`카드 등록 창을 닫아 등록이 취소됐어요.
다시 등록하려면 [다시 시도]를 눌러주세요.`,cancelLabel:"카드사 다시 선택",confirmLabel:"다시 시도"},registrationFailed:{media:n,title:"카드를 확인할 수 없어요",description:`카드사에서 카드 정보를 확인하지 못했어요.
입력한 정보를 확인한 뒤 다시 시도해주세요.
오류코드 : (PG 응답 코드)`,cancelLabel:"카드사 다시 선택",confirmLabel:"다시 시도"},cameraPermission:{title:"카메라 접근 권한이 필요해요",description:`카드를 스캔하려면 설정에서
카메라 권한을 허용해주세요.`,cancelLabel:"직접 입력",confirmLabel:"설정으로 이동"},issuerMismatch:{title:"선택한 카드사와 달라요",description:`스캔한 카드는 신한카드로 확인돼요.
삼성카드를 선택하셨어요.`,cancelLabel:"카드사 다시 선택",confirmLabel:"다시 스캔"},notAffiliate:{title:"등록 가능한 제휴카드가 아니에요",description:`입력한 카드로 등록할 수 있는 제휴카드가 없어요.
신규 출시 카드는 반영까지 시간이 걸릴 수 있어요.`,cancelLabel:"제휴카드 보기",confirmLabel:"다시 입력",linkLabel:"1:1 문의"},wrongSecret:{title:"카드 정보를 확인할 수 없어요",description:`카드사에서 카드 정보를 확인하지 못했어요.
입력한 비밀번호 또는 CVC를 다시 확인해주세요.

비밀번호를 여러 번 틀리면 카드사에서
카드 사용이 제한될 수 있어요.`,cancelLabel:null,confirmLabel:"다시 입력"},paymentFailed:{media:n,title:"결제하지 못했어요",description:`결제가 완료되지 않아 이용권이 발급되지 않았어요.
다시 시도하거나 본인 이용권만 받을 수 있어요.
오류코드 : (PG 응답 코드)`,cancelLabel:"본인만 받기",confirmLabel:"다시 시도"},limitExceeded:{media:n,title:"이용권을 받을 수 없어요",description:`카드사 사용 가능 횟수를 초과했습니다.
오류코드 : E1023`,cancelLabel:"FAQ로 가기",confirmLabel:"확인"},temporaryError:{media:n,title:"이용권을 받을 수 없어요",description:`일시적인 오류로 이용권을 받지 못했어요.
잠시 후 다시 시도해주세요.
오류코드 : E9001`,cancelLabel:null,confirmLabel:"확인"},deleteCard:{title:"카드를 삭제할까요?",destructive:!0,cancelLabel:"취소",confirmLabel:"삭제",description:e.jsxs(e.Fragment,{children:[e.jsx("b",{children:"메리어트 본보이 더 프레스티지"})," (4321)",`
`,"삭제하면 이 카드의 혜택을 받을 수 없어요.",`
`,"다시 이용하려면 카드를 새로 등록해야 해요.",`
`,e.jsxs("span",{className:"font-medium text-destructive",children:["간편결제 등록도 함께 해지되어,",`
`,"결제 시 이 카드로 간편결제할 수 없어요."]}),`
`,"대표카드를 삭제하면 ",e.jsx("b",{children:"하나카드 JADE Classic"}),"(5521)이 일반결제 대표카드로 설정돼요."]})},deleteBlocked:{title:"지금은 삭제할 수 없어요",description:e.jsxs(e.Fragment,{children:["이 카드로 받은 사용 전 이용권이 있어요.",`
`,e.jsx("b",{children:"전세계 라운지 이용권 · 남은 시간 18:55:21"}),`
`,"이용권을 사용하거나 취소한 뒤 다시 삭제해주세요."]}),cancelLabel:"닫기",confirmLabel:"이용권 보기"}};function u({kind:t,open:r,onOpenChange:a,onCancel:l,onConfirm:o,onLink:c}){const{linkLabel:i,...s}=p[t];return e.jsx(d,{...s,open:r,onOpenChange:a,onCancel:l,onConfirm:o,link:i?{label:i,onClick:c??(()=>{})}:void 0})}u.__docgenInfo={description:"",methods:[],displayName:"AffiliateCardAlert",props:{kind:{required:!0,tsType:{name:"unknown"},description:""},open:{required:!0,tsType:{name:"boolean"},description:""},onOpenChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(open: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"open"}],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onConfirm:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onLink:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};export{u as A};
