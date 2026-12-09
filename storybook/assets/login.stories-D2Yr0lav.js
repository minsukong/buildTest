import{A as m}from"./auth-story-frame-Cknxc8Sv.js";import"./iframe-DCUcEhol.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Dz4jdhi2.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./useButton-RQlxiz1J.js";import"./formatErrorMessage-C8ixQ3c2.js";import"./useRenderElement-Dm8FhVwt.js";import"./dialog-DM6NIi9s.js";import"./stateAttributesMapping-BYBI9zUK.js";import"./index-DAKiOPF1.js";import"./useOnMount-TYAdPdYc.js";import"./createLucideIcon-DH4u4oZR.js";import"./useTimeout-BIf-nWQJ.js";import"./index-D8tNXcOT.js";import"./checkbox-Drw7wnjV.js";import"./useValueChanged-CKCrACc6.js";import"./input-DA-Ecs8L.js";import"./label-D1HaCg3H.js";import"./plus-BqMDFX6u.js";const{fireEvent:c,within:d}=__STORYBOOK_MODULE_TEST__,Q={title:"Screens/로그인·회원가입/01 로그인",component:m,parameters:{layout:"fullscreen"}},e={name:"로그인-내국인",args:{view:{screen:"login",audience:"domestic"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-212&m=dev)"}}}},n={name:"로그인-외국인",args:{view:{screen:"login",audience:"foreign"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-359&m=dev)"}}}},o={name:"일반로그인",args:{view:{screen:"password-login"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3&m=dev)"}}}},r={name:"일반로그인-알림",args:{view:{screen:"password-login",accountId:"hongildong@gmail.com",rememberId:!0,notice:{message:"아이디를 입력해주세요.",closable:!0}}},play:async({canvasElement:i})=>{const t=d(i).getByLabelText("비밀번호",{selector:"input"});await c.input(t,{target:{value:"Review1!"}})},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-59&m=dev)"}}}},s={name:"로그인-간편비밀번호 입력",args:{view:{screen:"pin",mode:"login",filledSlots:3}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-125&m=dev)"}}}},a={name:"로그인-내국인-최근표시",args:{view:{screen:"login",audience:"domestic",recent:"apple"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-286&m=dev)"}}}},E=["Domestic","Foreign","Password","PasswordAlert","Pin","Recent"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "로그인-내국인",
  args: {
    view: {
      screen: "login",
      audience: "domestic"
    }
  },
  parameters: {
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
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-59&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "로그인-간편비밀번호 입력",
  args: {
    view: {
      screen: "pin",
      mode: "login",
      filledSlots: 3
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-125&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "로그인-내국인-최근표시",
  args: {
    view: {
      screen: "login",
      audience: "domestic",
      recent: "apple"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-286&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};export{e as Domestic,n as Foreign,o as Password,r as PasswordAlert,s as Pin,a as Recent,E as __namedExportsOrder,Q as default};
