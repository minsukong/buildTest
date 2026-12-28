import{A as g}from"./auth-story-frame-CNg7WJNz.js";const{fireEvent:d,within:C}=__STORYBOOK_MODULE_TEST__,p={title:"Screens/로그인·회원가입/A 로그인",component:g,parameters:{layout:"fullscreen",docs:{description:{component:"Figma 로그인·회원가입 최종본(2026-12-28, 페이지 5029-45347)의 화면 번호 순서."}}}},o={name:"A-1 로그인-내국인",args:{view:{screen:"login",audience:"domestic"}},parameters:{ia:["FO-MEM-A010000"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-212&m=dev)"}}}},a={name:"A-2 로그인-외국인",args:{view:{screen:"login",audience:"foreign"}},parameters:{ia:["FO-MEM-A010000"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-359&m=dev)"}}}},s={name:"A-3 로그인-최근 로그인 표시",args:{view:{screen:"login",audience:"domestic",recent:"google"}},parameters:{ia:["FO-MEM-A010000"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=7641-80875&m=dev)"}}}},t={name:"A-4 일반로그인",args:{view:{screen:"password-login",accountId:"hongildong@gmail.com",rememberId:!1}},play:async({canvasElement:e})=>{const n=C(e).getByLabelText("비밀번호",{selector:"input"});await d.input(n,{target:{value:"Review1!"}})},parameters:{ia:["FO-MEM-A010100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3&m=dev)"}}}},i={name:"A-5 일반로그인-불일치 알림",args:{view:{screen:"password-login",accountId:"hongildong@gmail.com",rememberId:!1,notice:{title:"알림",message:"아이디 또는 비밀번호가 일치하지 않습니다. (2/5회)"}}},play:async({canvasElement:e})=>{const n=C(e).getByLabelText("비밀번호",{selector:"input"});await d.input(n,{target:{value:"Review1!"}})},parameters:{ia:["FO-MEM-A010100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=7641-80504&m=dev)"}}}},r={name:"A-6 일반로그인-5회 실패 제한",args:{view:{screen:"password-login",accountId:"hongildong@gmail.com",rememberId:!1,notice:{title:"로그인이 제한되었어요",message:"로그인 5회 실패로 5분간 로그인이 제한됩니다."}}},play:async({canvasElement:e})=>{const n=C(e).getByLabelText("비밀번호",{selector:"input"});await d.input(n,{target:{value:"Review1!"}})},parameters:{ia:["FO-MEM-A010100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=7641-81403&m=dev)"}}}},u={name:"A-7 간편 비밀번호 입력",args:{view:{screen:"pin",mode:"login",filledSlots:3}},parameters:{ia:["FO-MEM-A010400"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=7641-80670&m=dev)"}}}},c={name:"A-8 생체인증 실패 알림",args:{view:{screen:"login",audience:"domestic",recent:"google",notice:{title:"알림",message:`생체인증에 실패했습니다.
아이디/비밀번호로 로그인주세요.`}}},parameters:{ia:["FO-MEM-A010000"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-37956&m=dev)"}}}},m={name:"A-9 이용 제한 계정 알림",args:{view:{screen:"password-login",accountId:"hongildong@gmail.com",rememberId:!1,notice:{title:"이용이 제한된 계정입니다",message:"고객센터로 문의해주세요."}}},play:async({canvasElement:e})=>{const n=C(e).getByLabelText("비밀번호",{selector:"input"});await d.input(n,{target:{value:"Review1!"}})},parameters:{ia:["FO-MEM-A010100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=7641-81702&m=dev)"}}}},D=["Domestic","Foreign","Recent","Password","PasswordMismatch","PasswordLocked","Pin","BiometricFailed","Restricted"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "A-1 로그인-내국인",
  args: {
    view: {
      "screen": "login",
      "audience": "domestic"
    }
  },
  parameters: {
    ia: ["FO-MEM-A010000"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-212&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "A-2 로그인-외국인",
  args: {
    view: {
      "screen": "login",
      "audience": "foreign"
    }
  },
  parameters: {
    ia: ["FO-MEM-A010000"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-359&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "A-3 로그인-최근 로그인 표시",
  args: {
    view: {
      "screen": "login",
      "audience": "domestic",
      "recent": "google"
    }
  },
  parameters: {
    ia: ["FO-MEM-A010000"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=7641-80875&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "A-4 일반로그인",
  args: {
    view: {
      "screen": "password-login",
      "accountId": "hongildong@gmail.com",
      "rememberId": false
    }
  },
  play: async ({
    canvasElement
  }) => {
    const input = within(canvasElement).getByLabelText("비밀번호", {
      selector: "input"
    });
    await fireEvent.input(input, {
      target: {
        value: "Review1!"
      }
    });
  },
  parameters: {
    ia: ["FO-MEM-A010100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3&m=dev)"
      }
    }
  }
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "A-5 일반로그인-불일치 알림",
  args: {
    view: {
      "screen": "password-login",
      "accountId": "hongildong@gmail.com",
      "rememberId": false,
      "notice": {
        "title": "알림",
        "message": "아이디 또는 비밀번호가 일치하지 않습니다. (2/5회)"
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const input = within(canvasElement).getByLabelText("비밀번호", {
      selector: "input"
    });
    await fireEvent.input(input, {
      target: {
        value: "Review1!"
      }
    });
  },
  parameters: {
    ia: ["FO-MEM-A010100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=7641-80504&m=dev)"
      }
    }
  }
}`,...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "A-6 일반로그인-5회 실패 제한",
  args: {
    view: {
      "screen": "password-login",
      "accountId": "hongildong@gmail.com",
      "rememberId": false,
      "notice": {
        "title": "로그인이 제한되었어요",
        "message": "로그인 5회 실패로 5분간 로그인이 제한됩니다."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const input = within(canvasElement).getByLabelText("비밀번호", {
      selector: "input"
    });
    await fireEvent.input(input, {
      target: {
        value: "Review1!"
      }
    });
  },
  parameters: {
    ia: ["FO-MEM-A010100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=7641-81403&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "A-7 간편 비밀번호 입력",
  args: {
    view: {
      "screen": "pin",
      "mode": "login",
      "filledSlots": 3
    }
  },
  parameters: {
    ia: ["FO-MEM-A010400"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=7641-80670&m=dev)"
      }
    }
  }
}`,...u.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "A-8 생체인증 실패 알림",
  args: {
    view: {
      "screen": "login",
      "audience": "domestic",
      "recent": "google",
      "notice": {
        "title": "알림",
        "message": "생체인증에 실패했습니다.\\n아이디/비밀번호로 로그인주세요."
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-A010000"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8168-37956&m=dev)"
      }
    }
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "A-9 이용 제한 계정 알림",
  args: {
    view: {
      "screen": "password-login",
      "accountId": "hongildong@gmail.com",
      "rememberId": false,
      "notice": {
        "title": "이용이 제한된 계정입니다",
        "message": "고객센터로 문의해주세요."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const input = within(canvasElement).getByLabelText("비밀번호", {
      selector: "input"
    });
    await fireEvent.input(input, {
      target: {
        value: "Review1!"
      }
    });
  },
  parameters: {
    ia: ["FO-MEM-A010100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=7641-81702&m=dev)"
      }
    }
  }
}`,...m.parameters?.docs?.source}}};const w=Object.freeze(Object.defineProperty({__proto__:null,BiometricFailed:c,Domestic:o,Foreign:a,Password:t,PasswordLocked:r,PasswordMismatch:i,Pin:u,Recent:s,Restricted:m,__namedExportsOrder:D,default:p},Symbol.toStringTag,{value:"Module"}));export{w as _};
