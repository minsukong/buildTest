import{A as i}from"./auth-story-frame-DGa6Owm-.js";const u={title:"Screens/로그인·회원가입/F 외국인·어린이 가입",component:i,parameters:{layout:"fullscreen",docs:{description:{component:"Figma 로그인·회원가입 최종본(2026-12-28, 페이지 5029-45347)의 화면 번호 순서."}}}},e={name:"F-1 외국인-가입 방법 선택",args:{view:{screen:"signup-method",member:"foreign"}},parameters:{ia:["FO-MEM-B010300"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22978&m=dev)"}}}},n={name:"F-2 외국인-추가 정보 입력",args:{view:{screen:"profile",member:"foreign",details:{accountId:"thelounge@thelounge.co.kr"},passportName:"Hong Gil Dong",email:"name@example.com",codeSent:!0,remainingSeconds:252}},parameters:{ia:["FO-MEM-B010600"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-23406&m=dev)"}}}},o={name:"F-3 어린이-보호자 정보 입력",args:{view:{screen:"guardian",email:"hong@gmail.com"}},parameters:{ia:["FO-MEM-B020100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3145&m=dev)"}}}},r={name:"F-4 어린이-보호자 결제 동의",args:{view:{screen:"guardian",email:"hong@gmail.com",consentOpen:!0,consentChecked:!0}},parameters:{ia:["FO-MEM-B020200"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-38466&m=dev)"}}}},a={name:"F-5 어린이-보호자 나이 알림",args:{view:{screen:"identity",subject:"guardian",notice:{title:"보호자 확인이 필요합니다.",message:"보호자는 만 19세 이상이어야 합니다."}}},parameters:{ia:["FO-MEM-B010100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-38644&m=dev)"}}}},s={name:"F-6 어린이-추가 정보 입력",args:{view:{screen:"profile",member:"child",details:{accountId:"thelounge@thelounge.co.kr",guardian:{name:"박광남",phone:"010-0000-0000",email:"thelounge@thelounge.co.kr"}},passportName:"Hong Gil Dong",email:"name@example.com",codeSent:!0,remainingSeconds:252},height:894},parameters:{ia:["FO-MEM-B010600"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-38765&m=dev)"}}}},m=["ForeignMethod","ForeignProfile","Guardian","GuardianConsent","GuardianAge","ChildProfile"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "F-1 외국인-가입 방법 선택",
  args: {
    view: {
      "screen": "signup-method",
      "member": "foreign"
    }
  },
  parameters: {
    ia: ["FO-MEM-B010300"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22978&m=dev)"
      }
    }
  }
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "F-2 외국인-추가 정보 입력",
  args: {
    view: {
      "screen": "profile",
      "member": "foreign",
      "details": {
        "accountId": "thelounge@thelounge.co.kr"
      },
      "passportName": "Hong Gil Dong",
      "email": "name@example.com",
      "codeSent": true,
      "remainingSeconds": 252
    }
  },
  parameters: {
    ia: ["FO-MEM-B010600"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-23406&m=dev)"
      }
    }
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "F-3 어린이-보호자 정보 입력",
  args: {
    view: {
      "screen": "guardian",
      "email": "hong@gmail.com"
    }
  },
  parameters: {
    ia: ["FO-MEM-B020100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3145&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "F-4 어린이-보호자 결제 동의",
  args: {
    view: {
      "screen": "guardian",
      "email": "hong@gmail.com",
      "consentOpen": true,
      "consentChecked": true
    }
  },
  parameters: {
    ia: ["FO-MEM-B020200"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-38466&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "F-5 어린이-보호자 나이 알림",
  args: {
    view: {
      "screen": "identity",
      "subject": "guardian",
      "notice": {
        "title": "보호자 확인이 필요합니다.",
        "message": "보호자는 만 19세 이상이어야 합니다."
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-B010100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-38644&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "F-6 어린이-추가 정보 입력",
  args: {
    view: {
      "screen": "profile",
      "member": "child",
      "details": {
        "accountId": "thelounge@thelounge.co.kr",
        "guardian": {
          "name": "박광남",
          "phone": "010-0000-0000",
          "email": "thelounge@thelounge.co.kr"
        }
      },
      "passportName": "Hong Gil Dong",
      "email": "name@example.com",
      "codeSent": true,
      "remainingSeconds": 252
    },
    height: 894
  },
  parameters: {
    ia: ["FO-MEM-B010600"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-38765&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};const c=Object.freeze(Object.defineProperty({__proto__:null,ChildProfile:s,ForeignMethod:e,ForeignProfile:n,Guardian:o,GuardianAge:a,GuardianConsent:r,__namedExportsOrder:m,default:u},Symbol.toStringTag,{value:"Module"}));export{c as _};
