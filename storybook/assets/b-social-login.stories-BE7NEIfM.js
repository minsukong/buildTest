import{A as n}from"./auth-story-frame-khYXbHop.js";const o={title:"Screens/로그인·회원가입/B SNS 로그인",component:n,parameters:{layout:"fullscreen",docs:{description:{component:"Figma 로그인·회원가입 최종본(2026-12-28, 페이지 5029-45347)의 화면 번호 순서."}}}},u={name:"B-1 가입정보 없음 알림",args:{view:{screen:"login",audience:"domestic",notice:{title:"가입된 회원정보가 없습니다",message:"회원가입을 진행하시겠습니까?",cancelLabel:"취소",onConfirmAction:"start-social-signup"}}},parameters:{ia:{pending:"SNS 로그인 후 알림. 로그인 기본화면(FO-MEM-A010000)과 SNS 토큰 인증(FO-MEM-A010300) 중 어디에 속하는지 IA 대응 확인 필요(GAP-MEM-001)"},docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-552&m=dev)"}}}},C={name:"B-2a 기존 계정에 SNS 연결 알림",args:{view:{screen:"login",audience:"domestic",notice:{title:"이미 가입된 계정이 있습니다",message:`가입된 계정(bobo****@naver.com)에
[카카오]를 연결할까요?`,confirmLabel:"연결하기",cancelLabel:"취소",onConfirmAction:"link-social"}}},parameters:{ia:{pending:"SNS 로그인 후 알림. 로그인 기본화면(FO-MEM-A010000)과 SNS 토큰 인증(FO-MEM-A010300) 중 어디에 속하는지 IA 대응 확인 필요(GAP-MEM-001)"},docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-14761&m=dev)"}}}},e={name:"B-2b SNS 연결 불가 알림",args:{view:{screen:"login",audience:"domestic",notice:{title:"연결할 수 없어요",message:"이미 다른 [카카오] 계정이 연결되어 있습니다."}}},parameters:{ia:{pending:"SNS 로그인 후 알림. 로그인 기본화면(FO-MEM-A010000)과 SNS 토큰 인증(FO-MEM-A010300) 중 어디에 속하는지 IA 대응 확인 필요(GAP-MEM-001)"},docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-14951&m=dev)"}}}},i=["NoAccount","LinkExisting","LinkBlocked"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "B-1 가입정보 없음 알림",
  args: {
    view: {
      "screen": "login",
      "audience": "domestic",
      "notice": {
        "title": "가입된 회원정보가 없습니다",
        "message": "회원가입을 진행하시겠습니까?",
        "cancelLabel": "취소",
        "onConfirmAction": "start-social-signup"
      }
    }
  },
  parameters: {
    ia: {
      "pending": "SNS 로그인 후 알림. 로그인 기본화면(FO-MEM-A010000)과 SNS 토큰 인증(FO-MEM-A010300) 중 어디에 속하는지 IA 대응 확인 필요(GAP-MEM-001)"
    },
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-552&m=dev)"
      }
    }
  }
}`,...u.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "B-2a 기존 계정에 SNS 연결 알림",
  args: {
    view: {
      "screen": "login",
      "audience": "domestic",
      "notice": {
        "title": "이미 가입된 계정이 있습니다",
        "message": "가입된 계정(bobo****@naver.com)에\\n[카카오]를 연결할까요?",
        "confirmLabel": "연결하기",
        "cancelLabel": "취소",
        "onConfirmAction": "link-social"
      }
    }
  },
  parameters: {
    ia: {
      "pending": "SNS 로그인 후 알림. 로그인 기본화면(FO-MEM-A010000)과 SNS 토큰 인증(FO-MEM-A010300) 중 어디에 속하는지 IA 대응 확인 필요(GAP-MEM-001)"
    },
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-14761&m=dev)"
      }
    }
  }
}`,...C.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "B-2b SNS 연결 불가 알림",
  args: {
    view: {
      "screen": "login",
      "audience": "domestic",
      "notice": {
        "title": "연결할 수 없어요",
        "message": "이미 다른 [카카오] 계정이 연결되어 있습니다."
      }
    }
  },
  parameters: {
    ia: {
      "pending": "SNS 로그인 후 알림. 로그인 기본화면(FO-MEM-A010000)과 SNS 토큰 인증(FO-MEM-A010300) 중 어디에 속하는지 IA 대응 확인 필요(GAP-MEM-001)"
    },
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-14951&m=dev)"
      }
    }
  }
}`,...e.parameters?.docs?.source}}};const a=Object.freeze(Object.defineProperty({__proto__:null,LinkBlocked:e,LinkExisting:C,NoAccount:u,__namedExportsOrder:i,default:o},Symbol.toStringTag,{value:"Module"}));export{a as _};
