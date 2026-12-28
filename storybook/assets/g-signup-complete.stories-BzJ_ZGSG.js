import{A as u}from"./auth-story-frame-DGa6Owm-.js";const a={title:"Screens/로그인·회원가입/G 가입 완료",component:u,parameters:{layout:"fullscreen",docs:{description:{component:"Figma 로그인·회원가입 최종본(2026-12-28, 페이지 5029-45347)의 화면 번호 순서."}}}},e={name:"G-1 가입 완료",args:{view:{screen:"signup-complete",member:"domestic",name:"[#회원명]"}},parameters:{ia:["FO-MEM-B010700"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22550&m=dev)"}}}},n={name:"G-2 가입 완료-로그인 연결 완료",args:{view:{screen:"signup-complete",member:"domestic",name:"[#회원명]",toast:"로그인 연결이 완료되었습니다."}},parameters:{ia:["FO-MEM-B010700"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-38995&m=dev)"}}}},o={name:"G-3 잠금 비밀번호 입력",args:{view:{screen:"pin",mode:"create",filledSlots:3}},parameters:{ia:["FO-MEM-B010800"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-39139&m=dev)"}}}},r={name:"G-4 잠금 비밀번호 재입력",args:{view:{screen:"pin",mode:"confirm",filledSlots:3}},parameters:{ia:["FO-MEM-B010800"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-39353&m=dev)"}}}},s={name:"G-5 다음에 등록 확인",args:{view:{screen:"pin",mode:"create",filledSlots:3,notice:{title:"다음에 등록하시겠습니까?",message:"마이페이지에서 언제든지 설정할 수 있습니다.",onConfirmAction:"home"}}},parameters:{ia:["FO-MEM-B010800"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-39745&m=dev)"}}}},i=["Complete","Linked","PinCreate","PinConfirm","PinLater"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "G-1 가입 완료",
  args: {
    view: {
      "screen": "signup-complete",
      "member": "domestic",
      "name": "[#회원명]"
    }
  },
  parameters: {
    ia: ["FO-MEM-B010700"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22550&m=dev)"
      }
    }
  }
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "G-2 가입 완료-로그인 연결 완료",
  args: {
    view: {
      "screen": "signup-complete",
      "member": "domestic",
      "name": "[#회원명]",
      "toast": "로그인 연결이 완료되었습니다."
    }
  },
  parameters: {
    ia: ["FO-MEM-B010700"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-38995&m=dev)"
      }
    }
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "G-3 잠금 비밀번호 입력",
  args: {
    view: {
      "screen": "pin",
      "mode": "create",
      "filledSlots": 3
    }
  },
  parameters: {
    ia: ["FO-MEM-B010800"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-39139&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "G-4 잠금 비밀번호 재입력",
  args: {
    view: {
      "screen": "pin",
      "mode": "confirm",
      "filledSlots": 3
    }
  },
  parameters: {
    ia: ["FO-MEM-B010800"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-39353&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "G-5 다음에 등록 확인",
  args: {
    view: {
      "screen": "pin",
      "mode": "create",
      "filledSlots": 3,
      "notice": {
        "title": "다음에 등록하시겠습니까?",
        "message": "마이페이지에서 언제든지 설정할 수 있습니다.",
        "onConfirmAction": "home"
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-B010800"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-39745&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};const t=Object.freeze(Object.defineProperty({__proto__:null,Complete:e,Linked:n,PinConfirm:r,PinCreate:o,PinLater:s,__namedExportsOrder:i,default:a},Symbol.toStringTag,{value:"Module"}));export{t as _};
