import{A as c}from"./auth-story-frame-BRBV8l06.js";const{fireEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,u={title:"Screens/로그인·회원가입/01 로그인",component:c,parameters:{layout:"fullscreen"}},e={name:"로그인-내국인",args:{view:{screen:"login",audience:"domestic"}},parameters:{ia:["FO-MEM-A010000"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-212&m=dev)"}}}},n={name:"로그인-외국인",args:{view:{screen:"login",audience:"foreign"}},parameters:{ia:["FO-MEM-A010000"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-359&m=dev)"}}}},o={name:"일반로그인",args:{view:{screen:"password-login"}},parameters:{ia:["FO-MEM-A010100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3&m=dev)"}}}},s={name:"일반로그인-알림",args:{view:{screen:"password-login",accountId:"hongildong@gmail.com",rememberId:!0,notice:{message:"아이디를 입력해주세요.",closable:!0}}},play:async({canvasElement:i})=>{const t=d(i).getByLabelText("비밀번호",{selector:"input"});await m.input(t,{target:{value:"Review1!"}})},parameters:{ia:["FO-MEM-A010100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-59&m=dev)"}}}},r={name:"로그인-간편비밀번호 입력",args:{view:{screen:"pin",mode:"login",filledSlots:3}},parameters:{ia:["FO-MEM-A010400"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-125&m=dev)"}}}},a={name:"로그인-내국인-최근표시",args:{view:{screen:"login",audience:"domestic",recent:"apple"}},parameters:{ia:["FO-MEM-A010000"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-286&m=dev)"}}}},p=["Domestic","Foreign","Password","PasswordAlert","Pin","Recent"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "로그인-내국인",
  args: {
    view: {
      screen: "login",
      audience: "domestic"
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
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "로그인-외국인",
  args: {
    view: {
      screen: "login",
      audience: "foreign"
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
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "일반로그인",
  args: {
    view: {
      screen: "password-login"
    }
  },
  parameters: {
    ia: ["FO-MEM-A010100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "일반로그인-알림",
  args: {
    view: {
      screen: "password-login",
      accountId: "hongildong@gmail.com",
      rememberId: true,
      notice: {
        message: "아이디를 입력해주세요.",
        closable: true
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
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-59&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "로그인-간편비밀번호 입력",
  args: {
    view: {
      screen: "pin",
      mode: "login",
      filledSlots: 3
    }
  },
  parameters: {
    ia: ["FO-MEM-A010400"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-125&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "로그인-내국인-최근표시",
  args: {
    view: {
      screen: "login",
      audience: "domestic",
      recent: "apple"
    }
  },
  parameters: {
    ia: ["FO-MEM-A010000"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-286&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};const D=Object.freeze(Object.defineProperty({__proto__:null,Domestic:e,Foreign:n,Password:o,PasswordAlert:s,Pin:r,Recent:a,__namedExportsOrder:p,default:u},Symbol.toStringTag,{value:"Module"}));export{D as _};
