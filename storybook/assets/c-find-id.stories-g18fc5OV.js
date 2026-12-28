import{A as c}from"./auth-story-frame-CNg7WJNz.js";const s={title:"Screens/로그인·회원가입/C 아이디 찾기",component:c,parameters:{layout:"fullscreen",docs:{description:{component:"Figma 로그인·회원가입 최종본(2026-12-28, 페이지 5029-45347)의 화면 번호 순서."}}}},n={name:"C-1 휴대폰 번호로 찾기",args:{view:{screen:"recovery",kind:"find-id",channel:"phone",verification:{step:"request"}}},parameters:{ia:["FO-MEM-A020100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-923&m=dev)"}}}},e={name:"C-2 휴대폰 번호-인증번호 확인",args:{view:{screen:"recovery",kind:"find-id",channel:"phone",verification:{step:"verify",destination:{accountId:"",name:"홍길동",contact:"01012345678"},code:"431174",remainingSeconds:252}}},parameters:{ia:["FO-MEM-A020100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-990&m=dev)"}}}},o={name:"C-3 휴대폰 번호-유효시간 만료",args:{view:{screen:"recovery",kind:"find-id",channel:"phone",verification:{step:"expired",destination:{accountId:"",name:"홍길동",contact:"01012345678"},code:"431174",remainingSeconds:0}}},parameters:{ia:["FO-MEM-A020100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-20321&m=dev)"}}}},i={name:"C-4 이메일로 찾기-인증번호 확인",args:{view:{screen:"recovery",kind:"find-id",channel:"email",verification:{step:"verify",destination:{accountId:"",name:"홍길동",contact:"honggd@naver.com"},code:"431174",remainingSeconds:252}}},parameters:{ia:["FO-MEM-A020200"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-20839&m=dev)"}}}},r={name:"C-5 아이디 찾기 결과",args:{view:{screen:"recovery",kind:"find-id",channel:"phone",verification:{step:"found",accounts:[{maskedId:"bobod*****@naver.com",joinedAt:"2026.00.00",method:"pin"},{maskedId:"bobod*****@naver.com",joinedAt:"2026.00.00",method:"naver"},{maskedId:"bobod*****@gamil.com",joinedAt:"2026.00.00",method:"google"}]}}},parameters:{ia:["FO-MEM-A020201"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-20476&m=dev)"}}}},a={name:"C-6 일치하는 회원정보 없음 알림",args:{view:{screen:"recovery",kind:"find-id",channel:"phone",verification:{step:"request",values:{name:"홍길동",contact:"01012345678"}},notice:{title:"일치하는 회원정보가 없습니다",message:"외국인, 14세 미만 회원은 이메일로 찾아주세요.",confirmLabel:"회원가입",cancelLabel:"확인",onConfirmAction:"signup"}}},parameters:{ia:["FO-MEM-A020100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-21415&m=dev)"}}}},t=["PhoneRequest","PhoneVerify","PhoneExpired","EmailVerify","Found","NoMatch"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "C-1 휴대폰 번호로 찾기",
  args: {
    view: {
      "screen": "recovery",
      "kind": "find-id",
      "channel": "phone",
      "verification": {
        "step": "request"
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-A020100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-923&m=dev)"
      }
    }
  }
}`,...n.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "C-2 휴대폰 번호-인증번호 확인",
  args: {
    view: {
      "screen": "recovery",
      "kind": "find-id",
      "channel": "phone",
      "verification": {
        "step": "verify",
        "destination": {
          "accountId": "",
          "name": "홍길동",
          "contact": "01012345678"
        },
        "code": "431174",
        "remainingSeconds": 252
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-A020100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-990&m=dev)"
      }
    }
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "C-3 휴대폰 번호-유효시간 만료",
  args: {
    view: {
      "screen": "recovery",
      "kind": "find-id",
      "channel": "phone",
      "verification": {
        "step": "expired",
        "destination": {
          "accountId": "",
          "name": "홍길동",
          "contact": "01012345678"
        },
        "code": "431174",
        "remainingSeconds": 0
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-A020100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-20321&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "C-4 이메일로 찾기-인증번호 확인",
  args: {
    view: {
      "screen": "recovery",
      "kind": "find-id",
      "channel": "email",
      "verification": {
        "step": "verify",
        "destination": {
          "accountId": "",
          "name": "홍길동",
          "contact": "honggd@naver.com"
        },
        "code": "431174",
        "remainingSeconds": 252
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-A020200"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-20839&m=dev)"
      }
    }
  }
}`,...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "C-5 아이디 찾기 결과",
  args: {
    view: {
      "screen": "recovery",
      "kind": "find-id",
      "channel": "phone",
      "verification": {
        "step": "found",
        "accounts": [{
          "maskedId": "bobod*****@naver.com",
          "joinedAt": "2026.00.00",
          "method": "pin"
        }, {
          "maskedId": "bobod*****@naver.com",
          "joinedAt": "2026.00.00",
          "method": "naver"
        }, {
          "maskedId": "bobod*****@gamil.com",
          "joinedAt": "2026.00.00",
          "method": "google"
        }]
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-A020201"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5390-20476&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "C-6 일치하는 회원정보 없음 알림",
  args: {
    view: {
      "screen": "recovery",
      "kind": "find-id",
      "channel": "phone",
      "verification": {
        "step": "request",
        "values": {
          "name": "홍길동",
          "contact": "01012345678"
        }
      },
      "notice": {
        "title": "일치하는 회원정보가 없습니다",
        "message": "외국인, 14세 미만 회원은 이메일로 찾아주세요.",
        "confirmLabel": "회원가입",
        "cancelLabel": "확인",
        "onConfirmAction": "signup"
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-A020100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-21415&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};const u=Object.freeze(Object.defineProperty({__proto__:null,EmailVerify:i,Found:r,NoMatch:a,PhoneExpired:o,PhoneRequest:n,PhoneVerify:e,__namedExportsOrder:t,default:s},Symbol.toStringTag,{value:"Module"}));export{u as _};
