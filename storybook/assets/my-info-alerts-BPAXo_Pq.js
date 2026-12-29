import{j as c}from"./iframe-BJe2UAbY.js";import{A as d}from"./alert-dialog-DMJ4sKnV.js";const p={unlink:{description:"네이버 로그인 수단을 해제하시겠습니까?",cancelLabel:"취소"},lastMethod:{description:"최소 1개의 로그인 수단이 필요합니다."},pinMismatch:{description:`간편비밀번호가 일치하지 않습니다.
다시 시도해주세요.`},otherIdentity:{description:`회원 본인 명의로만 정보를
변경할 수 있습니다.`},passwordLocked:{description:`현재 비밀번호를 5회 잘못 입력하여
로그아웃됩니다.
다시 로그인해주세요.`},passwordChanged:{description:`비밀번호 변경이 완료되었습니다.
다른 기기에서는 로그아웃됩니다.`},smsOff:{description:"문자 알림을 해지하시겠습니까?",cancelLabel:"취소"},emailOn:{description:`이메일 수신에 동의하셨어요.
(2026.12.16 15:30, 더라운지)`},useBiometric:{description:`생체인식(지문, 얼굴)으로 잠금 해제 기능을
사용하시겠습니까?`,cancelLabel:"취소"},withdraw:{description:"회원을 탈퇴하시겠습니까?",cancelLabel:"취소"},withdrawBlocked:{title:"탈퇴할 수 없어요",description:`진행 중인 주문·취소·환불 건이 있어
탈퇴가 불가합니다.`,cancelLabel:"주문 내역"},withdrawLoss:{description:`사용하지 않은 이용권 및 보내거나 받은
선물이 있습니다.
탈퇴 시 모두 소멸됩니다. 탈퇴하시겠습니까?`,cancelLabel:"취소"},withdrawn:{description:"탈퇴처리가 완료되었습니다."}};function l({kind:e,open:n,onOpenChange:i,onCancel:t,onConfirm:r}){const{title:o="알림",description:a,cancelLabel:s=null}=p[e];return c.jsx(d,{open:n,title:o,description:a,cancelLabel:s,confirmLabel:"확인",onOpenChange:i,onCancel:t,onConfirm:r})}l.__docgenInfo={description:"",methods:[],displayName:"MyInfoAlert",props:{kind:{required:!0,tsType:{name:"unknown"},description:""},open:{required:!0,tsType:{name:"boolean"},description:""},onOpenChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(open: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"open"}],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onConfirm:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};export{l as M};
